CREATE INDEX "companies_owner_idx" ON "companies" USING btree ("owner_id");--> statement-breakpoint
CREATE INDEX "routine_checks_owner_date_idx" ON "routine_checks" USING btree ("owner_id","date");--> statement-breakpoint
CREATE INDEX "time_blocks_owner_idx" ON "time_blocks" USING btree ("owner_id");--> statement-breakpoint
CREATE INDEX "workout_sessions_owner_date_idx" ON "workout_sessions" USING btree ("owner_id","date");