// src/modules/cart/cart.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CartItem } from './entities/cart-item.entity';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-to-cart.dto';
import { MenuItem } from '../menu/entities/menu-item.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem)
    private readonly cartRepo: Repository<CartItem>,

    @InjectRepository(MenuItem)
    private readonly menuRepo: Repository<MenuItem>,
  ) {}

  // ➕ Add item or update quantity if already in cart
  async addToCart(user: User, dto: AddToCartDto) {
    const menuItem = await this.menuRepo.findOneBy({ id: dto.menuItemId });
    if (!menuItem) throw new NotFoundException('Menu item not found');

    let cartItem = await this.cartRepo.findOne({
      where: { user: { id: user.id }, menuItem: { id: dto.menuItemId } },
      relations: ['menuItem', 'user'],
    });

    if (cartItem) {
      cartItem.quantity += dto.quantity;
    } else {
      cartItem = this.cartRepo.create({
        user,
        menuItem,
        quantity: dto.quantity,
      });
    }

    return this.cartRepo.save(cartItem);
  }

  // 🛒 View all items in user's cart
  async getCart(user: User) {
    return this.cartRepo.find({
      where: { user: { id: user.id } },
      relations: ['menuItem'],
    });
  }

  // 🔄 Update quantity of a cart item
  async updateCartItem(id: number, dto: UpdateCartItemDto) {
    const item = await this.cartRepo.findOneBy({ id });
    if (!item) throw new NotFoundException('Cart item not found');

    // Optionally: delete if quantity is zero
    if (dto.quantity <= 0) {
      await this.cartRepo.delete(id);
      return { message: 'Item removed from cart' };
    }

    item.quantity = dto.quantity;
    return this.cartRepo.save(item);
  }

  // ❌ Remove a single cart item
  async removeCartItem(id: number) {
    const result = await this.cartRepo.delete(id);
    if (!result.affected) throw new NotFoundException('Cart item not found');
    return { message: 'Item removed from cart' };
  }

  // 🧹 Clear all cart items for a user
  async clearCart(user: User) {
    await this.cartRepo.delete({ user: { id: user.id } });
    return { message: 'Cart cleared' };
  }
}
