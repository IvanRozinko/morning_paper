ALTER TABLE "digests" ADD COLUMN "edition" date NOT NULL;--> statement-breakpoint
ALTER TABLE "digests" ADD CONSTRAINT "digests_edition_key" UNIQUE("edition");