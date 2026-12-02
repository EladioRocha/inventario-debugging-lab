import { Body, Controller, Get, Headers, Module, Post } from '@nestjs/common';
import { InventoryService } from './inventory.service';

@Controller('inventory')
class InventoryController {
  constructor(private readonly inventory: InventoryService) {}

  @Post('withdrawals')
  withdraw(
    @Headers('idempotency-key') key: string | undefined,
    @Body('quantity') quantity: number,
  ) {
    return this.inventory.withdraw(key, quantity);
  }

  @Get()
  snapshot() {
    return this.inventory.snapshot();
  }
}

@Module({
  controllers: [InventoryController],
  providers: [InventoryService],
})
export class AppModule {}
