import { HttpStockCommonModule } from '@src/common/http'
import { StockLoadCommand } from './stock-load.command'
import { Module, Logger } from '@nestjs/common'

@Module({
  imports: [HttpStockCommonModule],
  providers: [Logger, StockLoadCommand]
})
export class StockLoadModule {}
