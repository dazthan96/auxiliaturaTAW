import { IsNotEmpty, IsNumber, IsString, Min } from "class-validator";
import { Categoria } from "src/categoria/entities/categoria.entity";
import { OrderProducto } from "src/order_producto/entities/order_producto.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
@Entity()
export class Producto {
    @PrimaryGeneratedColumn()
    id_producto!:number;

    @ManyToOne(()=>Categoria, (categoria)=>categoria.productos)
    @JoinColumn({name:"id_categoria"})
    categoria!:Categoria

    @OneToMany(()=>OrderProducto, (items)=>items.producto)
    items!:OrderProducto[]

    @Column({length:50})
    @IsString()
    @IsNotEmpty()
    nombre!:string;

    @Column({length:100})
    @IsString()
    descripcion!:string;

    @Column({type:"decimal", precision:10, scale:2})
    @IsNumber()
    @Min(0)
    precio!:number;

    @Column({type:"integer"})
    @IsNumber()
    @Min(0)
    stock!:number;

    @CreateDateColumn({type:"timestamp", name:"creado_en"})
    creado_en!:Date;

    @UpdateDateColumn({type:"timestamp", name:"actualizado_en"})
    actualizado_en!:Date;

    @DeleteDateColumn({type:"timestamp", name:"eliminado_en"})
    eliminado_en!:Date;

    
}
