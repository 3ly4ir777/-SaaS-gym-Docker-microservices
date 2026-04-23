import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SubcripcionesService } from './subcripciones.service';
import { CreateSubcripcioneDto } from './dto/create-subcripcione.dto';
import { UpdateSubcripcioneDto } from './dto/update-subcripcione.dto';

@Controller('subcripciones')
export class SubcripcionesController {
  constructor(private readonly subcripcionesService: SubcripcionesService) {}

  @Post()
  create(@Body() createSubcripcioneDto: CreateSubcripcioneDto) {
    return this.subcripcionesService.create(createSubcripcioneDto);
  }

  @Get()
  findAll() {
    return this.subcripcionesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.subcripcionesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSubcripcioneDto: UpdateSubcripcioneDto) {
    return this.subcripcionesService.update(+id, updateSubcripcioneDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.subcripcionesService.remove(+id);
  }
}
