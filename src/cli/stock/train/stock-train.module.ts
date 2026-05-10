import { NetworkSupervisedCommonModule, EModelName } from '@src/common/network-supervised'
import { TrainService } from '@src/cli/stock/train.service'
import { StockTrainCommand } from './stock-train.command'
import { Module, Logger } from '@nestjs/common'

@Module({
  imports: [NetworkSupervisedCommonModule.forRoot(EModelName.STOCK_30D)],
  providers: [Logger, StockTrainCommand, TrainService]
})
export class StockTrainModule {}
