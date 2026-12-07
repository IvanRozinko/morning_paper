import { Article, articles, sources as sourcesTable } from './../db/schema.js';
import { Injectable, Logger } from '@nestjs/common';
import Parser from 'rss-parser';
import { ArticleQuery } from './entities/article.entity.js';
import { ConfigService } from '@nestjs/config';
import { SourcesService } from '../sources/sources.service.js';
import { InjectDrizzle } from '@nestjs/drizzle';
import { PgliteDatabase } from 'drizzle-orm/pglite';
import { eq, desc } from 'drizzle-orm';



@Injectable()
export class FeedsService {
    constructor(
        private readonly sources: SourcesService, 
        private readonly configService: ConfigService,
        @InjectDrizzle() private readonly db: PgliteDatabase
    ){}

    async collect() {
        const sources = await this.sources.getSources()
        const parser = new Parser({ timeout: this.configService.getOrThrow<number>('RSS_TIMEOUT_MS')})
        let collectedArticles: Array<Omit<Article, 'id'>> = []
        let failedSources = []

        for (let source of sources) {
            try {
                const feed = await parser.parseURL(source.url);
                const sourceItems = feed.items;

                sourceItems.forEach(i => {
                    if (i.title && i.link && i.isoDate && source.id) {
                        collectedArticles.push({
                            title: i.title,
                            link: i.link,
                            publishedAt: new Date(i.isoDate),
                            sourceId: source.id
                        })
                    }
                })
                          
            } catch(e) {
                failedSources.push(source.name);
                if (e instanceof Error) {
                    Logger.warn(`Failed parse for source: ${source.name} - ${e.message}`);
                }
            }
        }

        let inserted = []

        if (collectedArticles.length > 0) {
            inserted = (await this.db
                .insert(articles)
                .values(collectedArticles)
                .onConflictDoNothing({ target: articles.link })
                .returning()
            )
    
        } 

        return { inserted: inserted.length, failedSources }
    }

    async getArticles(query: ArticleQuery) {    
        const result = (await this.db
            .select({
                id: articles.id,
                title: articles.title,
                link: articles.link,
                publishedAt: articles.publishedAt,
                sourceTitle: sourcesTable.name
            })
            .from(articles)
            .innerJoin(sourcesTable, eq(sourcesTable.id, articles.sourceId))
            .where(query.source ? eq(articles.sourceId, query.source) : undefined)
            .orderBy(desc(articles.publishedAt))
            .limit(query.limit ?? 20)
        )
        
                
        return result
    } 
}
