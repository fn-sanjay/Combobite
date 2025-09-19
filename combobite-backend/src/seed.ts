import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DataSource, Not } from 'typeorm';
import { MenuItem } from './modules/menu/entities/menu-item.entity';
import { CartItem } from './modules/cart/entities/cart-item.entity';
import { Order, OrderStatus } from './modules/orders/entities/order.entity';
import { OrderItem } from './modules/orders/entities/order-item.entity';
import { User } from './modules/users/entities/user.entity';
import * as bcrypt from 'bcrypt';
import { Role } from './modules/users/role.enum';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(DataSource);

  const menuRepo = dataSource.getRepository(MenuItem);
  const userRepo = dataSource.getRepository(User);
  const cartItemRepo = dataSource.getRepository(CartItem);
  const orderRepo = dataSource.getRepository(Order);
  const orderItemRepo = dataSource.getRepository(OrderItem);

  console.log('🧼 Cleaning up database...');

  await dataSource.query('SET FOREIGN_KEY_CHECKS = 0');

  // Delete in proper order to avoid FK constraint issues
  await orderItemRepo.clear();
  await cartItemRepo.clear();
  await orderRepo.clear();
  await menuRepo.clear();
  await userRepo.delete({ email: Not('admin@combobite.com') }); // keep admin

  await dataSource.query('SET FOREIGN_KEY_CHECKS = 1');
    console.log('✅ Database cleaned!');

  console.log('🌱 Seeding fresh data...');

  const user1 = userRepo.create({
    name: 'John Doe',
    email: 'john@example.com',
    password: await bcrypt.hash('password123', 10),
    role: Role.User,
  });

  const user2 = userRepo.create({
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: await bcrypt.hash('password123', 10),
    role: Role.User,
  });

  await userRepo.save([user1, user2]);

  const burger = menuRepo.create({
    name: 'Veg Burger',
    description: 'A juicy veggie patty in a soft bun',
    price: 120,
    image: 'burger.jpg',
    isAvailable: true,
  });

  const fries = menuRepo.create({
    name: 'French Fries',
    description: 'Crispy golden fries',
    price: 80,
    image: 'fries.jpg',
    isAvailable: true,
  });

  const coke = menuRepo.create({
    name: 'Coca-Cola',
    description: 'Chilled soft drink',
    price: 50,
    image: 'pizza.jpg',
    isAvailable: true,
  });

  await menuRepo.save([burger, fries, coke]);

  // 🛒 User 1 cart
  const cart1 = cartItemRepo.create([
    {
      user: user1,
      menuItem: burger,
      quantity: 2,
    },
    {
      user: user1,
      menuItem: fries,
      quantity: 1,
    },
  ]);

  // 🛒 User 2 cart
  const cart2 = cartItemRepo.create([
    {
      user: user2,
      menuItem: fries,
      quantity: 2,
    },
    {
      user: user2,
      menuItem: coke,
      quantity: 1,
    },
  ]);

  await cartItemRepo.save([...cart1, ...cart2]);

 // Create orders for each user
 const order1 = orderRepo.create({
    user: user1,
    status: OrderStatus.PENDING, // ✅ using enum value
    
  });

  const order2 = orderRepo.create({
    user: user2,
    status: OrderStatus.PREPARING, // another enum status example
    
  });

  await orderRepo.save([order1, order2]);

  // Create order items for each order
  const orderItem1 = orderItemRepo.create({
    order: order1,
    menuItem: burger,
    quantity: 2,
  });

  const orderItem2 = orderItemRepo.create({
    order: order1,
    menuItem: fries,
    quantity: 1,
  });

  const orderItem3 = orderItemRepo.create({
    order: order2,
    menuItem: fries,
    quantity: 2,
  });

  const orderItem4 = orderItemRepo.create({
    order: order2,
    menuItem: coke,
    quantity: 1,
  });

  await orderItemRepo.save([orderItem1, orderItem2, orderItem3, orderItem4]);

  console.log('✅ Done seeding with 2 users and their carts!');
  await app.close();
}
bootstrap();
