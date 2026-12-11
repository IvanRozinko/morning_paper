CREATE TABLE "digest_articles" (
	"digest_id" integer,
	"article_id" integer,
	CONSTRAINT "digest_articles_pkey" PRIMARY KEY("digest_id","article_id")
);
--> statement-breakpoint
CREATE TABLE "digests" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "digests_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "digest_articles" ADD CONSTRAINT "digest_articles_digest_id_digests_id_fkey" FOREIGN KEY ("digest_id") REFERENCES "digests"("id");--> statement-breakpoint
ALTER TABLE "digest_articles" ADD CONSTRAINT "digest_articles_article_id_articles_id_fkey" FOREIGN KEY ("article_id") REFERENCES "articles"("id");