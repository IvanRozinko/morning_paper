import { Test, TestingModule } from '@nestjs/testing';
import { SourcesService } from './sources.service.js';
import { getDrizzleToken } from '@nestjs/drizzle';

describe('SourcesService', () => {
  let service: SourcesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SourcesService, { provide: getDrizzleToken(), useValue: {} }],
    }).compile();

    service = module.get<SourcesService>(SourcesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
