import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD } from '@nestjs/core';
import { seconds, ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { config } from './shared/config';
// import { CsrfMiddleware } from './middleware/csrf.middleware';
import { User } from './modules/users/entities/user.entity';
import { MenuModule } from './modules/menu/menu.module';
import { MenuItem } from './modules/menu/entities/menu-item.entity';
import { OrdersModule } from './modules/orders/orders.module';
import { CartModule } from './modules/cart/cart.module';
import { CartItem } from './modules/cart/entities/cart-item.entity';
import { Order } from './modules/orders/entities/order.entity';
import { OrderItem } from './modules/orders/entities/order-item.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      ...config.db,
      entities: [User, MenuItem, CartItem, Order, OrderItem],
      synchronize: true, // ⚠️ Don't use this in prod
    }),
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: seconds(10), limit: 5 }],
      errorMessage: 'Too many request',
    }),
    AuthModule,
    UsersModule,
    MenuModule,
    OrdersModule,
    CartModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
  controllers: [],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    // consumer
    //   .apply(CsrfMiddleware)
    //   .forRoutes({ path: 'auth/login', method: RequestMethod.POST });
  }
}
