import { HttpStockCommonModule } from './http-stock'
import { Module } from '@nestjs/common'

@Module({
  imports: [HttpStockCommonModule],
  exports: [HttpStockCommonModule],
})
export class HttpCoreModule {}
