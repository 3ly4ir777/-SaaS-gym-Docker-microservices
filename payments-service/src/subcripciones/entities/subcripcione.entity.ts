import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('suscripciones')

export class Subcripcion {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    userId!: number;

    @Column()
    planId!: number;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    fechaInicio!: Date;

    @Column({ type: 'timestamp', nullable: true })
    fechaFin!: Date;

    @Column({ default: true })
    activa!: boolean;

}
