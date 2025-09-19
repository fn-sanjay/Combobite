// src/modules/menu/menu.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MenuItem } from './entities/menu-item.entity';
import { CreateMenuItemDto } from './dto/create-menu-item.dto';
import { UpdateMenuItemDto } from './dto/update-menu-item.dto';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(MenuItem)
    private readonly menuRepo: Repository<MenuItem>,
  ) {}

  async create(dto: CreateMenuItemDto): Promise<MenuItem> {
    const newItem = this.menuRepo.create(dto);
    return await this.menuRepo.save(newItem);
  }

  async findAll(): Promise<MenuItem[]> {
    return await this.menuRepo.find();
  }

  async findOne(id: number): Promise<MenuItem> {
    const item = await this.menuRepo.findOne({ where: { id } });
    if (!item) throw new NotFoundException('Menu item not found');
    return item;
  }

  async update(id: number, dto: UpdateMenuItemDto): Promise<MenuItem> {
    const item = await this.findOne(id);
    Object.assign(item, dto);
    return await this.menuRepo.save(item);
  }

  async delete(id: number): Promise<{ message: string }> {
    const item = await this.findOne(id);
    await this.menuRepo.remove(item);
    return { message: 'Item deleted successfully' };
  }
}
