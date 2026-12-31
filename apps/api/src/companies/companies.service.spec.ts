import { NotFoundException } from '@nestjs/common';
import { db } from '../db/client';
import { CompaniesService } from './companies.service';
import type { CreateCompanyDto } from './dto/create-company.dto';

// 채용 저장 규칙(소유자 고정, 상시채용이면 마감일 비움, 지원일 자동 기록,
// 지원 시점 대표 문서 스냅샷)을 DB 없이 검사한다. drizzle 쿼리 빌더를
// "체인 끝에서 정해 둔 행을 돌려주는" 목으로 바꾸고, 넘어간 값을 확인한다.
jest.mock('../db/client', () => ({
  db: {
    select: jest.fn(),
    insert: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
}));

type Chain = Record<string, jest.Mock>;

// select().from().where().limit() 처럼 이어 부르다 await 하면 rows를 주는 목.
function chain(rows: unknown[]): Chain {
  const c: Record<string, unknown> = {};
  for (const m of ['from', 'where', 'limit', 'orderBy', 'values', 'set']) {
    c[m] = jest.fn(() => c);
  }
  c.returning = jest.fn(() => Promise.resolve(rows));
  c.then = (
    resolve: (value: unknown[]) => unknown,
    reject: (reason: unknown) => unknown,
  ) => Promise.resolve(rows).then(resolve, reject);
  return c as Chain;
}

const mockDb = db as unknown as Record<
  'select' | 'insert' | 'update' | 'delete',
  jest.Mock
>;

const OWNER = '11111111-1111-4111-8111-111111111111';
const COMPANY_ID = '22222222-2222-4222-8222-222222222222';
const RESUME_ID = '33333333-3333-4333-8333-333333333333';

const baseDto: CreateCompanyDto = {
  name: '인프랩',
  type1: 'startup',
  type2: 'it_service',
};

// findOne이 돌려줄 현재 row. 테스트에 필요한 필드만.
function currentRow(overrides: Record<string, unknown> = {}) {
  return {
    id: COMPANY_ID,
    ownerId: OWNER,
    applicationStatus: 'not_applied',
    appliedAt: null,
    resumeDocumentId: null,
    portfolioDocumentId: null,
    ...overrides,
  };
}

describe('CompaniesService 채용 저장', () => {
  let service: CompaniesService;

  beforeEach(() => {
    jest.resetAllMocks();
    service = new CompaniesService();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('create', () => {
    it('토큰의 사용자를 소유자로 넣어 저장한다', async () => {
      const insert = chain([{ id: COMPANY_ID }]);
      mockDb.insert.mockReturnValue(insert);

      await expect(service.create(OWNER, baseDto)).resolves.toEqual({
        id: COMPANY_ID,
      });
      expect(insert.values).toHaveBeenCalledWith({
        ...baseDto,
        ownerId: OWNER,
      });
      // 지원 전 상태면 대표 문서 조회도 하지 않는다
      expect(mockDb.select).not.toHaveBeenCalled();
    });

    it('상시채용이면 같이 온 마감일을 비운다', async () => {
      const insert = chain([{ id: COMPANY_ID }]);
      mockDb.insert.mockReturnValue(insert);

      await service.create(OWNER, {
        ...baseDto,
        isRolling: true,
        applicationDeadline: '2027-01-15',
      });

      expect(insert.values).toHaveBeenCalledWith(
        expect.objectContaining({ isRolling: true, applicationDeadline: null }),
      );
    });

    it('이미 지원한 상태로 추가하면 그 시점 대표 이력서를 제출본으로 기록한다', async () => {
      mockDb.select.mockReturnValue(chain([{ id: RESUME_ID, kind: 'resume' }]));
      const insert = chain([{ id: COMPANY_ID }]);
      mockDb.insert.mockReturnValue(insert);

      await service.create(OWNER, { ...baseDto, applicationStatus: 'applied' });

      expect(insert.values).toHaveBeenCalledWith(
        expect.objectContaining({
          ownerId: OWNER,
          applicationStatus: 'applied',
          resumeDocumentId: RESUME_ID,
        }),
      );
    });
  });

  describe('update', () => {
    it('처음 지원 상태로 바꾸면 오늘 날짜로 지원일을 채운다', async () => {
      jest.useFakeTimers({
        now: new Date(2027, 0, 5, 12, 0, 0),
        doNotFake: ['nextTick', 'queueMicrotask', 'setImmediate'],
      });
      mockDb.select
        .mockReturnValueOnce(chain([currentRow()])) // findOne
        .mockReturnValueOnce(chain([])); // 대표 문서 없음
      const update = chain([{ id: COMPANY_ID }]);
      mockDb.update.mockReturnValue(update);

      await service.update(OWNER, COMPANY_ID, { applicationStatus: 'applied' });

      expect(update.set).toHaveBeenCalledWith(
        expect.objectContaining({
          applicationStatus: 'applied',
          appliedAt: '2027-01-05',
        }),
      );
    });

    it('지원 안 하기로(withdrawn) 바꾸면 지원일을 채우지 않는다', async () => {
      mockDb.select.mockReturnValueOnce(chain([currentRow()]));
      const update = chain([{ id: COMPANY_ID }]);
      mockDb.update.mockReturnValue(update);

      await service.update(OWNER, COMPANY_ID, {
        applicationStatus: 'withdrawn',
      });

      const patch = update.set.mock.calls[0][0] as Record<string, unknown>;
      expect(patch).not.toHaveProperty('appliedAt');
    });

    it('이미 지원일이 있으면 덮어쓰지 않는다', async () => {
      mockDb.select.mockReturnValueOnce(
        chain([
          currentRow({
            applicationStatus: 'applied',
            appliedAt: '2026-12-01',
          }),
        ]),
      );
      const update = chain([{ id: COMPANY_ID }]);
      mockDb.update.mockReturnValue(update);

      await service.update(OWNER, COMPANY_ID, {
        applicationStatus: 'document_passed',
      });

      const patch = update.set.mock.calls[0][0] as Record<string, unknown>;
      expect(patch).not.toHaveProperty('appliedAt');
    });

    it('내 회사가 아니거나 없는 회사면 404이고 수정하지 않는다', async () => {
      mockDb.select.mockReturnValueOnce(chain([]));

      await expect(
        service.update(OWNER, COMPANY_ID, { applicationStatus: 'applied' }),
      ).rejects.toBeInstanceOf(NotFoundException);
      expect(mockDb.update).not.toHaveBeenCalled();
    });
  });
});
