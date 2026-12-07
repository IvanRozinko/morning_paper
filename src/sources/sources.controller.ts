import { Controller, Get, Post, Body, Delete, Param, NotFoundException } from '@nestjs/common';
import { SourcesService } from './sources.service.js';
import { CreateSourceDto } from './dto/create-source.dto.js';
import { DeleteSourceDto } from './dto/delete-source.dto.js';

@Controller('sources')
export class SourcesController {
    constructor(private readonly sourcesService: SourcesService) {}

    @Get()
    getSources() {
        return this.sourcesService.getSources();
    }

    @Post()
    addSource(@Body() source: CreateSourceDto) {
        return this.sourcesService.addSource(source);
    }

    @Delete(':id')
    async deleteSource(@Param() params: DeleteSourceDto) {
        const result = await this.sourcesService.deleteSource(params.id);
        if (!result.length) {
            throw new NotFoundException(`No sourse with id ${params.id}`)
        } else {
            return result[0]
        }
    }
}
