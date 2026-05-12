import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrdenDto } from './dto/create-orden.dto';
import { UpdateOrdenDto } from './dto/update-orden.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Orden } from './entities/orden.entity';
import { Repository } from 'typeorm';
import { Cliente } from 'src/cliente/entities/cliente.entity';


@Injectable()
export class OrdenService {
  constructor (
    @InjectRepository(Orden)
    private readonly ordenRepository: Repository<Orden>,

    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>
  ){}
  async create(createOrdenDto: CreateOrdenDto) {
    const cliente = await this.clienteRepository.findOneBy({
      id_cliente:createOrdenDto.id_cliente
    });
    if(!cliente){
      throw new NotFoundException("El cliente no existe")
    }
    const orden = this.ordenRepository.create({
      ...createOrdenDto,
      cliente:cliente
    });
    return await this.ordenRepository.save(orden)
  }

  async findAll() {
    return await this.ordenRepository.find({
      relations:["cliente"]
    });
  }

  async findOne(id: number) {
    const orden = await this.ordenRepository.findOne({
      where: {id_orden:id},
      relations:{
        items:{
          producto:true
        },
        cliente:true
      }
    });
    if(!orden){
      throw new NotFoundException(`La orden con id ${id} no encontrado`)
    }
    return orden;
  }

  async update(id: number, updateOrdenDto: UpdateOrdenDto) {
    const orden = await this.ordenRepository.findOneBy({id_orden:id});
    if(updateOrdenDto.id_cliente){
      const cliente = await this.clienteRepository.findOneBy({
        id_cliente:updateOrdenDto.id_cliente
      });
      if(!cliente) throw new NotFoundException("Cliente no encontrado");
      orden!.cliente = cliente;
    }
    const ordenNueva = Object.assign(orden!, updateOrdenDto);
    return await this.ordenRepository.save(ordenNueva);
  }

  async remove(id: number) {
    return await this.ordenRepository.softDelete(id);
  }
}
