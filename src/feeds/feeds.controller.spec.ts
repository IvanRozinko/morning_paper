import { Test, TestingModule } from '@nestjs/testing';
import { FeedsController } from './feeds.controller.js';
import { FeedsService } from './feeds.service.js';
import { ConfigService } from '@nestjs/config';
import { SourcesService } from '../sources/sources.service.js';
import { getDrizzleToken } from '@nestjs/drizzle';

describe('FeedsController', () => {
  let controller: FeedsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FeedsController],
      providers: [
        FeedsService,
        ConfigService, 
        { provide: SourcesService, useValue: {} }, 
        { provide: getDrizzleToken(), useValue: {} }
      ],
    }).compile();

    controller = module.get<FeedsController>(FeedsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
