import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerModule } from '@nestjs/throttler';
import { resolve } from 'path';
import { SupabaseAuthGuard } from './supabase-auth.guard';
import { UserThrottlerGuard } from './user-throttler.guard';
import { HealthController } from './health/health.controller';
import { CompaniesModule } from './companies/companies.module';
import { CompanyEventsModule } from './company-events/company-events.module';
import { CompanyTypesModule } from './company-types/company-types.module';
import { TimeBlocksModule } from './time-blocks/time-blocks.module';
import { RoutineChallengesModule } from './routine-challenges/routine-challenges.module';
import { RoutineChecksModule } from './routine-checks/routine-checks.module';
import { DayNotesModule } from './day-notes/day-notes.module';
import { ExercisesModule } from './exercises/exercises.module';
import { MuscleGoalsModule } from './muscle-goals/muscle-goals.module';
import { WorkoutSessionsModule } from './workout-sessions/workout-sessions.module';
import { WorkoutSetsModule } from './workout-sets/workout-sets.module';
import { WorkoutSplitsModule } from './workout-splits/workout-splits.module';
import { ExportModule } from './export/export.module';
import { BlogSourcesModule } from './blog-sources/blog-sources.module';
import { BlogPostsModule } from './blog-posts/blog-posts.module';
import { ProfilesModule } from './profiles/profiles.module';
import { QuestionCategoriesModule } from './question-categories/question-categories.module';
import { QuestionsModule } from './questions/questions.module';
import { DocumentsModule } from './documents/documents.module';
import { AdminModule } from './admin/admin.module';
import { AnnouncementsModule } from './announcements/announcements.module';
import { FeedbackModule } from './feedback/feedback.module';
import { SchedulerModule } from './scheduler/scheduler.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [resolve(process.cwd(), '../../.env')],
    }),
    ScheduleModule.forRoot(),
    // Default: 60 req/min per signed-in user (IP only when there's no user —
    // see UserThrottlerGuard). Individual endpoints (e.g.
    // profiles/check-nickname) can tighten via @Throttle().
    ThrottlerModule.forRoot([{ name: 'default', ttl: 60_000, limit: 60 }]),
    CompaniesModule,
    CompanyEventsModule,
    CompanyTypesModule,
    TimeBlocksModule,
    RoutineChallengesModule,
    RoutineChecksModule,
    DayNotesModule,
    ExercisesModule,
    MuscleGoalsModule,
    WorkoutSessionsModule,
    WorkoutSetsModule,
    WorkoutSplitsModule,
    ExportModule,
    BlogSourcesModule,
    BlogPostsModule,
    ProfilesModule,
    QuestionCategoriesModule,
    QuestionsModule,
    DocumentsModule,
    AdminModule,
    AnnouncementsModule,
    FeedbackModule,
    SchedulerModule,
  ],
  controllers: [HealthController],
  providers: [
    // 순서 중요: 인증 가드가 먼저 req.user를 채워야 한도를 사용자별로 셈.
    { provide: APP_GUARD, useClass: SupabaseAuthGuard },
    { provide: APP_GUARD, useClass: UserThrottlerGuard },
  ],
})
export class AppModule {}
