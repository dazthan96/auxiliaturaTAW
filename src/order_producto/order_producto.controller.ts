import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OrderProductoService } from './order_producto.service';
import { CreateOrderProductoDto } from './dto/create-order_producto.dto';
import { UpdateOrderProductoDto } from './dto/update-order_producto.dto';

@Controller('order-producto')
export class OrderProductoController {
  constructor(private readonly orderProductoService: OrderProductoService) {}

  @Post()
  create(@Body() createOrderProductoDto: CreateOrderProductoDto) {
    return this.orderProductoService.create(createOrderProductoDto);
  }

  @Get()
  findAll() {
    return this.orderProductoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.orderProductoService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOrderProductoDto: UpdateOrderProductoDto) {
    return this.orderProductoService.update(+id, updateOrderProductoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.orderProductoService.remove(+id);
  }
}
