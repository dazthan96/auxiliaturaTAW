import { Injectable } from '@nestjs/common';
import { CreateOrderProductoDto } from './dto/create-order_producto.dto';
import { UpdateOrderProductoDto } from './dto/update-order_producto.dto';

@Injectable()
export class OrderProductoService {
  create(createOrderProductoDto: CreateOrderProductoDto) {
    return 'This action adds a new orderProducto';
  }

  findAll() {
    return `This action returns all orderProducto`;
  }

  findOne(id: number) {
    return `This action returns a #${id} orderProducto`;
  }

  update(id: number, updateOrderProductoDto: UpdateOrderProductoDto) {
    return `This action updates a #${id} orderProducto`;
  }

  remove(id: number) {
    return `This action removes a #${id} orderProducto`;
  }
}
