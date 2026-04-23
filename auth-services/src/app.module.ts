import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "mysql",
      host: 'db-gym',
      port:3306,
      username: 'root',
      password: 'root_password',
      database: 'gym_auth_db',
      entities: [__dirname + '/**/*.enitity{.ts,.js}' ],
      synchronize: true
    })
  ]
})

export class AppModule{}