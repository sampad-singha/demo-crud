import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    UsersModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'devuser',
      password: '12345678',
      database: 'demo_crud',
      autoLoadEntities: true,
      synchronize: true, // Dev only
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
