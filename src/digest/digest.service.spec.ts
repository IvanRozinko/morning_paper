import { Test, TestingModule } from '@nestjs/testing';
import { DigestService } from './digest.service.js';
import { getDrizzleToken } from '@nestjs/drizzle';

describe('DigestService', () => {
  let service: DigestService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DigestService, { provide: getDrizzleToken(), useValue: {} }],
    }).compile();

    service = module.get<DigestService>(DigestService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
