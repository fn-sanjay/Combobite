// src/modules/cart/entities/cart-item.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  Unique,
} from 'typeorm';
import { User } from 'src/modules/users/entities/user.entity';
import { MenuItem } from 'src/modules/menu/entities/menu-item.entity';

@Entity()
@Unique(['user', 'menuItem']) // So one menuItem per user per row
export class CartItem {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.cartItems, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => MenuItem, { eager: true, onDelete: 'CASCADE' })
  menuItem: MenuItem;

  @Column({ default: 1 })
  quantity: number;
}
