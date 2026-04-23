import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TrainingModule } from './training/training.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forRoot({
      type: "mysql",
      host: 'db-gym',
      port:3306,
      username: 'root',
      password: 'root_password',
      database: 'gym_auth_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}' ],
      synchronize: true
  }), 
    TrainingModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
