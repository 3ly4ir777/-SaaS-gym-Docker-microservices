import { Entity, Column, PrimaryGeneratedColumn,  } from 'typeorm';

@Entity('trainings')

export class Training {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    nombre!: string;

    @Column()
    MusculoObjetivo!: string;

    @Column()
    VideoUrl!: string;

    @Column()
    Series!: number;

    @Column()
    Repeticiones!: number;

}