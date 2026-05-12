import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OrdenService } from './orden.service';
import { CreateOrdenDto } from './dto/create-orden.dto';
import { UpdateOrdenDto } from './dto/update-orden.dto';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
@ApiTags("Ordenes")
@Controller('orden')
export class OrdenController {
  constructor(private readonly ordenService: OrdenService) {}

  @Post()
  @Post()
  @ApiOperation({summary:"Para crear una nueva orden"})
  @ApiResponse({status:201, description:"La orden ha sido creado existosamente"})
  @ApiResponse({status:400, description:"Datos de entrada invalidos"})
  create(@Body() createOrdenDto: CreateOrdenDto) {
    return this.ordenService.create(createOrdenDto);
  }

  @Get()
  @ApiOperation({summary:"Obtener la lista de ordenes"})
  @ApiResponse({status:200, description:"Lista de ordenes obtenidos"})
  findAll() {
    return this.ordenService.findAll();
  }

  @Get(':id')
  @ApiOperation({summary:"Obtener una orden por ID (incluyen informacion completa de los productos que comparten la misma categoria)"})
  @ApiParam({name:"id_orden", description:"Id numerico de la orden, autoincrementable"})
  @ApiResponse({status:200, description:"Orden encontrada"})
  @ApiResponse({status:404, description:"Orden no encontrada"})
  findOne(@Param('id') id: string) {
    return this.ordenService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({summary:"Actualizar los datos de una orden"})
  @ApiResponse({status:200, description:"orden actualizada correctamente"})
  @ApiResponse({status:404, description:"No se encontro la orden para actualizar"})
  update(@Param('id') id: string, @Body() updateOrdenDto: UpdateOrdenDto) {
    return this.ordenService.update(+id, updateOrdenDto);
  }

  @Delete(':id')
  @ApiOperation({summary:"Elimnar una orden (soft delete)"})
  @ApiResponse({status:200, description:"orden eliminada con exito"})
  @ApiResponse({status:404, description:"El Id proporcionado no existe"})
  remove(@Param('id') id: string) {
    return this.ordenService.remove(+id);
  }
}
