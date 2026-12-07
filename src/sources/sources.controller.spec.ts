import { Test, TestingModule } from '@nestjs/testing';
import { SourcesController } from './sources.controller.js';
import { SourcesService } from './sources.service.js';
import { getDrizzleToken } from '@nestjs/drizzle';

describe('SourcesController', () => {
  let controller: SourcesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SourcesController],
      providers: [SourcesService, { provide: getDrizzleToken(), useValue: {} }]
    }).compile();

    controller = module.get<SourcesController>(SourcesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
