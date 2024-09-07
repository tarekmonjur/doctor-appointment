import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiExcludeController } from '@nestjs/swagger';

@Controller({ version: '1', path: '/' })
@ApiExcludeController()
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
