import { Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@Controller({ version: '1', path: '/' })
@ApiTags('test')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/')
  getWelcome(): string {
    return this.appService.getWelcome();
  }

  @Post('/')
  postWelcome(): string {
    return this.appService.getWelcome();
  }
}
