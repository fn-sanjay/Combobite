// src/modules/auth/auth.service.ts
import {
    Injectable,
    UnauthorizedException,
    ConflictException,
  } from '@nestjs/common';
  import { JwtService } from '@nestjs/jwt';
  import { UsersService } from '../users/users.service';
  import { RegisterDto } from './dto/register.dto';
  import { LoginDto } from './dto/login.dto';
  import * as bcrypt from 'bcrypt';
  import { User } from '../../modules/users/entities/user.entity';
  import { Role } from '../../modules/users/role.enum';
  
  @Injectable()
  export class AuthService {
    constructor(
      private readonly usersService: UsersService,
      private readonly jwtService: JwtService,
    ) {}
  
    async register(registerDto: RegisterDto) {
      const { email, name, password } = registerDto;
  
      const existingUser = await this.usersService.findByEmail(email);
      if (existingUser) {
        throw new ConflictException('Email already registered');
      }
  
      const hashedPassword = await bcrypt.hash(password, 10);
  
      const newUser: Partial<User> = {
        name,
        email,
        password: hashedPassword,
        role: Role.User, // ✅ Using enum for safety
      };
  
      const createdUser = await this.usersService.create(newUser);
      return this.generateTokens(createdUser.id, createdUser.email, createdUser.role);
    }
  
    async login(loginDto: LoginDto) {
      const { email, password } = loginDto;
  
      const user = await this.usersService.findByEmail(email);
      if (!user) throw new UnauthorizedException('Invalid credentials');
  
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) throw new UnauthorizedException('Invalid credentials');
  
      return this.generateTokens(user.id, user.email, user.role);
    }
  
    async generateTokens(userId: number, email: string, role: Role) {
      const payload = { sub: userId, email, role };
  
      const accessToken = this.jwtService.sign(payload, {
        secret: process.env.JWT_SECRET,
        expiresIn: '15m',
      });
  
      const refreshToken = this.jwtService.sign(payload, {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: '7d',
      });
  
      return {
        accessToken,
        refreshToken,
      };
    }
  }
  