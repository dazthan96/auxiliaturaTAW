import { IsNotEmpty, IsNumber, IsString, Min } from "class-validator";
import { Cliente } from "src/cliente/entities/cliente.entity";
import { OrderProducto } from "src/order_producto/entities/order_producto.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Orden {
    @PrimaryGeneratedColumn()
    id_orden!:number;

    @ManyToOne(()=>Cliente, (cliente)=>cliente.ordenes)
    @JoinColumn({name:"id_cliente"})
    cliente!:Cliente

    @OneToMany(()=>OrderProducto, (items)=>items.orden)
    items!:OrderProducto[]

    @Column({length:25})
    @IsString()
    @IsNotEmpty()
    estado!:string;

    @Column({type:"decimal", precision:10, scale:2})
    @IsNumber()
    @Min(0)
    total!:number;

    @CreateDateColumn({type:"timestamp", name:"creado_en"})
    creado_en!:Date;

    @UpdateDateColumn({type:"timestamp", name:"actualizado_en"})
    actualizado_en!:Date;

    @DeleteDateColumn({type:"timestamp", name:"eliminado_en"})
    eliminado_en!:Date;
}
