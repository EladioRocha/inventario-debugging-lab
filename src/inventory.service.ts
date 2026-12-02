import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';

export type Movement = {
  id: number;
  key: string;
  quantity: number;
  stock: number;
};

@Injectable()
export class InventoryService {
  private stock = 10;
  private readonly movements: Movement[] = [];

  withdraw(key: string | undefined, quantity: number): Movement {
    if (!key?.trim() || !Number.isInteger(quantity) || quantity < 1) {
      throw new BadRequestException(
        'Se requiere una clave y una cantidad entera positiva',
      );
    }

    if (quantity > this.stock) {
      throw new ConflictException('Stock insuficiente');
    }

    this.stock -= quantity;

    const movement = {
      id: this.movements.length + 1,
      key,
      quantity,
      stock: this.stock,
    };

    this.movements.push(movement);
    return movement;
  }

  snapshot() {
    return { stock: this.stock, movements: this.movements };
  }
}
