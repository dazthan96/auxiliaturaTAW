import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
@ApiTags("Productos")
@Controller('producto')
export class ProductoController {
  constructor(private readonly productoService: ProductoService) {}

  @Post()
  @ApiOperation({summary:"Para crear un nuevo producto"})
  @ApiResponse({status:201, description:"El producto ha sido creado existosamente"})
  @ApiResponse({status:400, description:"Datos de entrada invalidos"})
  create(@Body() createProductoDto: CreateProductoDto) {
    return this.productoService.create(createProductoDto);
  }

  @Get()
  @ApiOperation({summary:"Obtener la lista de productos (incluyen la categoria a la que pertencen"})
  @ApiResponse({status:200, description:"Lista de productos obtenidos"})
  findAll() {
    return this.productoService.findAll();
  }

  @Get(':id')
  @ApiOperation({summary:"Obtener un producto por ID (incluyen informacion complete de su categoria)"})
  @ApiParam({name:"id_producto", description:"Id numerico del producto, autoincrementable"})
  @ApiResponse({status:200, description:"Producto encontrado"})
  @ApiResponse({status:404, description:"Producto no encontrado"})
  findOne(@Param('id') id: string) {
    return this.productoService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({summary:"Actualizar los datos de un producto"})
  @ApiResponse({status:200, description:"Producto actualizado correctamente"})
  @ApiResponse({status:404, description:"No se encontro el producto para actualizar"})
  update(@Param('id') id: string, @Body() updateProductoDto: UpdateProductoDto) {
    return this.productoService.update(+id, updateProductoDto);
  }

  @Delete(':id')
  @ApiOperation({summary:"Elimnar un producto (soft delete)"})
  @ApiResponse({status:200, description:"Producto eliminado con exito"})
  @ApiResponse({status:404, description:"El Id proporcionado no existe"})
  remove(@Param('id') id: string) {
    return this.productoService.remove(+id);
  }
}
