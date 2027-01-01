import { createServer, type Server } from 'http';
import type { AddressInfo } from 'net';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import { exportJWK, generateKeyPair, SignJWT } from 'jose';
import request from 'supertest';
import type { App } from 'supertest/types';
import { SupabaseAuthGuard } from '../supabase-auth.guard';
import { CompaniesController } from './companies.controller';
import { CompaniesService } from './companies.service';

// 로그인(Supabase JWT 검증)과 채용 저장(POST/PATCH /companies)을 HTTP로 끝까지 검사.
// 실제 Supabase·DB 없이 돈다: JWKS는 로컬 http 서버가 테스트용 공개키를 내주고,
// 서비스는 목으로 바꿔 "가드 → DTO 검증 → 컨트롤러가 토큰의 사용자로 서비스를 부름"까지만 본다.
// DB 클라이언트는 import만으로 DATABASE_URL을 요구해서 목으로 막는다.
jest.mock('../db/client', () => ({ db: {} }));

type SigningKey = Awaited<ReturnType<typeof generateKeyPair>>['privateKey'];

const USER_ID = '11111111-1111-4111-8111-111111111111';
const COMPANY_ID = '22222222-2222-4222-8222-222222222222';

describe('로그인 + 채용 저장 (HTTP)', () => {
  let jwksServer: Server;
  let supabaseUrl: string;
  let privateKey: SigningKey;
  let otherPrivateKey: SigningKey;
  let app: INestApplication<App>;

  const service = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  // Supabase가 발급하는 것과 같은 모양의 access token.
  function signToken(
    opts: {
      key?: SigningKey;
      issuer?: string;
      audience?: string;
      subject?: string | null;
      expiresIn?: string | number;
    } = {},
  ) {
    const jwt = new SignJWT({ email: 'tester@example.com' })
      .setProtectedHeader({ alg: 'ES256', kid: 'test-key' })
      .setIssuedAt()
      .setIssuer(opts.issuer ?? `${supabaseUrl}/auth/v1`)
      .setAudience(opts.audience ?? 'authenticated')
      .setExpirationTime(opts.expiresIn ?? '1h');
    if (opts.subject !== null) jwt.setSubject(opts.subject ?? USER_ID);
    return jwt.sign(opts.key ?? privateKey);
  }

  beforeAll(async () => {
    const pair = await generateKeyPair('ES256', { extractable: true });
    privateKey = pair.privateKey;
    otherPrivateKey = (await generateKeyPair('ES256')).privateKey;
    const publicJwk = {
      ...(await exportJWK(pair.publicKey)),
      kid: 'test-key',
      alg: 'ES256',
      use: 'sig',
    };

    jwksServer = createServer((req, res) => {
      if (req.url === '/auth/v1/.well-known/jwks.json') {
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ keys: [publicJwk] }));
        return;
      }
      res.writeHead(404).end();
    });
    await new Promise<void>((resolve) =>
      jwksServer.listen(0, '127.0.0.1', resolve),
    );
    const { port } = jwksServer.address() as AddressInfo;
    supabaseUrl = `http://127.0.0.1:${port}`;

    const moduleRef = await Test.createTestingModule({
      controllers: [CompaniesController],
      providers: [
        { provide: CompaniesService, useValue: service },
        {
          provide: ConfigService,
          useValue: new ConfigService({ SUPABASE_URL: supabaseUrl }),
        },
        { provide: APP_GUARD, useClass: SupabaseAuthGuard },
      ],
    }).compile();

    app = moduleRef.createNestApplication();
    // main.ts와 같은 전역 검증 설정
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app?.close();
    await new Promise<void>((resolve) => jwksServer?.close(() => resolve()));
  });

  beforeEach(() => {
    jest.clearAllMocks();
    service.findAll.mockResolvedValue([]);
    service.create.mockImplementation((ownerId: string, dto: object) =>
      Promise.resolve({ id: COMPANY_ID, ownerId, ...dto }),
    );
    service.update.mockImplementation(
      (ownerId: string, id: string, dto: object) =>
        Promise.resolve({ id, ownerId, ...dto }),
    );
  });

  const http = () => request(app.getHttpServer());

  describe('로그인 토큰 검증', () => {
    it('토큰이 없으면 401이고 서비스까지 가지 않는다', async () => {
      await http().get('/companies').expect(401);
      expect(service.findAll).not.toHaveBeenCalled();
    });

    it('JWT 모양이 아닌 토큰은 401', async () => {
      await http()
        .get('/companies')
        .set('Authorization', 'Bearer not-a-jwt')
        .expect(401);
      expect(service.findAll).not.toHaveBeenCalled();
    });

    it('다른 키로 서명한 토큰은 401', async () => {
      const token = await signToken({ key: otherPrivateKey });
      await http()
        .get('/companies')
        .set('Authorization', `Bearer ${token}`)
        .expect(401);
    });

    it('발급자(issuer)가 다른 프로젝트면 401', async () => {
      const token = await signToken({
        issuer: 'https://other.supabase.co/auth/v1',
      });
      await http()
        .get('/companies')
        .set('Authorization', `Bearer ${token}`)
        .expect(401);
    });

    it('audience가 authenticated가 아니면 401', async () => {
      const token = await signToken({ audience: 'anon' });
      await http()
        .get('/companies')
        .set('Authorization', `Bearer ${token}`)
        .expect(401);
    });

    it('만료된 토큰은 401', async () => {
      const token = await signToken({
        expiresIn: Math.floor(Date.now() / 1000) - 60,
      });
      await http()
        .get('/companies')
        .set('Authorization', `Bearer ${token}`)
        .expect(401);
    });

    it('sub가 없는 토큰은 401', async () => {
      const token = await signToken({ subject: null });
      await http()
        .get('/companies')
        .set('Authorization', `Bearer ${token}`)
        .expect(401);
    });

    it('정상 토큰이면 200이고 토큰의 사용자로 조회한다', async () => {
      const token = await signToken();
      await http()
        .get('/companies')
        .set('Authorization', `Bearer ${token}`)
        .expect(200)
        .expect([]);
      expect(service.findAll).toHaveBeenCalledWith(USER_ID, {});
    });
  });

  describe('채용 저장', () => {
    const validBody = {
      name: '인프랩',
      type1: 'startup',
      type2: 'it_service',
      postingUrl: 'https://www.wanted.co.kr/wd/12345?검색=백엔드',
      applicationDeadline: '2027-01-15',
    };

    it('로그인 없이 저장하면 401', async () => {
      await http().post('/companies').send(validBody).expect(401);
      expect(service.create).not.toHaveBeenCalled();
    });

    it('새 회사를 저장하면 201이고 토큰의 사용자 소유로 만든다', async () => {
      const token = await signToken();
      const res = await http()
        .post('/companies')
        .set('Authorization', `Bearer ${token}`)
        .send(validBody)
        .expect(201);

      expect(service.create).toHaveBeenCalledWith(USER_ID, validBody);
      expect(res.body).toMatchObject({ id: COMPANY_ID, ownerId: USER_ID });
    });

    it('본문에 ownerId를 넣어 남의 것으로 저장하려 하면 400', async () => {
      const token = await signToken();
      await http()
        .post('/companies')
        .set('Authorization', `Bearer ${token}`)
        .send({ ...validBody, ownerId: COMPANY_ID })
        .expect(400);
      expect(service.create).not.toHaveBeenCalled();
    });

    it('회사 이름이 없으면 400', async () => {
      const token = await signToken();
      const { name: _name, ...withoutName } = validBody;
      await http()
        .post('/companies')
        .set('Authorization', `Bearer ${token}`)
        .send(withoutName)
        .expect(400);
      expect(service.create).not.toHaveBeenCalled();
    });

    it('공고 URL이 http(s)로 시작하지 않으면 400', async () => {
      const token = await signToken();
      await http()
        .post('/companies')
        .set('Authorization', `Bearer ${token}`)
        .send({ ...validBody, postingUrl: 'wanted.co.kr/wd/12345' })
        .expect(400);
      expect(service.create).not.toHaveBeenCalled();
    });

    it('지원 상태를 바꿔 저장하면 200이고 토큰의 사용자·회사 id로 수정한다', async () => {
      const token = await signToken();
      await http()
        .patch(`/companies/${COMPANY_ID}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ applicationStatus: 'applied' })
        .expect(200);
      expect(service.update).toHaveBeenCalledWith(USER_ID, COMPANY_ID, {
        applicationStatus: 'applied',
      });
    });

    it('없는 지원 상태 값이면 400', async () => {
      const token = await signToken();
      await http()
        .patch(`/companies/${COMPANY_ID}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ applicationStatus: 'hired' })
        .expect(400);
      expect(service.update).not.toHaveBeenCalled();
    });

    it('회사 id가 UUID가 아니면 400', async () => {
      const token = await signToken();
      await http()
        .patch('/companies/123')
        .set('Authorization', `Bearer ${token}`)
        .send({ applicationStatus: 'applied' })
        .expect(400);
      expect(service.update).not.toHaveBeenCalled();
    });
  });
});
