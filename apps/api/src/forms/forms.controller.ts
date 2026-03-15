import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateFormDto, SubmitFormDto, UpdateFormDto } from './dto';
import { FormsService } from './forms.service';

@ApiTags('forms')
@Controller('forms')
export class FormsController {
  constructor(private readonly formsService: FormsService) {}

  @Get()
  list() {
    return this.formsService.list();
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.formsService.getById(id);
  }

  @Post()
  create(@Body() payload: CreateFormDto) {
    return this.formsService.create(payload);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() payload: UpdateFormDto) {
    return this.formsService.update(id, payload);
  }

  @Post('submit')
  submit(@Body() payload: SubmitFormDto) {
    return this.formsService.submit(payload);
  }

  @Get(':id/responses')
  responses(@Param('id') id: string) {
    return this.formsService.getResponses(id);
  }
}
