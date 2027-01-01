# 삽질 로그

> **언제 보나**: 에러가 났을 때 — 아래 목차에서 증상으로 찾기. 해결한 새 문제는 해당 분류 끝에 추가(이미 있으면 그 항목에 "재발" 한 줄).
> 형식: `### 증상 한 줄` + 상황 · 원인 · 해결 3줄.

<!-- TOC -->
**개발**
- [pnpm / 모노레포](#pnpm--모노레포)
  - [pnpm install 실행이 PowerShell에서 차단됨](#pnpm-install-실행이-powershell에서-차단됨)
  - [pnpm 11 설치가 exit 1 (ERR_PNPM_IGNORED_BUILDS)](#pnpm-11-설치가-exit-1-err_pnpm_ignored_builds)
  - [workspace 패키지가 앱에서 import 안 됨](#workspace-패키지가-앱에서-import-안-됨)
- [Supabase 연결 (로컬 dev 세팅)](#supabase-연결-로컬-dev-세팅)
  - [getaddrinfo ENOTFOUND db.&lt;ref&gt;.supabase.co](#getaddrinfo-enotfound-dbrefsupabaseco)
  - [Session Pooler에서 password authentication failed for user "postgres"](#session-pooler에서-password-authentication-failed-for-user-postgres)
  - [Session Pooler에서 (ENOTFOUND) tenant/user postgres.&lt;ref&gt; not found](#session-pooler에서-enotfound-tenantuser-postgresref-not-found)
- [NestJS](#nestjs)
  - [tsconfig.json의 baseUrl deprecated 경고](#tsconfigjson의-baseurl-deprecated-경고)
  - [Drizzle db.delete가 FK-restrict를 던져도 err.code 매칭이 miss (23503이 catch를 통과)](#drizzle-dbdelete가-fk-restrict를-던져도-errcode-매칭이-miss-23503이-catch를-통과)
  - [Service insert().values({...})가 DTO의 optional 필드를 조용히 drop](#service-insertvalues가-dto의-optional-필드를-조용히-drop)
  - [DATABASE_URL is not set — Nest 부트스트랩 전 module import 시점에 env 미로드](#database_url-is-not-set--nest-부트스트랩-전-module-import-시점에-env-미로드)
  - [Drizzle sql 안 correlated subquery가 항상 빈 결과](#drizzle-sql-안-correlated-subquery가-항상-빈-결과)
  - [어드민 endpoint에서 여러 클릭 이동 시 HTTP 429](#어드민-endpoint에서-여러-클릭-이동-시-http-429)
  - [Drizzle 마이그레이션 번호 충돌 (병합 대기 중 다른 PR과)](#drizzle-마이그레이션-번호-충돌-병합-대기-중-다른-pr과)
- [class-validator / DTO](#class-validator--dto)
  - [IsEnum이 readonly 배열에서 값 목록을 비운다](#isenum이-readonly-배열에서-값-목록을-비운다)
  - [enableImplicitConversion: true + @Transform boolean이 뒤엎힌다](#enableimplicitconversion-true--transform-boolean이-뒤엎힌다)
  - [@IsUrl이 한글 쿼리스트링 채용 URL을 400으로 거부](#isurl이-한글-쿼리스트링-채용-url을-400으로-거부)
  - [PATCH 400/500 에러가 body 없이 status만 던져지면 원인 파악이 오래 걸림](#patch-400500-에러가-body-없이-status만-던져지면-원인-파악이-오래-걸림)
- [Next.js 프론트](#nextjs-프론트)
  - [Hydration mismatch 콘솔 에러 (layout.tsx)](#hydration-mismatch-콘솔-에러-layouttsx)
  - [PageProps&lt;'/jobs'&gt;가 typecheck에서 does not satisfy '/'로 실패](#pagepropsjobs가-typecheck에서-does-not-satisfy-로-실패)
  - [삭제한 route가 .next/dev/types/validator.ts에 잔재로 남아 타입 에러](#삭제한-route가-nextdevtypesvalidatorts에-잔재로-남아-타입-에러)
  - [브랜치 이동 후 pnpm typecheck가 사라진 route validator를 참조하며 실패](#브랜치-이동-후-pnpm-typecheck가-사라진-route-validator를-참조하며-실패)
  - [@dnd-kit DndContext SSR Hydration mismatch (aria-describedby)](#dnd-kit-dndcontext-ssr-hydration-mismatch-aria-describedby)
  - [Turbopack: "next/headers를 client 번들에 include" 빌드 실패](#turbopack-nextheaders를-client-번들에-include-빌드-실패)
  - [Optimistic 토글 버튼이 연타에 반응이 느려짐](#optimistic-토글-버튼이-연타에-반응이-느려짐)
  - [Nest 핸들러가 null 반환하면 client의 res.json()이 터짐](#nest-핸들러가-null-반환하면-client의-resjson이-터짐)
  - [세트 값 전부 지워도 잔디에 오늘 셀이 계속 뜸](#세트-값-전부-지워도-잔디에-오늘-셀이-계속-뜸)
  - [클라이언트 필터 컴포넌트에서 URL → local input state 동기화 안 됨](#클라이언트-필터-컴포넌트에서-url--local-input-state-동기화-안-됨)
  - [/workouts 세트 입력 시 두 번째 필드 값이 씹힘](#workouts-세트-입력-시-두-번째-필드-값이-씹힘)
  - [소프트 네비게이션 후 클라이언트 shadow state가 이전 값 그대로 (LearnCard 별표)](#소프트-네비게이션-후-클라이언트-shadow-state가-이전-값-그대로-learncard-별표)
  - [Modal 안의 커스텀 Select가 옵션 선택 즉시 모달을 닫음](#modal-안의-커스텀-select가-옵션-선택-즉시-모달을-닫음)
  - [AddTimeBlockRow Enter로 저장 시 시간블록이 두 개 생성](#addtimeblockrow-enter로-저장-시-시간블록이-두-개-생성)
  - [커스텀 Select 팝오버가 트리거에서 멀리 뜸 (prod-only)](#커스텀-select-팝오버가-트리거에서-멀리-뜸-prod-only)
  - [커스텀 Select 열린 상태에서 화살표 키가 1칸만 내려가고 다시 올라감](#커스텀-select-열린-상태에서-화살표-키가-1칸만-내려가고-다시-올라감)
  - [로그아웃/재로그인 시 브라우저 알림 이력이 계정 간 섞임](#로그아웃재로그인-시-브라우저-알림-이력이-계정-간-섞임)
  - [마감 알림이 하루 중 나중에 추가한 회사를 놓침](#마감-알림이-하루-중-나중에-추가한-회사를-놓침)
  - [Manifest: Line: 1, column: 1, Syntax error. + 첫 렌더 느림](#manifest-line-1-column-1-syntax-error--첫-렌더-느림)
  - [모든 페이지 전환이 1초 근처로 체감 느림 (렉은 아닌데 답답)](#모든-페이지-전환이-1초-근처로-체감-느림-렉은-아닌데-답답)
  - [/signup에서 /api/proxy/profiles/check-nickname 401](#signup에서-apiproxyprofilescheck-nickname-401)
  - [빌드 로그에 Dynamic server usage: Route /today couldn't be rendered statically 다수](#빌드-로그에-dynamic-server-usage-route-today-couldnt-be-rendered-statically-다수)
- [Windows 개발환경](#windows-개발환경)
  - [curl -d '{"name":"한글"}'가 DB에 mojibake로 저장됨](#curl--d-name한글가-db에-mojibake로-저장됨)
  - [turbo run dev가 spawn UNKNOWN (errno -4094)로 죽음](#turbo-run-dev가-spawn-unknown-errno--4094로-죽음)
  - [applicationDeadline이 표에 안 뜸 (Firefox/Safari, 저장은 됨)](#applicationdeadline이-표에-안-뜸-firefoxsafari-저장은-됨)
  - [dev 서버 재시작해도 EADDRINUSE :::3001이 반복됨](#dev-서버-재시작해도-eaddrinuse-3001이-반복됨)
- [프론트 UX/CSS](#프론트-uxcss)
  - [모바일에서 한글 안내 문구가 글자 단위로 쪼개짐](#모바일에서-한글-안내-문구가-글자-단위로-쪼개짐)
  - [모바일에서 관리자 페이지 진입 경로 부재](#모바일에서-관리자-페이지-진입-경로-부재)
  - [모바일 시트를 CSS로 숨겼더니 데스크톱에서 스크롤이 잠김](#모바일-시트를-css로-숨겼더니-데스크톱에서-스크롤이-잠김)
  - [훅이 ref를 객체에 담아 돌려주면 lint react-hooks/refs가 다른 값까지 막음](#훅이-ref를-객체에-담아-돌려주면-lint-react-hooksrefs가-다른-값까지-막음)
  - [Tailwind 폭 클래스를 덧붙였는데 안 먹음 (w-full + w-14)](#tailwind-폭-클래스를-덧붙였는데-안-먹음-w-full--w-14)
  - [편집·리스트 행이 좁은 화면에서 뭉개짐](#편집리스트-행이-좁은-화면에서-뭉개짐)
  - [VS Code 문제 패널에 디자인 시안 HTML의 CSS 에러 90개](#vs-code-문제-패널에-디자인-시안-html의-css-에러-90개)
- [설계 판단 (Advisor 경고 무시 등)](#설계-판단-advisor-경고-무시-등)
  - ["오늘 메모"를 day_notes에 두면 월요일에 주간 회고를 덮어씀](#오늘-메모를-day_notes에-두면-월요일에-주간-회고를-덮어씀)
  - [Supabase Security Advisor: announcement_targets "RLS Enabled No Policy"](#supabase-security-advisor-announcement_targets-rls-enabled-no-policy)

**배포**
- [Render (API)](#render-api)
  - [ERR_UNKNOWN_BUILTIN_MODULE: No such built-in module: node:sqlite](#err_unknown_builtin_module-no-such-built-in-module-nodesqlite)
  - [main에 병합했는데 Render 자동 배포가 안 뜸](#main에-병합했는데-render-자동-배포가-안-뜸)
  - [Cannot find module '/opt/render/project/src/apps/api/dist/main'](#cannot-find-module-optrenderprojectsrcappsapidistmain)
  - [빌드 실패 ERR_PNPM_NO_MATCHING_VERSION_INSIDE_WORKSPACE](#빌드-실패-err_pnpm_no_matching_version_inside_workspace)
  - [db:migrate가 이미 적용된 이전 마이그부터 재시도 (column already exists)](#dbmigrate가-이미-적용된-이전-마이그부터-재시도-column-already-exists)
  - [Prod에 SUPABASE_URL env 누락으로 API 부팅 실패](#prod에-supabase_url-env-누락으로-api-부팅-실패)
  - [브라우저 CORS 에러 (배포 후)](#브라우저-cors-에러-배포-후)
- [Vercel (Web)](#vercel-web)
  - [빌드에서 @repo/shared를 못 찾음](#빌드에서-reposhared를-못-찾음)
- [Supabase (prod)](#supabase-prod)
  - [Prod 마이그레이션 실패 후 스키마-Drizzle 트래킹 불일치](#prod-마이그레이션-실패-후-스키마-drizzle-트래킹-불일치)
  - [Supabase 비번 재설정 메일이 안 옴 (built-in SMTP 실질 사용 불가)](#supabase-비번-재설정-메일이-안-옴-built-in-smtp-실질-사용-불가)
- [시드 / 데이터 관리](#시드--데이터-관리)
  - [db:seed 재실행 위험 — 특정 테이블 전부 delete/reinsert](#dbseed-재실행-위험--특정-테이블-전부-deletereinsert)
  - [DEFAULT_* 확장이 기존 유저에게 반영 안 됨 (질문 30→100 등)](#default_-확장이-기존-유저에게-반영-안-됨-질문-30100-등)
- [스케줄러 (cronjob.org · 내부 cron)](#스케줄러-cronjoborg--내부-cron)
  - [cronjob.org "Failed (output too large)"](#cronjoborg-failed-output-too-large)
  - [cronjob.org 훅이 알림 없이 disabled됨](#cronjoborg-훅이-알림-없이-disabled됨)
- [RSS 수집 (외부 사이트)](#rss-수집-외부-사이트)
  - [네이버 D2만 status code 406](#네이버-d2만-status-code-406)
  - [우아한형제들만 prod에서 Status code 403 — 손절](#우아한형제들만-prod에서-status-code-403--손절)
<!-- /TOC -->

---

# 개발

## pnpm / 모노레포

### `pnpm install` 실행이 PowerShell에서 차단됨
- 상황: `pnpm install` 실행 시 `pnpm.ps1 cannot be loaded because running scripts is disabled` 에러
- 원인: Windows PowerShell의 실행 정책이 서명 안 된 `.ps1` 스크립트를 막음
- 해결: `pnpm.cmd install`로 `.cmd` 래퍼 호출 (정책 자체는 안 건드림)

### pnpm 11 설치가 exit 1 (`ERR_PNPM_IGNORED_BUILDS`)
- 상황: 새 dep 설치 후 pnpm이 exit 1 리턴 → `pnpm dev`가 사전 deps 재검증에서 죽음
- 원인: pnpm 11이 검증되지 않은 postinstall 스크립트에 대해 안내성 실패를 반환. `ignoredBuiltDependencies`에 넣어도 여전히 실패 코드 반환
- 해결: `pnpm-workspace.yaml`의 `allowBuilds:`에 `<pkg>: true`로 명시 승인 (검증된 패키지만). 예: `unrs-resolver`, `esbuild`

### workspace 패키지가 앱에서 import 안 됨
- 상황: `packages/shared`의 타입을 `apps/api`에서 import했는데 모듈을 못 찾음
- 원인: 앱의 `package.json`에 `"@repo/shared": "workspace:*"` 명시 안 함 → pnpm이 심볼릭 링크 안 만듦
- 해결: 사용하는 앱의 `dependencies`에 `"@repo/xxx": "workspace:*"` 추가 후 `pnpm install`

## Supabase 연결 (로컬 dev 세팅)

### `getaddrinfo ENOTFOUND db.<ref>.supabase.co`
- 상황: `db:migrate` 시 DNS 조회 실패
- 원인: Direct connection(`db.<ref>.supabase.co`)이 IPv6 전용 (유료 IPv4 애드온 없으면). 국내 대부분 인터넷은 IPv6 미지원
- 해결: Supabase Dashboard **Connect** → **Session pooler** URI로 교체 (`aws-0-<region>.pooler.supabase.com`, IPv4 지원)

### Session Pooler에서 `password authentication failed for user "postgres"`
- 상황: pooler 호스트는 잘 잡혔는데 인증 실패
- 원인: Session Pooler는 유저명이 `postgres.<project-ref>` 형식이어야 함 (pooler가 여러 프로젝트를 라우팅하므로 tenant 지정 필요)
- 해결: `.env`의 `DATABASE_URL` 유저 부분을 `postgres.<project-ref>`로. Supabase Connect 팝업의 pooler 문자열을 통째로 복사 후 `[YOUR-PASSWORD]`만 치환하는 게 안전

### Session Pooler에서 `(ENOTFOUND) tenant/user postgres.<ref> not found`
- 상황: `db:migrate`가 `CREATE SCHEMA "drizzle"`에서 FATAL. 연결 문자열은 그대로인데 REST(`<ref>.supabase.co/rest/v1/`)는 401로 정상 응답
- 원인: 프로젝트 자체는 살아 있지만 pooler(Supavisor) 쪽에 tenant가 아직 안 잡힌 상태. Dashboard에서 프로젝트 상태 확인·복구 직후 발생
- 해결: Dashboard에서 프로젝트 Healthy 확인 후 잠시 기다렸다 재시도 → 해결. 재시도 후 0029 DDL은 반영됐는데 트래킹 row만 빠진 상태였음 → `information_schema`/`pg_constraint`로 DDL 확인 후 트래킹 수동 INSERT(아래 "Prod 마이그레이션 실패 후..." 절차와 동일)
- 변형(2026-11-27): `/health`가 `db: error`, 같은 에러 + `<ref>.supabase.co` DNS 자체가 안 풀림 → 무료 티어 7일 미사용 일시정지(로컬 dev 프로젝트, 열흘 미사용). Dashboard에서 Restore → Healthy 뒤 API 재시작

## NestJS

### `tsconfig.json`의 `baseUrl` deprecated 경고
- 상황: `apps/api/tsconfig.json` 열면 IDE에 `'baseUrl' 옵션은 더 이상 사용되지 않으며 TypeScript 7.0에서 작동하지 않습니다`
- 원인: NestJS CLI 기본 스캐폴드가 `baseUrl: "./"`를 넣지만, path 매핑을 안 쓰면 불필요. TS 6.5+에서 deprecated
- 해결: `baseUrl: "./"` 라인 삭제 (`ignoreDeprecations` 로 덮는 건 임시방편이라 비추)

### Drizzle `db.delete`가 FK-restrict를 던져도 `err.code` 매칭이 miss (23503이 catch를 통과)
- 상황: `ExercisesService.remove`가 FK-restrict(23503)를 catch에서 잡아 `ConflictException`(409)로 변환하도록 짜뒀는데, 실제 삭제 시 500이 튀어나옴
- 원인: postgres.js가 원본 에러를 던질 땐 `err.code`에 SQLSTATE가 top-level로 담기지만, Drizzle delete 경로에서는 wrap된 에러가 `err.cause.code`로 밀리는 케이스
- 해결: `pgCode(err)` 헬퍼로 `err.code || err.cause?.code` 둘 다 훑도록 방어

### Service `insert().values({...})`가 DTO의 optional 필드를 조용히 drop
- 상황: `CreateTimeBlockDto`에 `startTime?: number` 필드 정의돼 있고 컨트롤러는 통과하는데, 실제 저장 후 DB에 startTime이 null
- 원인: 서비스가 `.values({ label: dto.label, sortOrder })`로 명시 필드만 insert. class-validator는 필드 검증만 하고 다음 계층으로 자동 전달 X — insert values는 개발자가 명시 스프레드해야 함
- 해결: `.values({ label, sortOrder, startTime: dto.startTime, endTime: dto.endTime })`로 확장. **신규 DTO 필드 추가 시 서비스 create/update 둘 다 확인**

### `DATABASE_URL is not set` — Nest 부트스트랩 전 module import 시점에 env 미로드
- 상황: `HealthController`가 `db/client`를 import → `client.ts`가 module load 시점에 `process.env.DATABASE_URL` 읽음 → 아직 `ConfigModule.forRoot`가 실행되기 전이라 undefined
- 원인: TS import는 hoisted. Nest의 ConfigModule은 `NestFactory.create()` 이후에야 .env를 로드
- 해결: `apps/api/src/bootstrap-env.ts`를 만들어 dotenv를 preload → `main.ts` 최상단에서 `import './bootstrap-env';`로 다른 import보다 먼저 실행

### Drizzle `sql\`\`` 안 correlated subquery가 항상 빈 결과
- 상황: `announcements/unread` 서비스에서 `sql\`NOT EXISTS (SELECT 1 FROM ${announcementReads} r WHERE r.announcement_id = ${announcements.id})\`` 결과가 항상 `[]`
- 원인 추정: sql 템플릿에서 테이블 참조와 outer query 컬럼과 파라미터가 뒤섞이면 Drizzle이 correlated subquery로 안전히 렌더링한다는 보장이 없음
- 해결: 서비스를 앱-레벨 필터로 재작성. 초기 유저 수 작아 오버헤드 미미하고 로직이 눈에 보여 디버깅 쉬움

### 어드민 endpoint에서 여러 클릭 이동 시 HTTP 429
- 상황: `/admin` 하위 페이지를 오가면서 UserPicker 등 열면 `GET /admin/users failed: HTTP 429` (전역 ThrottlerGuard 60/min per IP)
- 원인: `/admin/*`는 admin 1인만 접근하고 페이지 오가는 동안 profile fetch + admin/users fetch + UserPicker fetch가 짧은 시간에 누적
- 해결: `AdminController`에 `@SkipThrottle()` 클래스 데코 부착 (AdminGuard로 접근 이미 통제됨). `UserPickerModal`에 모듈 레벨 캐시로 여닫기마다 재fetch 방지

### Drizzle 마이그레이션 번호 충돌 (병합 대기 중 다른 PR과)
- 상황: PR A가 `0005_*.sql` 만들어놓고 대기, 새 브랜치에서 `db:generate` 실행 → 새 마이그레이션도 `0005_*.sql`로 생성 → 나중에 rebase 시 충돌
- 원인: drizzle-kit이 idx를 `_journal.json`의 마지막 idx+1로 결정. 병합 안 된 PR의 파일이 로컬에 없으니 같은 번호가 다시 나옴
- 해결: 병합 이후 rebase 시 잘못된 번호 파일 삭제 → `_journal.json`의 해당 entry 제거 → `db:generate` 재실행하면 다음 번호로 다시 생성됨

## class-validator / DTO

### `IsEnum`이 readonly 배열에서 값 목록을 비운다
- 상황: `@IsEnum(['big_tech', 'sme', ...] as const)`로 검증 걸었더니 에러 메시지가 값 목록이 비어 있음
- 원인: class-validator의 `getValidEnumValues`가 숫자 인덱스를 걸러내는데, 배열은 키가 전부 숫자 인덱스라 필터 후 빈 배열
- 해결: enum을 객체 형태로 (`{ big_tech: 'big_tech', ... } as const`) 정의

### `enableImplicitConversion: true` + `@Transform` boolean이 뒤엎힌다
- 상황: 쿼리 `?isHiring=false`가 `?isHiring=true`처럼 동작. `@Transform`으로 `'false' → false` 변환 걸었는데도 무시됨
- 원인: `transformOptions: { enableImplicitConversion: true }`가 declared type(`boolean`)에 맞춰 `Boolean(value)`를 적용. `Boolean('false') === true`
- 해결: `enableImplicitConversion` 제거. 숫자 쿼리는 필드별 `@Type(() => Number)`로 명시. Boolean은 `@Transform`으로 직접 다룸

### `@IsUrl`이 한글 쿼리스트링 채용 URL을 400으로 거부
- 상황: `/jobs` UrlPopover에서 공고 링크 저장 시 400 `postingUrl must be a URL address`
- 원인: class-validator `@IsUrl`이 validator.js `isURL()`을 그대로 씀. 기본값이 IDN 거부라 잡코리아·사람인 등 한글 파라미터 URL이 통과 못 함
- 해결: `@Matches(/^https?:\/\/.+/i)` + `@MaxLength()`로 대체. 프론트가 이미 `new URL()` 검증하므로 서버는 얕게

### PATCH 400/500 에러가 body 없이 status만 던져지면 원인 파악이 오래 걸림
- 상황: 클라이언트 콘솔에 `PATCH /companies/xxx failed: HTTP 400`만 나오고 어떤 필드가 왜 거부됐는지 안 보임
- 원인: mutation 헬퍼가 `res.status`만 붙여서 throw. Nest 응답 body의 `{"message":[...]}`를 안 읽음
- 해결: `!res.ok` 분기에서 `await res.text()`를 붙여 `HttpError` 메시지에 포함

## Next.js 프론트

### `Hydration mismatch` 콘솔 에러 (layout.tsx)
- 상황: `/` 렌더 시 콘솔에 "A tree hydrated but some attributes of the server rendered HTML didn't match the client properties" (line 22, `<html>`)
- 원인: 브라우저 확장 프로그램이 서버 HTML을 받은 후 하이드레이션 전에 `<html>` 태그 속성을 수정
- 해결: `<html>`에 `suppressHydrationWarning` 추가. 최상위에만 적용

### `PageProps<'/jobs'>`가 typecheck에서 `does not satisfy '/'`로 실패
- 상황: 새 route 추가 후 typecheck 하면 `Type '"/jobs"' does not satisfy the constraint '"/"'`
- 원인: Next 16 `PageProps<T>` 유틸이 `.next/dev/types/routes.d.ts` union을 참조. `next dev`/`build` 안 돌리면 union이 `'/'`만 포함
- 해결: 새 route 파일 만든 뒤 최소 한 번 `next dev` 띄우거나 `next build` 실행

### 삭제한 route가 `.next/dev/types/validator.ts`에 잔재로 남아 타입 에러
- 상황: `apps/web/src/app/api/auth/login/route.ts` 지웠는데 `Cannot find module '.../route.js'`
- 원인: Turbopack이 이전 dev 실행 때 만든 `.next/dev/types/validator.ts` 캐시가 삭제된 route 참조
- 해결: `rm -rf apps/web/.next` 후 재빌드

### 브랜치 이동 후 `pnpm typecheck`가 사라진 route validator를 참조하며 실패
- 상황: 브랜치 checkout으로 route 파일 없어졌는데 `.next/types/validator.ts` 참조 실패
- 원인: `.next/` 캐시가 이전 브랜치의 라우트 기준 validator를 남겨둠
- 해결: `rm -rf apps/web/.next` 후 다시 typecheck. 브랜치 자주 오갈 때 첫 typecheck에서 걸리면 의심

### `@dnd-kit` `DndContext` SSR Hydration mismatch (`aria-describedby`)
- 상황: 콘솔 "A tree hydrated but some attributes…" + diff가 `aria-describedby="DndDescribedBy-1"` ↔ `-2`
- 원인: `DndContext`가 접근성 설명문 ID를 내부 counter로 생성 — 모듈 로드/렌더 순서가 서버/클라에서 미묘하게 달라지면 번호가 어긋남
- 해결: `const id = useId(); <DndContext id={id} ...>` — React 19 `useId`로 안정적 ID 고정. 같은 페이지에 DndContext 여러 개(데스크톱/모바일 뷰)면 각각 넣기

### Turbopack: "next/headers를 client 번들에 include" 빌드 실패
- 상황: `pnpm --filter web build` 시 `next/headers` 관련 에러 (App Router인데 Pages Router 언급은 오해 소지)
- 원인: `lib/api.ts`의 `authHeaders()`에 dynamic import를 걸었지만 Turbopack이 dynamic import까지 모듈 그래프에 포함 → client 번들에 `next/headers` 딸려옴
- 해결: `lib/supabase/auth-header.ts`에 `'use server'` 지시자 붙여 Server Action으로 분리. api.ts는 Server Action reference만 import. Phase 12.2 참고

### Optimistic 토글 버튼이 연타에 반응이 느려짐
- 상황: 하트/토글 버튼을 빠르게 누르면 두번째 클릭이 지연되거나 잘못된 값으로 되돌아감
- 원인: `disabled={isPending}` + `useTransition`으로 PATCH+`router.refresh` 왕복 중 버튼이 잠김. `useEffect([value])`가 매번 prop→state 리셋
- 해결: `disabled` 제거 + `inFlightRef` 카운터로 왕복 중일 땐 useEffect의 prop 동기화 skip

### Nest 핸들러가 `null` 반환하면 client의 `res.json()`이 터짐
- 상황: `/workout-sets/previous`가 이전 세션 없을 때 `null` 반환 → 클라 `SyntaxError: Unexpected end of JSON input`
- 원인: NestJS는 handler가 `null`을 리턴하면 응답 바디를 비워버림 (Content-Length: 0). `res.json()`이 파싱 실패
- 해결: 클라에서 `res.text()`로 먼저 읽고 empty면 `null` 반환

### 세트 값 전부 지워도 잔디에 오늘 셀이 계속 뜸
- 상황: `/workouts`에서 오늘 세트 다 지우고 blur → sets는 삭제 → 잔디에 오늘 셀 여전히 초록
- 원인: `batchReplace`가 sets만 replace하고 `workout_sessions` row는 유지. 잔디는 세션 존재 여부만 봄
- 해결: `batchReplace` 트랜잭션 안에서 sets 0개 + note 비어있으면 세션도 delete. commit 후 `router.refresh()`

### 클라이언트 필터 컴포넌트에서 URL → local input state 동기화 안 됨
- 상황: `useState(currentSearch)`로 초기화한 검색 input이, URL을 chip 클릭/뒤로가기로 외부 변경했을 때 값을 안 따라감
- 원인: `useState` 초기화는 mount 1회. URL이 바뀌어도 state는 안 흔들림
- 해결: `lastPushedRef`로 "내가 마지막에 push한 값" 추적 → URL current 값이 lastPushed와 다르면 input state 강제 동기화

### `/workouts` 세트 입력 시 두 번째 필드 값이 씹힘
- 상황: 무게 입력 후 Tab하여 횟수 입력하는 순간 UI에서 방금 입력한 숫자가 사라짐
- 원인: 무게 blur → `commit` → `router.refresh()` → 서버가 새 `existingSets` 반환 → useEffect가 rows를 `initRows`로 재초기화 → 그 사이 사용자가 다음 필드에 typing한 값이 덮어쓰기됨
- 해결: useEffect 시작에서 `rowsSignature(rows) !== lastSavedRef.current`이면 재초기화 skip

### 소프트 네비게이션 후 클라이언트 shadow state가 이전 값 그대로 (LearnCard 별표)
- 상황: `/learn/review`에서 `[별표]` toggle 진입 시 카드의 ★가 첫 렌더에서 빈 ☆로 뜨고, F5 새로고침해야 채워짐. 카테고리 chip 변경도 같은 패턴
- 원인: `<Link>`/`router.push`는 soft navigation이라 서버 컴포넌트만 재렌더, 하위 클라이언트 컴포넌트 인스턴스는 재사용됨. `useState(() => ...)` 초기값은 첫 마운트에만 계산되므로 새 props가 와도 shadow는 이전 값 그대로
- 해결: 부모에서 `key={mode}:${categories}` 같은 네비 파라미터 조합을 걸어 재마운트 강제
- 재발(2026-10-29): `/calendar`를 보던 중 일정 알림 클릭(`router.push('/calendar?date=…')`)해도 `CalendarView`의 `useState(initialSelectedIso)`가 이전 날짜 유지 → `key={initialSelectedIso}`. 셀 클릭은 `history.replaceState`라 라우터가 안 바뀌어 리마운트 안 됨(의도대로)

### Modal 안의 커스텀 Select가 옵션 선택 즉시 모달을 닫음
- 상황: 회사 추가 / 운동 추가 모달에서 dropdown 옵션을 누르면 값 저장 없이 모달이 닫힘
- 원인: 모달이 `useOutsideClick`으로 바깥 감지 → 프로젝트의 `Select` 컴포넌트는 popover를 `createPortal(document.body)`로 렌더링. cardRef의 DOM 자식이 아니라 outside로 판정
- 해결: dialog wrapper의 `onMouseDown`에서 `e.target === e.currentTarget`(=진짜 backdrop) 조건일 때만 닫음
- 재발(2026-10-24): `/jobs` 셀 팝오버(`useOutsideClick([anchorRef, popoverRef])`) 안에 Select를 넣어도 같은 이유로 닫힘 → `SubmittedDocsPopover`는 Select 대신 문서 목록을 버튼 리스트로 노출해 회피

### `AddTimeBlockRow` Enter로 저장 시 시간블록이 두 개 생성
- 상황: `/routines`에서 "+ 블록 추가" → 이름 입력 → Enter → API 두 번 호출로 동일 label 2개 등록
- 원인: `onKeyDown(Enter)` → `submit()` → `setEditing(false)` → input unmount → onBlur trigger → `submit()` 재호출
- 해결: 별도 `submittedRef` in-flight guard. 첫 submit에서 true로 세팅해 재진입 차단

### 커스텀 Select 팝오버가 트리거에서 멀리 뜸 (prod-only)
- 상황: `/jobs` 표 행의 Select를 열면 popover가 트리거에서 벗어난 위치(주로 뷰포트 상단)에 렌더링. 로컬 dev에선 재현 안 됨
- 원인 추정: `usePopoverPosition`이 `POPOVER_MAX_HEIGHT=288` 추정값으로 `pos.top` 계산. 실제 popover가 훨씬 짧을 때 "above" 배치 시 앵커 위로 큰 공백. `useLayoutEffect`가 `leftPx`만 실측 보정하고 `top`은 방치
- 해결: `Select.tsx`에서 popover mount 후 `getBoundingClientRect()`로 실측한 높이·너비 기준으로 top·left 둘 다 재계산. 첫 렌더는 `visibility: hidden`으로 flash 방지
- 재발(2026-10-24): `/jobs` 셀 팝오버(제출본·메모·공고 링크)도 추정 높이로 위에 떠서 버튼과 벌어짐 → 같은 실측 로직을 `usePopoverPosition.ts`의 `useMeasuredTop`으로 공용화(+`ResizeObserver`로 열린 뒤 높이 변화도 추적). 새 팝오버 Body는 이 훅으로 top 계산

### 커스텀 Select 열린 상태에서 화살표 키가 1칸만 내려가고 다시 올라감
- 상황: Select 열어놓고 ArrowDown 연타하면 첫 press는 이동하는데 두 번째부터 원래 위치로 되돌아옴
- 원인: 팝오버가 열려도 focus는 트리거 버튼에 남아있음. 키가 눌리면 `onTriggerKeyDown`이 `openPopover()` → `setHighlightIdx(computeInitialHighlight())`로 리셋 + 같은 이벤트가 document에 bubble → 리스너가 `prev + 1`. 두 setState가 큐잉되며 리셋이 우세
- 해결: `onTriggerKeyDown`이 popover가 **닫혀 있을 때만** `openPopover()` 호출. 열려있으면 preventDefault만 하고 이동은 document 리스너에 위임

### 로그아웃/재로그인 시 브라우저 알림 이력이 계정 간 섞임
- 상황: 계정 A → 로그아웃 → 계정 B 로그인 → NotifBell 드로어에 A의 이력이 그대로
- 원인: `notif-log.ts`가 localStorage 단일 키(`rally.notif.log`)를 사용. auth 세션 무관하게 유지
- 해결: `KEY_USER_ID` 마커 추가 + `ensureLogScope(currentUserId)` — 이전 마커와 다르면 청소. `NotifAuthSync`가 `SIGNED_IN`/`INITIAL_SESSION`/`TOKEN_REFRESHED`에서 호출

### 마감 알림이 하루 중 나중에 추가한 회사를 놓침
- 상황: 오전에 D-1 알림 5곳 발송 → 오후에 새 회사 D-1으로 추가 → 새로고침해도 알림 안 옴
- 원인: `wasFiredToday(daysLeft)` 마커가 daysLeft 단위 boolean이라 오늘 한 번이라도 발송되면 무조건 skip
- 해결: 마커 포맷을 `{ date, ids: string[] }` JSON으로 변경. `getFiredIdsToday(daysLeft)`가 Set 반환 → 새 회사만 발송

### `Manifest: Line: 1, column: 1, Syntax error.` + 첫 렌더 느림
- 상황: 로그인 후 페이지에서 콘솔에 manifest.webmanifest Syntax error 두 번. 로그인 직후 첫 렌더 유독 느림
- 원인: `proxy.ts`의 `matcher`가 excludes에 `.webmanifest`·`.png`·`.svg` 등 정적 파일 제외 누락 → 세션 없으면 `/login`으로 redirect돼 HTML이 돌아오고 브라우저가 이를 manifest로 파싱하려다 실패. 세션 있어도 요청마다 `getUser()` 서버 왕복이 병렬 asset 요청 수만큼 지연 누적
- 해결: matcher 정규식을 확장자 기반으로 넓혀서 정적 파일 통째로 제외: `/((?!_next/static|_next/image|.*\.(?:svg|png|jpg|jpeg|gif|webp|ico|webmanifest|txt|xml)$).*)`

### 모든 페이지 전환이 1초 근처로 체감 느림 (렉은 아닌데 답답)
- 상황: 사이드바 클릭·필터 chip·버튼 등 SSR 왕복이 있는 조작 대부분이 1초 언저리. `/learn` DevTools Timing에서 TTFB ~716ms + content download ~402ms
- 원인: Vercel Function Region 기본값이 `iad1`(Washington). 한국 사용자의 SSR 왕복이 브라우저 → Vercel iad1 → Render Singapore → Supabase Seoul → 역순으로 태평양을 두 번 건넘. 홉당 150-230ms 페널티가 페이지마다 붙음
- 해결: `apps/web/vercel.json`에 `{"regions":["icn1"]}` 추가 + Vercel 대시보드 Settings → Functions → Function Region을 Seoul로 변경 후 Redeploy. iad1 → icn1 이관으로 SSR TTFB 400ms+ 단축
- 재측정(2026-12-17, 같은 코드 A/B): v1.7.0을 iad1 프리뷰와 icn1 운영에 띄워 로그인 후 `/learn` HTML을 리전당 2라운드×10회 교차 측정(`fetch` no-store, Resource Timing `responseStart − requestStart`, API 예열). TTFB 중앙값 1228·1213ms → 381·346ms(약 −70%), TTFB+다운로드 약 1.6s → 0.6s(−61%). `/login`(API 없음) curl 20회는 439 → 128ms. 리전 확인은 응답 헤더 `x-vercel-id`의 `엣지::함수`(`icn1::iad1`) — 미들웨어가 바로 응답한 307엔 함수 리전이 안 찍힘

### /signup에서 `/api/proxy/profiles/check-nickname` 401
- 상황: /signup 닉네임 필드가 401로 중복검사 실패. 백엔드에 `@Public()`이 있어도
- 원인: 요청 경로는 브라우저 → Next `proxy.ts` middleware → `/api/proxy/[...path]` → NestJS. Middleware가 세션 없는 `/api/*` 요청을 401로 차단해서 NestJS의 `@Public()`은 도달 못 함
- 해결: `proxy.ts`의 `PUBLIC_PATHS`에 `/api/proxy/profiles/check-nickname` 추가. **인증이 두 겹(Next middleware + NestJS Guard)이라 공용 엔드포인트는 양쪽 다 열어야 함**

### 빌드 로그에 `Dynamic server usage: Route /today couldn't be rendered statically` 다수
- 상황: `/today` 카드별 fetch를 `try/catch`(`settle()`)로 감싸 실패를 카드 안에 가뒀더니 `pnpm build`가 이 에러를 섹션마다 출력(빌드 자체는 성공)
- 원인: Next는 `cookies()`·`no-store` fetch 같은 요청 시점 API를 만나면 내부 에러를 던져 동적 렌더로 전환하는데, 앱의 catch가 그걸 삼킴. 다른 곳의 비보호 `cookies()` 덕에 우연히 `ƒ`로 잡혔을 뿐, 아니면 에러 상태가 정적 HTML로 굳을 수 있음
- 해결: catch 첫 줄에서 `unstable_rethrow(e)`(`next/navigation`) 후 처리(`lib/today-data.ts`의 `settle`). `.catch(() => null)` 패턴도 같은 문제라 함께 교체

### 통계 탭으로 갈 때 '루틴 트래커' 같은 부모 제목 로딩이 먼저 깜빡임
- 상황: `/jobs` → `/routines/statistics` 이동 시 `routines/loading.tsx`(트래커 틀)가 잠깐 뜬 뒤 통계 로딩으로 바뀜
- 원인: 부모 세그먼트의 `loading.tsx`는 하위 라우트까지 Suspense로 감쌈 — 형제 탭인데도 부모 로딩이 먼저 걸림
- 해결: 부모 `page.tsx` · `loading.tsx`를 route group `(index)/`로 옮겨 그 페이지에만 걸리게(URL 그대로). 하위에 loading이 없던 곳(`jobs/statistics`)은 새로 추가. 옮긴 뒤 `.next/types`가 옛 경로를 가리켜 tsc가 깨지면 `next typegen`

### 로그인 후 '로그인 중'에서 멈췄다가 새로고침하면 풀림
- 원인: 로그인 성공 직후 `router.replace(next)` + `router.refresh()`를 연달아 불러 이동과 새로고침이 경쟁
- 해결: `window.location.replace(next)` 한 번(전체 이동이라 새 세션 쿠키로 서버가 처음부터 그림). 가입 · 비번 재설정 완료도 같게

## Windows 개발환경

### `curl -d '{"name":"한글"}'`가 DB에 mojibake로 저장됨
- 상황: Git Bash curl로 한글 JSON POST → DB에 `���̹�` 저장
- 원인: Windows curl.exe가 콘솔 코드페이지(cp949)로 body 인코딩. 서버는 UTF-8 가정
- 해결: PowerShell `Invoke-RestMethod ... -Body $body -ContentType 'application/json; charset=utf-8'`로. curl 쓰려면 `--data-binary @file.json`

### `turbo run dev`가 `spawn UNKNOWN` (errno -4094)로 죽음
- 상황: `pnpm dev` → `Error: spawn UNKNOWN`
- 원인: Windows 11 Smart App Control / Device Guard가 서명 안 된 `turbo.exe` 차단
- 해결: turbo 자체 제거. 루트 `package.json` scripts를 `pnpm -r --parallel run dev`로 교체. 앱 2개짜리 모노레포엔 turbo 캐시 이득 없음

### `applicationDeadline`이 표에 안 뜸 (Firefox/Safari, 저장은 됨)
- 상황: PATCH로 값 저장 → GET에서 `"2026-08-25 09:00:00+00"` 반환 → 프론트가 `—`로 표시. Chrome은 정상
- 원인: PostgreSQL timestamptz의 텍스트 반환 형식(공백+짧은 `+00`)이 비표준. Firefox/Safari `new Date()`가 `Invalid Date`
- 해결: 표시 helper에서 공백→`T`, `+00`→`+00:00` 정규화 후 `new Date()`

### dev 서버 재시작해도 `EADDRINUSE :::3001`이 반복됨
- 상황: 프로세스 죽였는데 재시작 시 계속 포트 잡힘
- 원인: Windows에서 pnpm 래퍼를 죽여도 자식 node.exe가 살아남음
- 해결: `netstat -ano | grep ":3001.*LISTENING"`으로 PID 찾고 `taskkill //PID <pid> //F`

## 프론트 UX/CSS

### 가로 스크롤 칩 줄에서 칩 누름 자리(`::before`)가 안 넓어짐
- 상황: `HIT_AREA_CHIP`(위아래 2px)을 붙였는데 모바일 학습 칩 위쪽 1.5px을 누르면 칩이 아님
- 원인: `overflow-x: auto`면 `overflow-y`도 auto가 되어 칩 줄 밖으로 나간 `::before`가 잘림
- 해결: 그 스크롤 줄에 `py-0.5 -my-0.5`(자리 그대로, 안쪽 여백만) — 학습 · 블로그 · 설정 질문 칩 줄

### 모바일에서 한글 안내 문구가 글자 단위로 쪼개짐
- 상황: 좁은 화면에서 한글 어절 끝에서 글자 사이 개행 ("버튼" → "버\n튼")
- 원인: CSS 기본 `word-break: normal`은 CJK 사이라면 어디서든 개행 허용
- 해결: `globals.css`의 `body`에 `word-break: keep-all; overflow-wrap: break-word;`

### 모바일에서 관리자 페이지 진입 경로 부재
- 상황: 사이드바가 `hidden md:flex`로 데스크톱 전용이라 모바일에선 관리자 링크 사라짐
- 원인: 다인화 후에도 어드민 진입점을 사이드바만 두었음. BottomNav엔 관리자 슬롯 없음
- 해결: `/settings` 상단에 SSR 프로필 카드(닉네임 + isAdmin일 때 관리자 링크). 데스크톱은 `md:hidden`으로 중복 방지
- 변경(2026-11-17, #224): 프로필 카드 삭제 → 더보기 시트 '관리자 페이지' 줄(관리자만). 확인은 `lib/useIsAdmin`(사이드바와 같은 promise 공유)

### 모바일 시트를 CSS로 숨겼더니 데스크톱에서 스크롤이 잠김
- 상황: 시트(`md:hidden`)와 팝오버를 둘 다 그려 두고 CSS로 하나를 숨겼는데, 데스크톱에서 시트를 열면 화면이 스크롤되지 않음
- 원인: `BottomSheet`는 열리면 body 스크롤을 잠그는데, CSS로 안 보여도 컴포넌트는 마운트돼 open 상태가 그대로 동작
- 해결: `lib/useIsMobile`(matchMedia + useSyncExternalStore, 서버 false)로 시트와 팝오버 중 하나만 렌더

### 훅이 ref를 객체에 담아 돌려주면 lint `react-hooks/refs`가 다른 값까지 막음
- 상황: `useAddExerciseForm()`이 `{ nameRef, isPending, … }`를 돌려주자 렌더 중 `f.isPending`을 읽는 줄에서 "Cannot access refs during render"
- 원인: React 컴파일러 lint는 ref가 든 객체 전체를 ref로 취급
- 해결: ref는 쓰는 컴포넌트에서 `useRef`로 만들고 훅 인자로 넘김(훅은 ref를 돌려주지 않음)

### Tailwind 폭 클래스를 덧붙였는데 안 먹음 (`w-full` + `w-14`)
- 상황: 입력칸 공용 클래스(`w-full` 포함)에 `w-14`를 덧붙였더니 여전히 꽉 차서 한 줄에 안 들어감
- 원인: 같은 속성 두 클래스는 쓴 순서가 아니라 CSS 생성 순서로 이김
- 해결: 폭이 빠진 별도 상수(`FIELD_INPUT_NUM`, `POPOVER_INPUT_BASE`)를 쓰고 폭은 한 번만. variant끼리 겹칠 때(`not-first:border-l` vs `max-md:border-l-0`)도 클래스를 조건으로 통째로 고름

### 편집·리스트 행이 좁은 화면에서 뭉개짐
- 상황: `BlogSourcesManager`·`ExercisesManager` 등 한 줄에 chevron + name + URL/뱃지 + 버튼 여러 개인 flex 행이 모바일에서 겹치거나 밖으로 밀림
- 원인: (1) `truncate` 걸린 자식의 조상 flex에 `min-w-0` 없어 shrink 안 됨, (2) 편집 상태의 고정폭(`w-64`), (3) wrap 미허용
- 해결: 조상 flex에 `min-w-0` 추가, 고정폭 제거, 필요시 `flex-wrap`

### VS Code 문제 패널에 디자인 시안 HTML의 CSS 에러 90개
- 상황: `docs/design/` 시안을 커밋한 뒤 "at-rule 또는 선택기가 필요함", "{ 필요" 에러가 대량 표시. 빌드·실행엔 영향 없음
- 원인: 디자인 툴 포맷이라 `style="background: {{accent}}"`처럼 inline style에 템플릿 바인딩. VS Code 내장 CSS 검사기가 `{{ }}`를 CSS로 파싱
- 해결: 확장자를 `.dc.html`로 바꾸고 `.vscode/settings.json`에 `"files.associations": { "*.dc.html": "handlebars" }`. `.vscode/`는 gitignore라 PC마다 로컬 설정 필요

## 설계 판단 (Advisor 경고 무시 등)

### "오늘 메모"를 `day_notes`에 두면 월요일에 주간 회고를 덮어씀
- 상황: `/today` 메모를 이름만 보고 `getDayNotes`/`upsertDayNote`로 구현하려 함
- 원인: `day_notes`는 루틴 탭 "이번주 회고"(`RoutineRetro`) 전용 — 그 주 **월요일 날짜**를 키로 저장. 날짜별 메모로 쓰면 월요일 메모 = 회고 칸
- 해결: 날짜별 메모는 캘린더와 같은 `scheduler_memos`(`upsertSchedulerMemo`, `getSchedulerEvents`의 `kind:'memo'`) 사용. `day_notes`는 회고 전용으로 유지

### Supabase Security Advisor: `announcement_targets` "RLS Enabled No Policy"
- 상황: Advisors → Security 탭에 Info 1건. `public.announcement_targets`에 RLS 켜져있는데 정책 0개
- 원인: 이 테이블은 **설계상 authenticated에게 SELECT조차 열지 않음** (누가 어떤 공지의 대상인지 = 개인정보). 접근은 NestJS(postgres role)에서만 이뤄지고 RLS 우회
- 해결: **정책 추가 금지** — 추가하면 개인정보 노출. Advisor Info는 무시. 접근 경로 추적하려면 웹은 `grep announcementTargets apps/web/src` = 0건, API는 `admin.service.ts` / `announcements.service.ts`만

---

# 배포

## Render (API)

### `ERR_UNKNOWN_BUILTIN_MODULE: No such built-in module: node:sqlite`
- 상황: `NODE_VERSION=20.x`로 배포 → Node 설치 직후 죽음
- 원인: `node:sqlite`는 Node 22.5+ experimental / 24 stable. monorepo 의존 트리에서 이 API를 요구하는 툴이 낮은 Node에서 로드됨. `NODE_VERSION=20.20.2` 같은 존재 안 하는 버전 지정도 fallback 이상하게
- 해결: `NODE_VERSION=22.11.0`(현 Active LTS) 지정 → **Clear build cache & deploy**

### main에 병합했는데 Render 자동 배포가 안 뜸
- 상황: v1.7.0 · v1.8.0 · v1.8.1 릴리스에서 main 병합 뒤 Vercel만 배포되고 Render는 소식이 없어 수동으로 배포
- 원인: Render Auto-Deploy가 "After CI Checks Pass"인데 `test.yml`의 push 대상이 develop뿐이라 main 병합 커밋에 체크가 0개. Render는 체크가 0개면 배포하지 않음(공식 문서)
- 해결: `test.yml` push 대상에 main 추가. 그래도 안 뜨면 Render → Manual Deploy

### `Cannot find module '/opt/render/project/src/apps/api/dist/main'`
- 상황: Render 부팅 시 `node dist/main` 실패. 로컬에선 `pnpm --filter api build` 통과했는데 산출물이 `dist/src/main.js`
- 원인: `drizzle.config.ts` 같은 루트 스크립트가 `tsconfig.build.json`에서 제외 안 됨 → nest build 대상 포함 → rootDir이 `apps/api/`로 넓어져 산출물이 `dist/src/*`로 밀림
- 해결: `tsconfig.build.json`의 `exclude`에 `"drizzle.config.ts"` 추가. `rm -rf apps/api/dist && pnpm --filter api build`로 확인
- 주의: fix 병합 후에도 동일 에러면 **Manual Deploy → Clear build cache & deploy** (Render가 이전 실패 빌드의 `dist/`를 캐시)

### 빌드 실패 `ERR_PNPM_NO_MATCHING_VERSION_INSIDE_WORKSPACE`
- 상황: Render 첫 배포 시 pnpm install 실패
- 원인: **Root Directory**를 `apps/api`로 지정 → 워크스페이스 의존이 부모 pnpm-workspace.yaml 컨텍스트 밖이라 매칭 실패
- 해결: Root Directory를 **비워둠**(`.`) + build command에 `pnpm --filter api build`. 재배포 시 Clear build cache

### `db:migrate`가 이미 적용된 이전 마이그부터 재시도 (column already exists)
- 상황: 새 마이그 돌렸는데 그 전 마이그(예: 0006)부터 재적용 시도 → `column "xxx" already exists`
- 원인: `drizzle.__drizzle_migrations` 테이블의 마지막 레코드 `created_at`이 현재 `_journal.json`의 `when` 값과 어긋남. 과거 어느 시점에 `db:generate` 다시 돌리면서 journal의 `when`이 바뀌었지만 DB tracker는 옛 값 그대로
- 해결: DB tracker의 마지막 레코드 `created_at`을 journal의 `when` 값으로 UPDATE. 임시 tsx 스크립트로 직접 접속해 `UPDATE drizzle.__drizzle_migrations SET created_at = <journal.when> WHERE id = <last>` 후 재실행. 임시 스크립트는 세션 후 삭제

### Prod에 `SUPABASE_URL` env 누락으로 API 부팅 실패
- 상황: 릴리스 배포 즉시 `Error: SUPABASE_URL is required in production — refusing to boot with auth disabled.`로 exit 1
- 원인: `bootstrap-env.ts` fail-fast. `NODE_ENV=production && !SUPABASE_URL`이면 부팅 거부. 배포 파이프라인은 코드만 옮기고 env는 대시보드에 손으로 등록해야 함
- 해결: Render Environment → `SUPABASE_URL = https://<ref>.supabase.co` 추가 → Manual Deploy. 동시에 Vercel도 `NEXT_PUBLIC_SUPABASE_URL` · `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` 세팅. 릴리스 체크리스트에 env-diff 항목 필요

### 브라우저 CORS 에러 (배포 후)
- 상황: Vercel 사이트에서 fetch → `blocked by CORS policy: No 'Access-Control-Allow-Origin' header`
- 원인: Render의 `CORS_ALLOWED_ORIGIN`이 `*` 그대로거나 실제 Vercel URL과 오타
- 해결: Render → Environment → 실제 Vercel URL들로 comma-separated (production alias + branch alias 둘 다)

## Vercel (Web)

### 빌드에서 `@repo/shared`를 못 찾음
- 상황: Vercel 빌드 로그에 `Module not found: Can't resolve '@repo/shared'`
- 원인: Root Directory 지정 오류 또는 `pnpm-lock.yaml` 미커밋
- 해결: **Root Directory**를 `apps/web`으로. `pnpm-lock.yaml`이 repo 루트에 커밋됐는지 확인

## Supabase (prod)

### Prod 마이그레이션 실패 후 스키마-Drizzle 트래킹 불일치
- 상황: `db:migrate`가 여러 미적용 마이그(0010~0013)를 한 번에 돌리다 0012 `SET NOT NULL`에서 실패. 결과적으로 prod엔 0011 컬럼은 반영되고 FK/트래킹은 미반영. SQL Editor 붙여넣기도 긴 identifier에서 mangling
- 원인: (a) Drizzle 마이그레이터는 pending을 all-or-nothing으로 굴리는 게 이상적이지만 실제 postgres.js 상호작용에서 부분 반영 가능, (b) 브라우저 붙여넣기가 긴 SQL 잘라내는 이슈
- 해결 흐름:
  1. `information_schema.columns` / `pg_constraint` / `drizzle.__drizzle_migrations`로 정밀 진단
  2. 부족한 조각을 담은 one-off `prod-recovery-*.sql` 파일 작성
  3. `apps/api/src/db/apply-sql-file.ts` 유틸로 파일 통짜 전송 (브라우저 우회)
  4. Drizzle 트래킹에 수동 INSERT (`hash`는 라벨, `created_at`는 `_journal.json`의 `when`)
  5. NULL owner_id 소량이면 backfill 대신 DELETE (prod가 사실상 비어있을 때만)
  6. `db:migrate` 재실행 → 미적용 마이그 순차 적용
  7. 검증: 트래킹 개수 · `is_nullable='NO'` · `rowsecurity=true` 예상치 대조
- 재발 방지: prod 마이그 실행 전 `db:generate`로 "No schema changes" 확인, 대규모 마이그는 **파일을 하나씩** 개별 실행. [release.md](./release.md#마이그가-여러-개-쌓였을-때) 참고

### 운영에서 "구글로 계속하기"가 localhost로 돌아감
- 상황: Google 인증 · Supabase `/callback`까지 성공(Auth Logs)했는데 사이트로 안 돌아옴. 모든 요청 referer가 `http://localhost:3000`
- 원인: prod 프로젝트 Site URL이 localhost였고, 콜백 `https://rallyweb-lac.vercel.app/auth/callback`이 Redirect URLs 허용 목록에 없어서 Supabase가 Site URL로 되돌려 보냄(도메인 바꾼 뒤 갱신 누락)
- 해결: prod → Authentication → URL Configuration에서 Site URL을 운영 주소로, Redirect URLs에 `https://rallyweb-lac.vercel.app/**` 추가(2026-12-12). 도메인 바꿀 때 이 두 칸도 같이

### Supabase 비번 재설정 메일이 안 옴 (built-in SMTP 실질 사용 불가)
- 상황: `/forgot-password` 요청 → Auth Logs `POST /auth/v1/recover` 200 정상 → 받은편지함/스팸 어디에도 메일 없음
- 원인: Supabase가 2024~2025년 정책 변경으로 **custom SMTP 없이는 built-in email이 시간당 2통 수준 + 딜리버리 자주 실패**. `recover`는 계정 존재/발송 성공 무관하게 항상 200 반환(계정 유출 방지)이라 앱에선 에러 감지 불가
- 해결: **Resend 같은 custom SMTP 세팅이 사실상 필수**. Resend 무료 3000통/월, 발신 도메인 없으면 `onboarding@resend.dev`로 테스트 가능 — 단 **내 계정 메일로만** 가서 남에게 보내려면 도메인 인증 필요. Supabase Auth → Emails → SMTP Settings에 host `smtp.resend.com` · port 465 · user `resend` · password `<API key>`. 도메인이 없으면 Gmail SMTP(`smtp.gmail.com` · 465 · 앱 비밀번호, 하루 500통)로 대신
- 지금 상태(2026-12-07): #205에서 로그인 화면 "비밀번호를 잊었나요?" 링크를 다시 노출했지만 SMTP는 아직 안 붙음 → 성공 화면만 뜨고 메일은 안 감. Gmail SMTP로 붙이는 계획 확정 · 작업 대기. 그 전까지 비번 잊은 사용자는 Supabase 콘솔 admin으로 강제 변경

## 시드 / 데이터 관리

### `db:seed` 재실행 위험 — 특정 테이블 전부 delete/reinsert
- 상황: 하체 운동 추가하려고 `db:seed`를 재실행하려 했더니, 같은 스크립트가 `companies`도 delete 후 재삽입 구조라 편집해온 회사 데이터가 날아갈 뻔
- 원인: 초기 대량 시드 스크립트를 그대로 유지 중. exercises는 이후 `if empty` 조건 붙었지만 companies는 여전히 무조건 wipe
- 해결: 재실행 필요한 도메인은 **전용 스크립트로 분리 + upsert-if-missing**. exercises는 `db:seed:exercises`(`seed-exercises.ts`)로 분리, 이름 기준 신규만 insert. 새 도메인 시드도 같은 패턴

### `DEFAULT_*` 확장이 기존 유저에게 반영 안 됨 (질문 30→100 등)
- 상황: v1.2.0 배포 후 기존 prod 유저의 `/learn`에 시드 질문이 이전 그대로. 신규 가입만 최신 목록을 받음
- 원인: `profiles.upsertMe`가 **신규 프로필일 때만** seed 삽입. `defaults.ts`를 늘려도 이미 프로필이 있는 유저는 sync 트리거 없음
- 해결: `defaults.ts`에 `DEFAULTS_VERSION` 상수. `profiles.defaults_version` 컬럼(기본 0)과 비교해 낮으면 `findMe`에서 `seedUserDefaults(tx, userId)` 자동 실행 후 컬럼 bump. 유저별 다음 세션 한 번에 backfill됨. **`defaults.ts`에서 DEFAULT_* 배열에 항목 추가할 때마다 `DEFAULTS_VERSION`을 반드시 +1**할 것 (안 하면 기존 유저는 계속 못 받음)

## 스케줄러 (cronjob.org · 내부 cron)

### cronjob.org "Failed (output too large)"
- 상황: `POST /blog-posts/refresh` 훅이 "Failed" — Test run에 "output too large"
- 원인: cronjob.org 무료 티어가 응답 body 크기 임계값 초과 시 실행 실패로 표시. RSS refresh 응답이 몇 KB를 쉽게 넘김
- 해결: RSS refresh는 **서버 프로세스 안 `@nestjs/schedule` `@Cron`**으로 이관 (`@Cron('0 11,23 * * *')`). cronjob.org에는 콜드 스타트 방지용 `/health` 훅만. 결과는 Render Logs에서. [deployment.md](./deployment.md#4-스케줄러) 참고

### cronjob.org 훅이 알림 없이 disabled됨
- 상황: `/health` ping 되고 있다고 생각했는데 어느 순간 disabled → Render 슬립 반복
- 원인: cronjob.org는 연속 실패 누적되면 자동 disable. Render 콜드 스타트가 timeout(30s) 넘으면 fail 집계
- 해결: **History 탭**에서 원인 확인 후 재활성. timeout은 무료 플랜 최대가 30s라 못 올림 — 대신 5분 주기를 유지해 서버가 안 잠들게 하는 게 핵심(잠든 뒤 첫 핑 한 번만 실패, 그 요청으로 깨어남). **Notifications 탭**에 fail 알림 세팅 (Failures in a row 2~3)으로 꺼지기 전에 알기

## RSS 수집 (외부 사이트)

### 네이버 D2만 `status code 406`
- 상황: `/blog` 새로고침하면 8개 중 D2만 406
- 원인: `rss-parser` 기본이 `Accept: application/rss+xml`만 보내는데 D2 피드(`d2.atom`)는 순수 Atom
- 해결: Parser headers에 `Accept: application/atom+xml, application/rss+xml, application/xml;q=0.9, */*;q=0.8` 명시

### 우아한형제들만 prod에서 `Status code 403` — 손절
- 상황: Render 배포 후 `techblog.woowahan.com/feed/`만 403. 로컬 dev는 정상
- 원인: 우아한형제들은 WordPress + Cloudflare. Bot Fight Mode(JS challenge)로 추정. 로컬(국내 IP)은 통과하지만 Render 미국 데이터센터 IP는 봇 취급
- 시도한 것:
  1. **v1.1.1**: User-Agent Chrome UA 스푸핑 → 실패
  2. **v1.1.2**: Sec-Fetch-*, Sec-Ch-Ua 등 Chrome 헤더 셋 추가 → 우아한형제들 여전히 403 + 오히려 다른 소스까지 실패
- 최종(v1.1.3):
  - `rss-fetcher.ts`를 v1.1.1 상태로 롤백 (UA만 스푸핑)
  - `DEFAULT_BLOG_SOURCES`에서 우아한형제들 제거 (신규 유저 안전망)
  - **prod의 기존 row는 UI(`/settings/blog-sources`)에서 수동 삭제/비활성**
- 재활성 후보: Cloudflare Workers Free로 국내 프록시. 다른 소스 여러 개가 같은 이유로 막히면 검토


### 기록 표 FK를 `ON DELETE SET NULL`로 두니 지운 질문의 같은 날 기록이 따로 세짐
- 상황: 학습 통계용 `question_log_events`(표시할 때마다 1줄)를 만들고 날짜별 `count(distinct question_id)`로 셈. 같은 날 두 번 바꾼 질문을 지우니 그날 1 → 2
- 원인: questions FK를 SET NULL로 둬서 삭제 시 question_id가 NULL → distinct로 못 묶여 줄마다 따로 셈
- 해결: 기록 표는 questions FK를 두지 않고 question_id NOT NULL(0033). 사용자 FK·RLS는 유지. 날짜 집계용 기록 표엔 "지워져도 id는 남게"가 맞음

### 계정을 삭제해도 이력서·포트폴리오 파일이 Storage에 남음
- 상황: 설정 › 계정 삭제는 `auth.admin.deleteUser`만 불러서 DB 행은 `auth.users` CASCADE로 지워지는데, Supabase Storage `documents` 버킷의 `{userId}/{kind}/*.pdf`는 그대로 남음
- 원인: Storage 객체는 Postgres FK CASCADE 대상이 아님
- 해결: `deleteMe`에서 **먼저** `removeAllUserFiles`(`documents/storage-cleanup.ts` — 폴더를 직접 list해서 DB에 없는 파일까지)로 지우고, 실패하면 계정 삭제를 멈춤. 이미 지운 계정의 남은 파일은 prod에서 따로 확인 필요
