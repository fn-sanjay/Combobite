import {
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    Min,
    MaxLength,
  } from 'class-validator';
  
  export class CreateMenuItemDto {
    @IsString()
    @IsNotEmpty({ message: 'Name is required' })
    @MaxLength(100, { message: 'Name must be under 100 characters' })
    name: string;
  
    @IsNumber({}, { message: 'Price must be a number' })
    @Min(0, { message: 'Price cannot be negative' })
    price: number;
  
    @IsString()
    @IsOptional()
    @MaxLength(255, { message: 'Description too long' })
    description?: string;
  
    @IsString()
    @IsOptional()
    image?: string; // this will hold the filename after upload
  }
  