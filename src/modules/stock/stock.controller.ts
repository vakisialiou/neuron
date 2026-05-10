import { NetworkSupervisedCommonService } from '../../common/network-supervised'
import { Controller, Post, Body, ValidationPipe } from '@nestjs/common'
import { ApiPredictionDto } from './api-prediction.dto'

@Controller('stock')
export class StockController {
  constructor(private readonly nn: NetworkSupervisedCommonService) {}

  @Post('predict')
  async predictStockPrice(@Body(new ValidationPipe()) predictionDto: ApiPredictionDto) {
    const inputs = predictionDto.data
    return this.nn.getInstance().predict(inputs)
  }
}
