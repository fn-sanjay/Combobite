import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    Patch,
    Delete,
    UseGuards,
    HttpCode,
    HttpStatus,
    UseInterceptors,
    UploadedFile,
  } from '@nestjs/common';
  import { MenuService } from './menu.service';
  import { UpdateMenuItemDto } from './dto/update-menu-item.dto';
  import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
  import { RolesGuard } from '../../common/guards/roles.guard';
  import { Roles } from '../../common/decorators/roles.decorator';
  import { Role } from '../users/role.enum';
  import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
  import { FileInterceptor } from '@nestjs/platform-express';
  import { diskStorage } from 'multer';
  import { extname } from 'path';
  import * as fs from 'fs';
  import * as path from 'path';
  import { Express } from 'express';
import { CreateMenuItemDto } from './dto/create-menu-item.dto';

  
  @ApiTags('Menu')
  @ApiBearerAuth()
  @Controller('menu')
  export class MenuController {
    constructor(private readonly menuService: MenuService) {}
  
    // 🍽️ Public - Get all menu items
    @Get()
    async findAll() {
      return this.menuService.findAll();
    }
  
    // 🍔 Public - Get single item
    @Get(':id')
    async findOne(@Param('id') id: string) {
      return this.menuService.findOne(+id);
    }
  
    // 👨‍🍳 Admin - Create menu item with optional image upload
    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.Admin)
    @UseInterceptors(FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads', // Make sure this folder exists
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
        }
      })
    }))
    @HttpCode(HttpStatus.CREATED)
    async create(
      @UploadedFile() file: Express.Multer.File,
      @Body() dto: CreateMenuItemDto,
    ) {
      if (file) {
        dto.image = file.filename; // Save image filename in DB
      }
      return this.menuService.create(dto);
    }
  
    // 🛠️ Admin - Update menu item
    @Patch(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.Admin)
    async update(@Param('id') id: string, @Body() dto: UpdateMenuItemDto) {
      return this.menuService.update(+id, dto);
    }
  
    // 🗑️ Admin - Delete menu item (delete associated image as well)
    @Delete(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.Admin)
    async delete(@Param('id') id: string) {
      // Find the menu item to delete and get the image filename
      const menuItem = await this.menuService.findOne(+id);
      if (menuItem && menuItem.image) {
        // If there's an image, delete it from the file system
        const imagePath = path.join(__dirname, '..', '..', 'uploads', menuItem.image);
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath); // Delete the image file
        }
      }
      
      // Proceed with deleting the menu item from the DB
      return this.menuService.delete(+id);
    }
  }
  