import { Module } from '@nestjs/common';
import { ClienteModule } from './cliente/cliente.module';
import { CategoriaModule } from './categoria/categoria.module';
import { ProductoModule } from './producto/producto.module';
import { OrdenModule } from './orden/orden.module';
import { OrderProductoModule } from './order_producto/order_producto.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forRoot({
    type:"postgres",
    host:"localhost",
    port: 5432,
    username:"postgres",
    password:"RosmerY06011996",
    database:"pracAuxiliatura",
    autoLoadEntities:true,
    synchronize:true
  }),
    ClienteModule, CategoriaModule, ProductoModule, OrdenModule, OrderProductoModule],
})
export class AppModule {}
