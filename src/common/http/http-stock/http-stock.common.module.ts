import { HttpStockCommonService } from './http-stock.common.service'
import { LoggerCommonModule } from '@src/common/logger'
import { ConfigCommonModule } from '@src/common/config'
import { PROVIDER_STOCK } from './provider'
import { HttpModule } from '@nestjs/axios'
import { Module } from '@nestjs/common'

@Module({
  imports: [HttpModule, ConfigCommonModule, LoggerCommonModule],
  providers: [
    HttpStockCommonService,
    {
      provide: PROVIDER_STOCK,
      useValue: {
        url: process.env.SERVICE_STOCK_URL || '',
        token: process.env.SERVICE_STOCK_TOKEN || '',
      },
    },
  ],
  exports: [HttpStockCommonService],
})
export class HttpStockCommonModule {}
