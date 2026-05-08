import { PartialType } from '@nestjs/swagger';
import { CreateOrderProductoDto } from './create-order_producto.dto';

export class UpdateOrderProductoDto extends PartialType(CreateOrderProductoDto) {}
