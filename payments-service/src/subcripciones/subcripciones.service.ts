import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { CreateSubcripcioneDto } from './dto/create-subcripcione.dto';
import { UpdateSubcripcioneDto } from './dto/update-subcripcione.dto';

@Injectable()
export class SubcripcionesService {
  create(createSubcripcioneDto: CreateSubcripcioneDto) {
    return 'This action adds a new subcripcione';
  }

  findAll() {
    return `This action returns all subcripciones`;
  }

  findOne(id: number) {
    return `This action returns a #${id} subcripcione`;
  }

  update(id: number, updateSubcripcioneDto: UpdateSubcripcioneDto) {
    return `This action updates a #${id} subcripcione`;
  }

  remove(id: number) {
    return `This action removes a #${id} subcripcione`;
  }
}
