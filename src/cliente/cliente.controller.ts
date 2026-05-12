import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ClienteService } from './cliente.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
@ApiTags("Clientes")
@Controller('cliente')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  @Post()
  @ApiOperation({summary:"Para crear un nuevo cliente"})
  @ApiResponse({status:201, description:"El cliente ha sido creado existosamente"})
  @ApiResponse({status:400, description:"Datos de entrada invalidos"})
  create(@Body() createClienteDto: CreateClienteDto) {
    return this.clienteService.create(createClienteDto);
  }

  @Get()
  @ApiOperation({summary:"Obtener la lista de clientes"})
  @ApiResponse({status:200, description:"Lista de clientes obtenidos"})
  findAll() {
    return this.clienteService.findAll();
  }

  @Get(':id')
  @ApiOperation({summary:"Obtener un cliente por ID"})
  @ApiParam({name:"id_cliente", description:"Id numerico del cliente, autoincrementable"})
  @ApiResponse({status:200, description:"Cliente encontrado"})
  @ApiResponse({status:404, description:"Cliente no encontrado"})
  findOne(@Param('id') id: string) {
    return this.clienteService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({summary:"Actualizar los datos de un cliente"})
  @ApiResponse({status:200, description:"Cliente actualizado correctamente"})
  @ApiResponse({status:404, description:"No se encontro el cliente para actualizar"})
  update(@Param('id') id: string, @Body() updateClienteDto: UpdateClienteDto) {
    return this.clienteService.update(+id, updateClienteDto);
  }

  @Delete(':id')
  @ApiOperation({summary:"Elimnar un cliente (soft delete)"})
  @ApiResponse({status:200, description:"Cliente eliminado con exito"})
  @ApiResponse({status:404, description:"El Id proporcionado no existe"})
  remove(@Param('id') id: string) {
    return this.clienteService.remove(+id);
  }
}
