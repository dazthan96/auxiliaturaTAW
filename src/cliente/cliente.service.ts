import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Cliente } from './entities/cliente.entity';
import { Repository } from 'typeorm';
import { NotFoundError } from 'rxjs';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>
  ){}
  async create(createClienteDto: CreateClienteDto) {
    const cliente = this.clienteRepository.create(createClienteDto)
    return await this.clienteRepository.save(cliente)
  }

  async findAll():Promise<Cliente[]> {
    const clientes = await this.clienteRepository.find();
    if(!clientes){
      throw new NotFoundException("Aun no existen clientes registrados")
    }
    return clientes;    
  }

  async findOne(id: number) {
    const cliente = await this.clienteRepository.findOneBy({id_cliente:id});
    if(!cliente){
      throw new NotFoundException(`El cliente con id ${id} no existe`);
    }
    return cliente;
  }

  async update(id: number, updateClienteDto: UpdateClienteDto) {
    const cliente = await this.clienteRepository.findOneBy({id_cliente:id})
    if(!cliente){
      throw new NotFoundError("Cliente no encontrado");
    }
    return await this.clienteRepository.update(id, updateClienteDto);
  }

  async remove(id: number) {
    const cliente = await this.clienteRepository.findOneBy({id_cliente:id})
    if(!cliente){
      throw new NotFoundError("Cliente no encontrado");
    }
    return await this.clienteRepository.softDelete(id);
  }
}
