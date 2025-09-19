import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { CartItem } from '../cart/entities/cart-item.entity';
import { OrderItem } from './entities/order-item.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class OrdersService {
  
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,

    @InjectRepository(CartItem)
    private readonly cartRepo: Repository<CartItem>,

    @InjectRepository(OrderItem)
    private readonly orderItemRepo: Repository<OrderItem>,
  ) {}

  // 🍔 Place order from cart
  async placeOrder(user: User): Promise<Order> {
    const cartItems = await this.cartRepo.find({
      where: { user: { id: user.id } },
      relations: ['menuItem'],
    });

    if (!cartItems.length) {
      throw new BadRequestException('Cart is empty');
    }

    const totalPrice = cartItems.reduce(
      (sum, item) => sum + item.menuItem.price * item.quantity,
      0,
    );

    const order = this.orderRepo.create({
      user,
      status: OrderStatus.PREPARING, // ✅ Default to PREPARING
      totalPrice,
    });

    const savedOrder = await this.orderRepo.save(order);

    for (const item of cartItems) {
      const orderItem = this.orderItemRepo.create({
        order: savedOrder,
        menuItem: item.menuItem,
        quantity: item.quantity,
      });
      await this.orderItemRepo.save(orderItem);
    }

    // 🧹 Clear user's cart after placing order
    await this.cartRepo.delete({ user: { id: user.id } });

    return savedOrder;
  }

  // 📦 User: Get all their own orders
  async getUserOrders(user: User): Promise<Order[]> {
    return this.orderRepo.find({
      where: { user: { id: user.id } },
      relations: ['items', 'items.menuItem'],
    });
  }

  // ❌ User: Cancel own order (only if still PREPARING)
  async cancelOrder(orderId: number, user: User): Promise<Order> {
    const order = await this.orderRepo.findOne({
      where: { id: orderId, user: { id: user.id } },
    });

    if (!order) throw new NotFoundException('Order not found');

    if (order.status !== OrderStatus.PREPARING) {
      throw new BadRequestException('Only PREPARING orders can be cancelled');
    }

    order.status = OrderStatus.CANCELLED;
    return this.orderRepo.save(order);
  }

  // 🧑‍💼 Admin: Get all orders
  async getAllOrders(): Promise<Order[]> {
    return this.orderRepo.find({
      relations: ['user', 'items', 'items.menuItem'],
    });
  }

  // 🛠️ Admin: Update status (to DELIVERED, etc.)
  async updateOrderStatus(id: number, status: OrderStatus): Promise<Order> {
    const order = await this.orderRepo.findOne({ where: { id } });

    if (!order) throw new NotFoundException('Order not found');

    if (
      order.status === OrderStatus.CANCELLED ||
      order.status === OrderStatus.DELIVERED
    ) {
      throw new BadRequestException('Cannot update status of completed/cancelled order');
    }

    order.status = status;
    return this.orderRepo.save(order);
  }

  async getAllOrdersFiltered(
    status?: OrderStatus,
    userId?: number,
  ): Promise<Order[]> {
    const where: any = {};
  
    if (status) where.status = status;
    if (userId) where.user = { id: userId };
  
    return this.orderRepo.find({
      where,
      relations: ['user', 'items', 'items.menuItem'],
      order: { createdAt: 'DESC' },
    });
  }
  
}
