import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OrderProductoService } from './order_producto.service';
import { CreateOrderProductoDto } from './dto/create-order_producto.dto';
import { UpdateOrderProductoDto } from './dto/update-order_producto.dto';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
@ApiTags("Orden-Productos")
@Controller('order-producto')
export class OrderProductoController {
  constructor(private readonly orderProductoService: OrderProductoService) {}

  @Post()
  @ApiOperation({ summary: 'Agregar un producto a una orden' })
  @ApiResponse({ status: 201, description: 'Producto agregado exitosamente a la orden.' })
  @ApiResponse({ status: 400, description: 'Error: El producto ya existe en la orden o no hay stock.' })
  @ApiResponse({ status: 404, description: 'Orden o Producto no encontrados.' })
  create(@Body() createOrderProductoDto: CreateOrderProductoDto) {
    return this.orderProductoService.create(createOrderProductoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las relaciones orden-producto' })
  @ApiResponse({ status: 200, description: 'Lista obtenida correctamente.' })
  findAll() {
    return this.orderProductoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un item de orden_producto por su ID' })
  @ApiParam({ name: 'id', description: 'ID primario de la tabla intermedia' })
  @ApiResponse({ status: 200, description: 'Detalle del item encontrado (incluye producto).' })
  @ApiResponse({ status: 404, description: 'Item no encontrado.' })
  findOne(@Param('id') id: string) {
    return this.orderProductoService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar cantidad o precio de un producto en la orden' })
  @ApiResponse({ status: 200, description: 'Item actualizado correctamente.' })
  @ApiResponse({ status: 404, description: 'No se encontró el registro para actualizar.' })
  update(@Param('id') id: string, @Body() updateOrderProductoDto: UpdateOrderProductoDto) {
    return this.orderProductoService.update(+id, updateOrderProductoDto);
  }

  @Delete('/orden/:idOrden/producto/:idProducto')
  @ApiOperation({ 
    summary: 'Quitar un producto específico de una orden (Eliminado Escalar)',
    description: 'Elimina la relación entre una orden y un producto usando sus IDs de referencia.' 
  })
  @ApiParam({ name: 'id', description: 'ID de la orden (id_orden)', example: 1 })
  @ApiParam({ name: 'productId', description: 'ID del producto (id_producto)', example: 5 })
  @ApiResponse({ status: 200, description: 'El producto ha sido removido de la orden.' })
  @ApiResponse({ status: 404, description: 'No se encontró la relación entre esa orden y ese producto.' })
  remove(@Param('idOrden') idOrden: number, @Param('idProducto')idProducto:number) {
    return this.orderProductoService.remove(+idOrden, +idProducto);
  }
}
