import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  const configService = app.get(ConfigService);
  console.log(
    configService.get('nest_server_port'),
    typeof configService.get('nest_server_port'),
  );
  await app.listen(configService.get('nest_server_port'));
}
bootstrap().then();
