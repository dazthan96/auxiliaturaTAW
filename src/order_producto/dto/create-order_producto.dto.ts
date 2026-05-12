import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsNumber, IsPositive, MIN, Min } from "class-validator";

export class CreateOrderProductoDto {
    @ApiProperty({description:"ID del producto a incluir"})
    @IsInt()
    @IsPositive()
    @IsNotEmpty()
    id_producto!:number;

    @ApiProperty({description:"ID que pertenece a la orden de compra"})
    @IsInt()
    @IsPositive()
    @IsNotEmpty()
    id_orden!:number;

    @ApiProperty({description:"Cantidad de unidades", example:3})
    @IsInt()
    @Min(1)
    @IsNotEmpty()
    cantidad!:number;

    @ApiProperty({description:"Precio unitario pactado", example:25.5})
    @IsNumber()
    @IsNotEmpty()
    @Min(0)
    precio_unitario!:number;
}
