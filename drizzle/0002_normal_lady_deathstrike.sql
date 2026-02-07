CREATE TABLE IF NOT EXISTS "state_categories" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(100) NOT NULL,
	"display_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "state_category_memberships" (
	"id" serial PRIMARY KEY NOT NULL,
	"category_id" integer NOT NULL,
	"state_name" varchar(50) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "unique_membership_idx" ON "state_category_memberships" ("category_id","state_name");--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "state_category_memberships" ADD CONSTRAINT "state_category_memberships_category_id_state_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "state_categories"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
