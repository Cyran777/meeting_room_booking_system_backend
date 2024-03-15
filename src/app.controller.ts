import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { RequireLogin, RequirePermission, UserInfo } from './custom.decorator';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('aaa')
  @RequireLogin()
  @RequirePermission('ccc')
  aaa(@Query('aa') aa: string, @UserInfo('username') username: string) {
    return 'aaa' + aa + 'name:' + username;
  }

  @Get('bbb')
  bbb(@Query('bb') bb: string) {
    console.log(2, bb);
    return 'bbb';
  }
}
