import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SubcripcionesModule } from './subcripciones/subcripciones.module';

@Module({
  imports: [TypeOrmModule.forRoot({
      type: "mysql",
      host: 'db-gym',
      port:3306,
      username: 'root',
      password: 'root_password',
      database: 'gym_auth_db',
      entities: [__dirname + '/**/*.enitity{.ts,.js}' ],
      synchronize: true
  }),
    SubcripcionesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
