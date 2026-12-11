import { Test, TestingModule } from '@nestjs/testing';
import { DigestController } from './digest.controller.js';
import { DigestService } from './digest.service.js';

describe('DigestController', () => {
  let controller: DigestController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DigestController],
      providers: [{ provide: DigestService, useValue: {} }],
    }).compile();

    controller = module.get<DigestController>(DigestController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
