import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { FeedsModule } from './feeds/feeds.module.js';
import { SourcesModule } from './sources/sources.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { validate } from './config/env.validation.js';
import { drizzle } from 'drizzle-orm/pglite';
import { DrizzleModule } from '@nestjs/drizzle';
import { ScheduleModule } from '@nestjs/schedule';
import { MorningModule } from './morning-module/morning.module.js';
import { DigestModule } from './digest/digest.module.js';




@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [
    FeedsModule, 
    SourcesModule, 
    ConfigModule.forRoot({ isGlobal: true, validate }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        drizzle,
        connection: { dataDir: config.getOrThrow<string>('DATABASE_URL') },
      })
    }),
    ScheduleModule.forRoot(),
    MorningModule,
    DigestModule,
  ],
})
export class AppModule {}
