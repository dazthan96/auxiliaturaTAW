import { IsEmail, IsNotEmpty, IsString } from "class-validator";
import { Orden } from "src/orden/entities/orden.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Cliente {
    @PrimaryGeneratedColumn()
    id_cliente!:number;

    @Column({length:25})
    @IsString()
    @IsNotEmpty()
    nombres!:string;

    @Column({length:25})
    @IsString()
    @IsNotEmpty()
    paterno!:string;

    @Column({length:25})
    @IsString()
    materno!:string;

    @Column({length:25})
    @IsEmail()
    @IsNotEmpty()
    email!:string;

    @CreateDateColumn({type:"timestamp", name:"creado_en"})
    creado_en!:Date;

    @UpdateDateColumn({type:"timestamp", name:"actualizado_en"})
    actualizado_en!:Date;

    @DeleteDateColumn({type: "timestamp", name:"eliminado_en"})
    eliminado_en!:Date;

    @OneToMany(()=>Orden, (orden)=>orden.cliente)
    ordenes!:Orden[];
}
