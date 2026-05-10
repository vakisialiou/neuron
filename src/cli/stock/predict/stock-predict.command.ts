import { NetworkSupervisedCommonService } from '../../../common/network-supervised'
import {TrainService} from '@src/cli/stock/train.service'
import { Command, CommandRunner } from 'nest-commander'
import { Logger } from '@nestjs/common'

interface IOptions {
  epochs: number
  symbol: string
}

@Command({
  name: 'stock-predict',
  description: 'Starts train Neural Network Stock.'
})
export class StockPredictCommand extends CommandRunner {
  constructor(
    private readonly nn: NetworkSupervisedCommonService,
    private readonly train: TrainService,
    private readonly logger: Logger,
  ) {
    super()
  }

  async run(passedParam: string[], options: IOptions): Promise<void> {
    this.logger.log(`🚀 Начинаем ...`)

    const items = await this.train.readData('train-2021-06-01:2024-12-31.csv')
    const range = this.train.rangeData(items)
    const res = this.train.sliceData(items, 1000, 2000)
    const test = this.train.prepareData(res, range).slice(0, 3)

    try {

      await this.nn.loadModelSnapshot()

      for (let item of test) {
        const outputs = this.nn.getInstance().predict(item.inputs)
        console.log({
          outputs,
          targets: item.targets
        })
      }
      // this.nn.getInstance().predict([])


      this.logger.log(`\n✅ Обучение завершено. Модель успешно сохранена по пути: /stest/path`)
    } catch (error) {
      this.logger.error('❌ Произошла ошибка во время обучения:', error)
      throw error
    }
  }
}
