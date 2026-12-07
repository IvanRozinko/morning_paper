import { Test, TestingModule } from '@nestjs/testing';
import { FeedsService } from './feeds.service.js';
import { ConfigService } from '@nestjs/config';
import { SourcesService } from '../sources/sources.service.js';
import { getDrizzleToken } from '@nestjs/drizzle';

describe('FeedsService', () => {
  let service: FeedsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FeedsService, 
        ConfigService, 
        { provide: SourcesService, useValue: {} }, 
        { provide: getDrizzleToken(), useValue: {} }
        
      ],
    }).compile();

    service = module.get<FeedsService>(FeedsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
