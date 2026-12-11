import { Controller, Delete, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { DigestService } from './digest.service.js';
import { DeleteDigestDto } from './dto/delete-digest.dto.js';

@Controller('digest')
export class DigestController {
    constructor(private readonly digestService: DigestService) {}

    @Post('build')
    build() {
        return this.digestService.build()
    }

    @Get('today')
    getTodayDigest(){
        return this.digestService.getTodayDigest()
    }

    @Delete(':id')
    async deleteDigest(@Param() params: DeleteDigestDto ) {
        const [deleted] = await this.digestService.delete(params.id)
        if (!deleted) {
            throw new NotFoundException('Digest with id not found')
        }

        return deleted
    }
}
