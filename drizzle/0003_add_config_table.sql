CREATE TABLE IF NOT EXISTS "config" (
	"id" serial PRIMARY KEY NOT NULL,
	"key" varchar(100) NOT NULL,
	"value" varchar(500)
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "unique_key_idx" ON "config" ("key");


