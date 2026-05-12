import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderProductoDto } from './dto/create-order_producto.dto';
import { UpdateOrderProductoDto } from './dto/update-order_producto.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderProducto } from './entities/order_producto.entity';
import { Repository } from 'typeorm';
import { Producto } from 'src/producto/entities/producto.entity';
import { Orden } from 'src/orden/entities/orden.entity';

@Injectable()
export class OrderProductoService {
  constructor(
    @InjectRepository(OrderProducto)
    private readonly ordenProductoRepository:Repository<OrderProducto>,

    @InjectRepository(Producto)
    private readonly productoRepository:Repository<Producto>,

    @InjectRepository(Orden)
    private readonly ordenRepository: Repository<Orden>
  ){}
  async create(createOrderProductoDto: CreateOrderProductoDto) {
    const orden = await this.ordenRepository.findOneBy({
      id_orden:createOrderProductoDto.id_orden
    });
    if(!orden) throw new NotFoundException("Orden no encontrada o no activo");

    const producto = await this.productoRepository.findOneBy({
      id_producto:createOrderProductoDto.id_producto
    });

    if(!producto) throw new NotFoundException("Producto no encontrado");

    if(producto.stock === 0) throw new NotFoundException("Producto sin stock");

    const productoExistente = await this.ordenProductoRepository.findOneBy({
      producto:{id_producto:createOrderProductoDto.id_producto},
      orden: {id_orden:createOrderProductoDto.id_orden}
    })

    if(productoExistente) throw new NotFoundException("Producto ya existente en la orden");

    const item = this.ordenProductoRepository.create({
      producto:{id_producto:createOrderProductoDto.id_producto},
      orden:{id_orden:createOrderProductoDto.id_orden},
      cantidad:createOrderProductoDto.cantidad,
      precio_unitario:producto.precio
    });
    return await this.ordenProductoRepository.save(item);
  }

  async findAll() {
    return await this.ordenProductoRepository.find({
      relations:["producto"]
    });
  }

  async findOne(id: number) {
    const orderProducto = await this.ordenProductoRepository.findOne({
      where:{id_orden_producto:id},
      relations:["producto"]
    });
    if(!orderProducto) throw new NotFoundException("La orden de los productos no encontrados");

    return orderProducto;
  }

  async update(id: number, updateOrderProductoDto: UpdateOrderProductoDto) {
    const item = await this.ordenProductoRepository.findOne({
      where:{id_orden_producto:id},
      relations:{producto:true}
    });

    if (!item) throw new NotFoundException("el item de la orden no existe");

    if(updateOrderProductoDto.cantidad){
      if(item.producto.stock< updateOrderProductoDto.cantidad){
        throw new BadRequestException("No hay stock suficiente")
      }
      item.cantidad = updateOrderProductoDto.cantidad;
    }
    if(updateOrderProductoDto.precio_unitario){
      item.precio_unitario = updateOrderProductoDto.precio_unitario;
    }
    return await this.ordenProductoRepository.save(item)
  }

  async remove(idOrden: number, idProducto:number) {
    const item = await this.ordenProductoRepository.findOneBy({
      orden:{id_orden:idOrden},
      producto:{id_producto:idProducto}
    });
    if(!item) throw new NotFoundException("Item no encontrado");

    return await this.ordenProductoRepository.remove(item)
  }
}
