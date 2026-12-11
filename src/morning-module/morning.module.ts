import { Module } from '@nestjs/common';
import { MorningJob } from './morning-job.scheduler.js';
import { DigestModule } from '../digest/digest.module.js';
import { FeedsModule } from '../feeds/feeds.module.js';

@Module({
    providers: [MorningJob],
    imports: [DigestModule, FeedsModule]
})
export class MorningModule {}
