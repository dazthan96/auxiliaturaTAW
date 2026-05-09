import { IsNotEmpty, IsString } from "class-validator";
import { Producto } from "src/producto/entities/producto.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Categoria {
    @PrimaryGeneratedColumn()
    id_categoria!:number;

    @Column({length:25})
    @IsString()
    @IsNotEmpty()
    nombre!:string;

    @Column()
    @IsString()
    @IsNotEmpty()
    descripcion!:string;

    @CreateDateColumn({type:"timestamp", name:"creado_en"})
    creado_en!:Date

    @UpdateDateColumn({type:"timestamp", name:"actualizado_en"})
    actualizado_en!:Date;

    @DeleteDateColumn({type:"timestamp", name:"eliminado_en"})
    eliminado_en!:Date

    @OneToMany(()=>Producto, (producto)=>producto.categoria)
    productos!:Producto[];
}
