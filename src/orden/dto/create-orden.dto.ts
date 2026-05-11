import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsArray, IsInt, IsNotEmpty, IsNumber, IsPositive, IsString, MaxLength, Min, ValidateNested } from "class-validator";
import { CreateOrderProductoDto } from "src/order_producto/dto/create-order_producto.dto";

export class CreateOrdenDto {
    @ApiProperty({example:"pendiente"})
    @IsString()
    @IsNotEmpty()
    @MaxLength(25)
    estado!:string;

    @ApiProperty({example:150.50})
    @IsNumber()
    @Min(0)
    total!:number;

    @ApiProperty({example:1, description:"ID del cliente"})
    @IsInt()
    @IsPositive()
    @IsNotEmpty()
    id_cliente!:number;
    
    @ApiProperty({type:[CreateOrderProductoDto]})
    @IsArray()
    @ValidateNested({each:true})
    @Type(()=>CreateOrderProductoDto)
    items!:CreateOrderProductoDto[]
}
