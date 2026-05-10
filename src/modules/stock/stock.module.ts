import { NetworkSupervisedCommonModule, EModelName } from '../../common/network-supervised'
import { StockController } from './stock.controller'
import { Module } from '@nestjs/common'

@Module({
  imports: [NetworkSupervisedCommonModule.forRoot(EModelName.STOCK_30D)],
  controllers: [StockController]
})
export class StockModule {}
