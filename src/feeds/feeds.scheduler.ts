import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { FeedsService } from './feeds.service.js';

@Injectable()
export class FeedsScheduler {
    constructor(private readonly feeds: FeedsService) {}

    @Cron(CronExpression.EVERY_HOUR, { waitForCompletion: true })
    async collectHourly() {
        const result = await this.feeds.collect()
        Logger.log(`Cron finished, result: Inserted ${result.inserted}, failed sources: ${result.failedSources.join('|')}`)
    }
}
