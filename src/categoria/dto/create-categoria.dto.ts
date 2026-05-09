import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class CreateCategoriaDto {
    @ApiProperty({example:"Hogar", description:"Nombre unico de la categoria"})
    @IsString({message:"El nombre debe ser de texto"})
    @IsNotEmpty({message:"El nombre no puede estar vacio"})
    @MaxLength(25,{message:"El nombre no puede superar los 25 caracteres"})
    @MinLength(3, {message:"El nombre es demasiado corto"})
    nombre!:string;

    @ApiProperty({example:"Articulos para el hogar y decoracion"})
    @IsString()
    @IsNotEmpty()
    descripcion!:string;
}
