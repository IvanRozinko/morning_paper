import { ConflictException, Injectable } from '@nestjs/common';
import { CreateSourceDto } from './dto/create-source.dto.js';
import { PgliteDatabase } from 'drizzle-orm/pglite';
import { InjectDrizzle } from '@nestjs/drizzle';
import { sources } from '../db/schema.js';
import { and, eq, isNotNull, isNull } from 'drizzle-orm';

@Injectable()
export class SourcesService {
    constructor(@InjectDrizzle() private readonly db: PgliteDatabase) {}

    getSources() {
        return this.db.select().from(sources).where(isNull(sources.deletedAt))
    }

    async addSource(source: CreateSourceDto) {
        const result = await this.db.insert(sources).values(source).onConflictDoUpdate({
            target: sources.url,
            set: { deletedAt: null, name: source.name },
            setWhere: isNotNull(sources.deletedAt),
        }).returning()

        if (!result.length) {
            throw new ConflictException('Source already exists')
        }
        
        return result[0]
    }

    deleteSource(id: number) {
        return this.db.update(sources)
            .set({ deletedAt: new Date() })
            .where(and(eq(sources.id, id), isNull(sources.deletedAt)))
            .returning()
    }
}
