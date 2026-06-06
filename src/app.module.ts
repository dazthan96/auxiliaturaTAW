import { Module } from '@nestjs/common';
import { ClienteModule } from './cliente/cliente.module';
import { CategoriaModule } from './categoria/categoria.module';
import { ProductoModule } from './producto/producto.module';
import { OrdenModule } from './orden/orden.module';
import { OrderProductoModule } from './order_producto/order_producto.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService} from '@nestjs/config'

@Module({
  imports: [
    ConfigModule.forRoot({isGlobal:true}),
    TypeOrmModule.forRootAsync({
      imports:[ConfigModule],
      useFactory:(config:ConfigService)=>({
        type:'postgres',
        host:config.get('DB_HOST'),
        port:config.get<number>('DB_PORT'),
        username:config.get('DB_USERNAME'),
        password:config.get('DB_PASSWORD'),
        database:config.get('DB_DATABASE'),
        autoLoadEntities:true,
        synchronize:false,
      }),
      inject:[ConfigService]
  }),
    ClienteModule, CategoriaModule, ProductoModule, OrdenModule, OrderProductoModule],
})
export class AppModule {}
