import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { PgliteDatabase } from 'drizzle-orm/pglite';
import { articles, digest_articles, digests, sources } from '../db/schema.js';
import { eq, gte, desc } from 'drizzle-orm';
import { getToday } from '../common/utils/date.js';

@Injectable()
export class DigestService {
    constructor(@InjectDrizzle() private readonly db: PgliteDatabase){}
    
    async build() {
        // today date in format YYYY-MM-DD
        const edition = getToday()
        const [existing] = await this.db.select().from(digests).where(eq(digests.edition, edition));

        if (existing) {
            return existing; 
        }

        // build new digest
        const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const digestArticles = await this.db.select().from(articles).where(gte(articles.publishedAt, since))

        return await this.db.transaction(async (tx) => {
           const [ newDigest ] = await tx.insert(digests).values({ edition }).returning()

           if (digestArticles.length > 0) {
               await tx.insert(digest_articles)
               .values(digestArticles
                    .map(article => ({ digestId: newDigest.id, articleId: article.id })
                ))
            }

            return newDigest
        })
    }

    async getTodayDigest() {
        const today = getToday();
            
        const [ existing ] = await this.db.select({
                id: digests.id,
                edition: digests.edition,
                createdAt: digests.createdAt,
            }).from(digests)
            .where(eq(digests.edition, today))
        
        if (!existing) {
            throw new NotFoundException('Digest does not exists, build it first')
        }

        //TODO: is it possible to grab digest data in one call to db?
        const digestArticles = await this.db.select({
            title: articles.title,
            link: articles.link,
            publishedAt: articles.publishedAt,
            sourceTitle: sources.name
        }).from(digest_articles)
        .innerJoin(articles, eq(digest_articles.articleId, articles.id))
        .innerJoin(sources, eq(sources.id, articles.sourceId))
        .where(eq(digest_articles.digestId, existing.id))
        .orderBy(desc(articles.publishedAt))

        return { ...existing, articles: digestArticles }
    }

    async delete(id: number) {
        return this.db.delete(digests).where(eq(digests.id, id)).returning()
    }
}
