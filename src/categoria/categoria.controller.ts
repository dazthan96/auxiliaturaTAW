import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CategoriaService } from './categoria.service';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
@ApiTags("Categorias")
@Controller('categoria')
export class CategoriaController {
  constructor(private readonly categoriaService: CategoriaService) {}

  @Post()
  @ApiOperation({summary:"Para crear un nuevo Categoria"})
  @ApiResponse({status:201, description:"La categoria ha sido creado existosamente"})
  @ApiResponse({status:400, description:"Datos de entrada invalidos"})
  create(@Body() createCategoriaDto: CreateCategoriaDto) {
    return this.categoriaService.create(createCategoriaDto);
  }

  @Get()
  @ApiOperation({summary:"Obtener la lista de categorias"})
  @ApiResponse({status:200, description:"Lista de categorias obtenidas"})
  findAll() {
    return this.categoriaService.findAll();
  }

  @Get(':id')
  @ApiOperation({summary:"Obtener una categoria por ID (incluyen informacion complete de su producto)"})
  @ApiParam({name:"id_categoria", description:"Id numerico de la categoria, autoincrementable"})
  @ApiResponse({status:200, description:"Categoria encontrada"})
  @ApiResponse({status:404, description:"Categoria no encontrada"})
  findOne(@Param('id') id: string) {
    return this.categoriaService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({summary:"Actualizar los datos de una categoria"})
  @ApiResponse({status:200, description:"Categoria actualizada correctamente"})
  @ApiResponse({status:404, description:"No se encontro la categoria para actualizar"})
  update(@Param('id') id: string, @Body() updateCategoriaDto: UpdateCategoriaDto) {
    return this.categoriaService.update(+id, updateCategoriaDto);
  }

  @Delete(':id')
  @ApiOperation({summary:"Eliminar una categoria  (soft delete)"})
  @ApiResponse({status:200, description:"Categoria eliminada con exito"})
  @ApiResponse({status:404, description:"El Id proporcionado no existe"})
  remove(@Param('id') id: string) {
    return this.categoriaService.remove(+id);
  }
}
