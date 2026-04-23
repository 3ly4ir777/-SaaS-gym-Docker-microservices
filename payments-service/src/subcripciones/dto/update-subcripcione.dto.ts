import { PartialType } from '@nestjs/mapped-types';
import { CreateSubcripcioneDto } from './create-subcripcione.dto';

export class UpdateSubcripcioneDto extends PartialType(CreateSubcripcioneDto) {}
