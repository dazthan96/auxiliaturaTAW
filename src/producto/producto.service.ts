import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Producto } from './entities/producto.entity';
import { Repository } from 'typeorm';
import { Categoria } from 'src/categoria/entities/categoria.entity';

@Injectable()
export class ProductoService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepository:Repository<Producto>,

    @InjectRepository(Categoria)
    private readonly categoriaRepository:Repository<Categoria>
  ){}
  async create(createProductoDto: CreateProductoDto) {
    const categoria = await this.categoriaRepository.findOneBy({
      id_categoria: createProductoDto.id_categoria
    });
    if (!categoria){
      throw new NotFoundException("La categoria especificada no existe");
    }
    const producto = this.productoRepository.create({
      ...createProductoDto,
      categoria:categoria
    });
    return await this.productoRepository.save(producto);
  }

  async findAll() {
    return await this.productoRepository.find({
      relations:["categoria"]
    });
  }

  async findOne(id: number) {
    const producto = await this.productoRepository.findOne({
      where:{id_producto:id},
      relations:["categoria"]
    })
    if(!producto){
      throw new NotFoundException(`Producto con id ${id} no encontrado`);
    }
    return producto;
  }

  async update(id: number, updateProductoDto: UpdateProductoDto) {
    const producto = await this.productoRepository.findOneBy({id_producto:id});
    if(updateProductoDto.id_categoria){
      const categoria = await this.categoriaRepository.findOneBy({
        id_categoria:updateProductoDto.id_categoria
      });
      if(!categoria) throw new NotFoundException("Categoria no encontrada");
      producto!.categoria = categoria;
    }
    const productoActualizado = Object.assign(producto!, updateProductoDto)
    return await this.productoRepository.save(productoActualizado);
  }

  async remove(id: number) {
    return await this.productoRepository.softDelete(id)
  }
}
