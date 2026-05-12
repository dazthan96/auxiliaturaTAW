import { Module } from '@nestjs/common';
import { OrderProductoService } from './order_producto.service';
import { OrderProductoController } from './order_producto.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderProducto } from './entities/order_producto.entity';
import { Producto } from 'src/producto/entities/producto.entity';
import { Orden } from 'src/orden/entities/orden.entity';

@Module({
  imports:[TypeOrmModule.forFeature([OrderProducto, Producto, Orden])],
  controllers: [OrderProductoController],
  providers: [OrderProductoService],
})
export class OrderProductoModule {}
