import { Module } from '@nestjs/common';
import { OrderProductoService } from './order_producto.service';
import { OrderProductoController } from './order_producto.controller';

@Module({
  controllers: [OrderProductoController],
  providers: [OrderProductoService],
})
export class OrderProductoModule {}
