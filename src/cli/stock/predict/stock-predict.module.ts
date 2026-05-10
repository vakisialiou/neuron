import { NetworkSupervisedCommonModule, EModelName } from '@src/common/network-supervised'
import { StockPredictCommand } from './stock-predict.command'
import { TrainService } from '@src/cli/stock/train.service'
import { Module, Logger } from '@nestjs/common'

@Module({
  imports: [NetworkSupervisedCommonModule.forRoot(EModelName.STOCK_30D)],
  providers: [Logger, TrainService, StockPredictCommand]
})
export class StockPredictModule {}
