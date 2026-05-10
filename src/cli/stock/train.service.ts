import { ITrainRange, ITrainRawData, TTrainData } from './types'
import { CSVUtil, NumUtil } from '@src/utils'
import { Injectable } from '@nestjs/common'
import * as fs from 'fs/promises'
import * as path from 'path'

@Injectable()
export class TrainService {
  constructor() {}

  private getBaseDir() {
    return path.join(process.cwd(), 'tmp')
  }

  private getFilePath(fileName: string) {
    return path.join(this.getBaseDir(), fileName)
  }

  public async readData(fileName: string): Promise<ITrainRawData> {
    const filePath = this.getFilePath(fileName)
    const csv = await fs.readFile(filePath, { encoding: 'utf8' })
    return CSVUtil.parse(csv) as ITrainRawData
  }

  public sliceData(items: ITrainRawData, start: number, end: number) {
    return [...items].slice(start, end)
  }

  public rangeData(items: ITrainRawData): ITrainRange {
    return [...items].reduce<ITrainRange>((acc: ITrainRange, item) => {
      acc.min.open = Math.min(acc.min.open, parseFloat(item.open))
      acc.min.high = Math.min(acc.min.high, parseFloat(item.high))
      acc.min.low = Math.min(acc.min.low, parseFloat(item.low))
      acc.min.close = Math.min(acc.min.close, parseFloat(item.close))
      acc.min.volume = Math.min(acc.min.volume, parseFloat(item.volume))

      acc.max.open = Math.max(acc.max.open, parseFloat(item.open))
      acc.max.high = Math.max(acc.max.high, parseFloat(item.high))
      acc.max.low = Math.max(acc.max.low, parseFloat(item.low))
      acc.max.close = Math.max(acc.max.close, parseFloat(item.close))
      acc.max.volume = Math.max(acc.max.volume, parseFloat(item.volume))

      return acc
    }, {
      min: { open: Infinity, high: Infinity, low: Infinity, close: Infinity, volume: Infinity },
      max: { open: -Infinity, high: -Infinity, low: -Infinity, close: -Infinity, volume: -Infinity }
    })
  }

  public prepareData(items: ITrainRawData, range: ITrainRange): TTrainData {
    const win = 120
    const train: TTrainData = []

    for (let i = 0; i < items.length; i++) {
      const nextIndex = i + win
      const next = items[nextIndex]
      if (!next) {
        break
      }

      const nextOpen = NumUtil.normalize(Number(next.open), 0, 100)
      const lastIndex = i + win - 1
      const last = items[lastIndex]

      const lastOpen = NumUtil.normalize(Number(last.open), 0, 100)
      train[i] = {
        inputs: [],
        targets: [
          // Выросла цена 1
          nextOpen > lastOpen ? 1 : 0,
          // Не выросла цена -1
          nextOpen > lastOpen ? 0 : 1
        ],
      }

      for (let a = 0; a < win; a++) {
        const item = items[i + a]

        train[i].inputs.push(
          NumUtil.normalize(Number(item.open), range.min.open, range.max.open),
          NumUtil.normalize(Number(item.high), range.min.open, range.max.high),
          NumUtil.normalize(Number(item.low), range.min.low, range.max.low),
          NumUtil.normalize(Number(item.close), range.min.close, range.max.close),
          NumUtil.normalize(Number(item.volume), range.min.volume, range.max.volume),
        )
      }
    }

    return train
  }
}
