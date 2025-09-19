// src/modules/auth/auth.controller.ts
import {
    Body,
    Controller,
    Get,
    HttpCode,
    HttpStatus,
    Post,
    Req,
    Res,
    UseInterceptors,
    UsePipes,
    ValidationPipe,
  } from '@nestjs/common';
  import { AuthService } from './auth.service';
  import { Request, Response } from 'express';
  import { ApiTags, ApiResponse, ApiOperation } from '@nestjs/swagger';
  import { csrfUtils } from '../../middleware/csrf.middleware';
  import { SerializeInterceptor } from '../../common/interceptors/serialize.interceptor';
  import { LoginDto } from './dto/login.dto';
  import { RegisterDto } from './dto/register.dto';
  
  @ApiTags('Auth')
  @Controller('auth')
  @UseInterceptors(SerializeInterceptor)
  export class AuthController {
    constructor(private readonly authService: AuthService) {}
  
    @Get('/csrf')
    @ApiOperation({ summary: 'Get CSRF token' })
    @ApiResponse({ status: 200, description: 'Returns a CSRF token' })
    getToken(@Req() req: Request, @Res() res: Response) {
      const token = csrfUtils.generateCsrfToken(req, res);
      res.status(HttpStatus.OK).json({ csrfToken: token });
    }
  
    @Post('register')
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Register a new user' })
    @UsePipes(new ValidationPipe({ whitelist: true }))
    async register(@Body() registerDto: RegisterDto) {
      return this.authService.register(registerDto);
    }
  
    @Post('login')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'User login' })
    @ApiResponse({ status: 200, description: 'Returns access and refresh tokens' })
    @ApiResponse({ status: 401, description: 'Invalid credentials' })
    @UsePipes(new ValidationPipe({ whitelist: true }))
    async login(@Body() loginDto: LoginDto) {
      return this.authService.login(loginDto);
    }
  }
  