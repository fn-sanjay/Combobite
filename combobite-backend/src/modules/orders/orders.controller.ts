import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  UseGuards,
  Req,
  ParseIntPipe,
  Patch,
  Body,
  Query,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { Request } from 'express';
import { User } from '../users/entities/user.entity';
import { Order, OrderStatus } from './entities/order.entity';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { Role } from '../users/role.enum';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Orders')
@ApiBearerAuth()
@Controller('orders')
@UseGuards(AuthGuard('jwt'))
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async placeOrder(@Req() req: Request): Promise<Order> {
    const user = req.user as User;
    return this.ordersService.placeOrder(user);
  }

  @Get()
  async getOrders(@Req() req: Request): Promise<Order[]> {
    const user = req.user as User;
    return this.ordersService.getUserOrders(user);
  }

  @Delete(':id')
  async cancelOrder(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: Request,
  ): Promise<Order> {
    const user = req.user as User;
    return this.ordersService.cancelOrder(id, user);
  }

  @Patch(':id/status')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin)
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOrderStatusDto,
  ): Promise<Order> {
    return this.ordersService.updateOrderStatus(id, dto.status as OrderStatus);
  }

  @Get('admin/all')
  @Roles(Role.Admin)
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  getAllOrders(
    @Query('status') status?: OrderStatus,
    @Query('userId', ParseIntPipe) userId?: number,
  ): Promise<Order[]> {
    return this.ordersService.getAllOrdersFiltered(status, userId);
  }
}
