import { IsInt, IsPositive } from 'class-validator';

export class AddToCartDto {
  @IsInt()
  menuItemId: number;

  @IsInt()
  @IsPositive()
  quantity: number;
}
