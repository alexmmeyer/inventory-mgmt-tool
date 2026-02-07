CREATE TABLE IF NOT EXISTS "seats" (
	"id" serial PRIMARY KEY NOT NULL,
	"event_id" varchar(50) NOT NULL,
	"ticket_type" varchar(50) NOT NULL,
	"section" varchar(10) NOT NULL,
	"row" varchar(10) NOT NULL,
	"seat" integer NOT NULL,
	"direct_hold_name" varchar(50),
	"kill_name" varchar(50),
	"not_for_sale" boolean DEFAULT false NOT NULL,
	"seats_io_status" varchar(50) DEFAULT 'free' NOT NULL,
	"is_resale" boolean DEFAULT false NOT NULL,
	"is_reservation" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "indirect_holds" (
	"id" serial PRIMARY KEY NOT NULL,
	"seat_id" integer NOT NULL,
	"hold_name" varchar(50) NOT NULL,
	"source_event" varchar(50) NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "indirect_kills" (
	"id" serial PRIMARY KEY NOT NULL,
	"seat_id" integer NOT NULL,
	"kill_name" varchar(50) NOT NULL,
	"source_event" varchar(50) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "unique_seat_idx" ON "seats" ("event_id","ticket_type","section","row","seat");--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "indirect_holds" ADD CONSTRAINT "indirect_holds_seat_id_seats_id_fk" FOREIGN KEY ("seat_id") REFERENCES "seats"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "indirect_kills" ADD CONSTRAINT "indirect_kills_seat_id_seats_id_fk" FOREIGN KEY ("seat_id") REFERENCES "seats"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
