import { date, integer, pgTable, primaryKey, text, timestamp } from 'drizzle-orm/pg-core';

export const sources = pgTable('sources', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(), 
  name: text().notNull(),
  url: text().notNull().unique(),
  deletedAt: timestamp('deleted_at', { withTimezone: true })
});

export const articles = pgTable('articles', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: text().notNull(),
  link: text().notNull().unique(),
  publishedAt: timestamp('published_at', { withTimezone: true }),
  sourceId: integer('source_id').notNull().references(() => sources.id),
});

export const digests = pgTable('digests', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  edition: date().notNull().unique(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export const digest_articles = pgTable('digest_articles', {
  digestId: integer('digest_id').notNull().references(() => digests.id, { onDelete: 'cascade' }),
  articleId: integer('article_id').notNull().references(() => articles.id)
}, (t) => [primaryKey({ columns: [t.digestId, t.articleId] })]);



export type Article = typeof articles.$inferSelect;
export type Source = typeof sources.$inferSelect; 
export type Digests = typeof digests.$inferInsert;
export type DigestArticles = typeof digest_articles.$inferInsert;