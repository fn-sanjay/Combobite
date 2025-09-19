import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity'; // Import OrderItem entity
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { CartItem } from '../cart/entities/cart-item.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, CartItem, OrderItem]), // Include OrderItem here
  ],
  providers: [OrdersService],
  controllers: [OrdersController],
})
export class OrdersModule {}
