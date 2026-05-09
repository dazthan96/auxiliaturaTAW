import { Module } from '@nestjs/common';
import { OrderProductoService } from './order_producto.service';
import { OrderProductoController } from './order_producto.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderProducto } from './entities/order_producto.entity';

@Module({
  imports:[TypeOrmModule.forFeature([OrderProducto])],
  controllers: [OrderProductoController],
  providers: [OrderProductoService],
})
export class OrderProductoModule {}
