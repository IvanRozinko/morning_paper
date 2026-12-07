import { integer, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const sources = pgTable('sources', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(), 
  name: text().notNull(),
  url: text().notNull().unique(),
  deletedAt: timestamp('deleted_at', { withTimezone: true })
});
export type Source = typeof sources.$inferSelect; 

export const articles = pgTable('articles', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: text().notNull(),
  link: text().notNull().unique(),
  publishedAt: timestamp('published_at', { withTimezone: true }),
  sourceId: integer('source_id').notNull().references(() => sources.id),
});

export type Article = typeof articles.$inferSelect;