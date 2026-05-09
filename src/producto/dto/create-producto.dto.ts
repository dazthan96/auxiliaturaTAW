import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsNumber, IsPositive, IsString, MaxLength, maxLength, Min } from "class-validator";

export class CreateProductoDto {
    @ApiProperty({example:"teclado mecanico"})
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    nombre!:string;

    @ApiProperty({example:"Teclado RGB switch blue"})
    @IsString()
    @MaxLength(100)
    descripcion!:string;

    @ApiProperty({example:150.50})
    @IsNumber()
    @Min(0)
    precio!:number;

    @ApiProperty({example:10})
    @IsInt()
    @Min(0)
    stock!:number;

    @ApiProperty({example:1, description:"ID de la categoria asignada"})
    @IsInt()
    @IsPositive()
    @IsNotEmpty()
    id_categoria!:number;
}
