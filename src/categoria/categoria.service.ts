import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Categoria } from './entities/categoria.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private readonly categoriaRepository: Repository<Categoria>
  ){}
  async create(createCategoriaDto: CreateCategoriaDto) {
    const categoria = this.categoriaRepository.create(createCategoriaDto);
    return await this.categoriaRepository.save(categoria);
  }

  async findAll() {
    const categorias = await this.categoriaRepository.find();
    if(!categorias){
      throw new NotFoundException("Aun no se han registrado categorias");
    }
    return categorias;
  }

  async findOne(id: number) {
    const categoria = await this.categoriaRepository.findOne({
      where:{id_categoria:id},
      relations:{
        productos:true
      }
    })
    if(!categoria){
      throw new NotFoundException(`El cliente con id ${id} no existe`)
    }    
    return categoria;
  }

  async update(id: number, updateCategoriaDto: UpdateCategoriaDto) {
    const categoria = await this.categoriaRepository.findOneBy({id_categoria:id})
    if(!categoria){
      throw new NotFoundException("Categoria no encontrada")
    }
    return await this.categoriaRepository.update(id, updateCategoriaDto);
  }

  async remove(id: number) {
    const categoria = await this.categoriaRepository.findOneBy({id_categoria:id})
    if(!categoria){
      throw new NotFoundException("Categoria no encontrada")
    }
    return await this.categoriaRepository.softDelete(id);
  }
}
