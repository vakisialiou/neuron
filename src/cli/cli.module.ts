import { StockPredictModule } from './stock/predict/stock-predict.module'
import { StockTrainModule } from './stock/train/stock-train.module'
import { StockLoadModule } from './stock/load/stock-load.module'
import { CoreModule } from '@src/common/core.module'
import { Module } from '@nestjs/common'

@Module({
  imports: [CoreModule, StockPredictModule, StockTrainModule, StockLoadModule],
})
export class CliModule {}
