import { NetworkSupervisedCommonService } from '@src/common/network-supervised'
import { Command, CommandRunner, Option } from 'nest-commander'
import { TrainService } from '@src/cli/stock/train.service'
import { Logger } from '@nestjs/common'
import { ArrUtil } from '@src/utils'

interface IOptions {
  epochs: number
  symbol: string
}

@Command({
  name: 'stock-train',
  description: 'Starts train Neural Network Stock.'
})
export class StockTrainCommand extends CommandRunner {
  constructor(
    private readonly nn: NetworkSupervisedCommonService,
    private readonly train: TrainService,
    private readonly logger: Logger,
  ) {
    super()
  }

  @Option({
    flags: '-e, --epochs [number]',
    description: 'Epochs amount.',
    defaultValue: 5,
    required: true
  })
  parseBatchSize(val: string): number {
    return Number(val)
  }

  @Option({
    flags: '-s, --symbol [string]',
    description: 'Stock symbol (DOCN, GTLB, ...).',
    required: true
  })
  parseSymbol(val: string): string {
    return val
  }

  async run(_passedParam: string[], options: IOptions): Promise<void> {
    this.logger.log(`🚀 Начинаем обучение модели акций на ${options.epochs} эпохах...`)

    const items = await this.train.readData('train-2021-06-01:2024-12-31.csv')
    const range = this.train.rangeData(items)
    const res = this.train.sliceData(items, 0, 1000)
    const train = this.train.prepareData(res, range)

    try {

      await this.nn.loadModelSnapshot()
      this.nn.init()

      const nnInstance = this.nn.getInstance()
      nnInstance
        .on('epoch-start', ({ epoch }: { epoch: number }) => {
          console.log(`${epoch}: epoch-start`)
        })
        .on('chunk-start', ({ epoch, chunk }: { epoch: number, chunk: number }) => {
          console.log(`${epoch}:${chunk}: chunk-start`)
        })
        .on('train-end', () => {
          console.log('train-end')
        })

      await nnInstance
        .train(options.epochs, ArrUtil.chunk(train, 100), async (chunks) => {
          await this.nn.saveModelSnapshot()
          return ArrUtil.shuffle(chunks)
        })

      this.logger.log(`\n✅ Обучение завершено. Модель успешно сохранена по пути: /stest/path`)
    } catch (error) {
      this.logger.error('❌ Произошла ошибка во время обучения:', error)
      throw error
    }
  }
}
