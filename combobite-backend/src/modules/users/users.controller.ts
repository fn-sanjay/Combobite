// src/modules/users/users.controller.ts
import {
    Controller,
    Get,
    Req,
    UseGuards,
    UseInterceptors,
    HttpCode,
    HttpStatus,
  } from '@nestjs/common';
  import { UsersService } from './users.service';
  import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
  import { Roles } from '../../common/decorators/roles.decorator';
  import { Role } from './role.enum';
  import { RolesGuard } from '../../common/guards/roles.guard';
  import { SerializeInterceptor } from '../../common/interceptors/serialize.interceptor';
  import { UserResponseDto } from './dto/user.response.dto';
  import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
  import { plainToInstance } from 'class-transformer';
  
  @ApiTags('Users')
  @ApiBearerAuth()
  @Controller('users')
  @UseInterceptors(SerializeInterceptor)
  export class UsersController {
    constructor(private readonly usersService: UsersService) {}
  
    // ✅ Get current user info
    @Get('me')
    @UseGuards(JwtAuthGuard)
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Get your own profile info' })
    async getMe(@Req() req): Promise<UserResponseDto> {
      const user = await this.usersService.findById(req.user.id);
  
      // Handle case where user is not found (optional)
      if (!user) throw new Error('User not found');
  
      return plainToInstance(UserResponseDto, user);
    }
  
    // ✅ Admin-only: Get all users
    @Get()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.Admin)
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Get all users (admin only)' })
    async getAllUsers(): Promise<UserResponseDto[]> {
      const users = await this.usersService.findAll();
      return plainToInstance(UserResponseDto, users);
    }
  }
  