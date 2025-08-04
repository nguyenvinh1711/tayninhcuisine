CREATE UNIQUE INDEX "email_idx" ON "customers" USING btree ("email");--> statement-breakpoint
CREATE UNIQUE INDEX "phone_idx" ON "customers" USING btree ("phone");