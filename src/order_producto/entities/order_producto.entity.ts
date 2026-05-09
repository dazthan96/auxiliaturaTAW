import { IsNotEmpty, IsNumber, Min } from "class-validator";
import { Orden } from "src/orden/entities/orden.entity";
import { Producto } from "src/producto/entities/producto.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class OrderProducto {
    @PrimaryGeneratedColumn()
    id_orden_producto!:number;

    @ManyToOne(()=>Producto,(producto)=>producto.items)
    @JoinColumn({name:"id_producto"})
    producto!:Producto;

    @ManyToOne(()=>Orden, (orden)=>orden.items)
    @JoinColumn({name:"id_orden"})
    orden!:Orden;

    @Column({type:"integer"})
    @IsNumber()
    @IsNotEmpty()
    @Min(0)
    cantidad!:number;

    @Column({type:"decimal", precision:10, scale:2})
    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    precio_unitario!:number;

    @CreateDateColumn({type:"timestamp", name:"creado_en"})
    creado_en!:Date;

    @UpdateDateColumn({type:"timestamp", name:"actualizado_en"})
    actualizado_en!:Date;

    @DeleteDateColumn({type:"timestamp", name:"eliminado_en"})
    eliminado_en!:Date;
}
