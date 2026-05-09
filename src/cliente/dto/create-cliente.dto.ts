import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxDate, MaxLength } from "class-validator";

export class CreateClienteDto {
    @ApiProperty({example:"Juan"})
    @IsString()
    @IsNotEmpty()
    @MaxLength(25)
    nombres!:string;

    @ApiProperty({example:"Perez"})
    @IsString()
    @IsNotEmpty()
    @MaxLength(25)
    paterno!:string;

    @ApiProperty({example:"Garcia", required:false})
    @IsString()
    @IsOptional()
    @MaxLength(25)
    materno?:string;

    @ApiProperty({example:"juan.perez@correo.com"})
    @IsEmail({},{message:"El formato de correo es invalido"})
    @IsNotEmpty()
    @MaxLength(50)
    email!:string
}
