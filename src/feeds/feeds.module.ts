import { Module } from '@nestjs/common';
import { FeedsController } from './feeds.controller.js';
import { FeedsService } from './feeds.service.js';
import { SourcesModule } from '../sources/sources.module.js';
import { FeedsScheduler } from './feeds.scheduler.js';

@Module({
  controllers: [FeedsController],
  providers: [FeedsService, FeedsScheduler],
  imports: [SourcesModule],
  exports: [FeedsService]
})
export class FeedsModule {}
