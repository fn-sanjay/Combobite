import { Controller, Get, Post, Body, Delete, Param, Put, Req, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-to-cart.dto';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';
import { User } from '../users/entities/user.entity';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Cart')
@ApiBearerAuth()
@Controller('cart')
@UseGuards(AuthGuard('jwt'))
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  addToCart(@Req() req: Request, @Body() dto: AddToCartDto) {
    return this.cartService.addToCart(req.user as User, dto);
  }

  @Get()
  getCart(@Req() req: Request) {
    return this.cartService.getCart(req.user as User);
  }

  @Put(':id')
  updateItem(@Param('id') id: string, @Body() dto: UpdateCartItemDto) {
    return this.cartService.updateCartItem(+id, dto);
  }

  @Delete(':id')
  removeItem(@Param('id') id: string) {
    return this.cartService.removeCartItem(+id);
  }

  @Delete()
  clearCart(@Req() req: Request) {
    return this.cartService.clearCart(req.user as User);
  }
}
