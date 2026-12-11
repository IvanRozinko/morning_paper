import { Injectable, Logger } from "@nestjs/common";
import { Cron, } from "@nestjs/schedule";
import { FeedsService } from "../feeds/feeds.service.js";
import { DigestService } from "../digest/digest.service.js";

@Injectable()
export class MorningJob {
    constructor(
        private readonly feeds: FeedsService,
        private readonly digests: DigestService
    ) {}

    // Every day at 7am
    @Cron('0 7 * * *', { waitForCompletion: true, timeZone: 'Europe/Kyiv' })
    async run() {
        const result = await this.feeds.collect()
        const digest = await this.digests.build()
        Logger.log(`Morning job finished. Inserted ${result.inserted}, failed sources: ${result.failedSources.join('|')}, created digest: ${digest ? digest.id : undefined}`)
    }
}