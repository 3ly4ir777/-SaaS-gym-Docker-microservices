import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubcripcionesService } from './subcripciones.service';
import { SubcripcionesController } from './subcripciones.controller';
import { Subcripcion } from './entities/subcripcione.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Subcripcion])],
  controllers: [SubcripcionesController],
  providers: [SubcripcionesService],
})
export class SubcripcionesModule {}
