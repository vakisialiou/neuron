import { HttpStockCommonService, EHttpStockInterval } from '@src/common/http'
import { TimeSeriesItemDto } from '@src/common/http/http-stock/gtos/time-series-item.dto'
import { Command, CommandRunner, Option } from 'nest-commander'
import {CSVUtil, DateTimeUtil, NumUtil} from '@src/utils'
import { Logger } from '@nestjs/common'
import * as fs from 'fs/promises'
import * as path from 'path'

interface IOptions {
  symbol: string
  fileName: string
  dateFrom: string
  dateTo: string
}

@Command({
  name: 'stock-load',
  description: 'Starts load data from Stock.'
})
export class StockLoadCommand extends CommandRunner {
  constructor(
    private readonly stock: HttpStockCommonService,
    private readonly logger: Logger,
  ) {
    super()
  }

  @Option({
    flags: '-s, --symbol [string]',
    description: 'Stock symbol (DOCN, GTLB, ...).',
    required: true
  })
  parseSymbol(val: string): string {
    return val
  }

  @Option({
    flags: '-fn, --fileName [string]',
    description: 'File name saved result.',
    required: true
  })
  parseFileName(val: string): string {
    return val
  }

  @Option({
    flags: '-df, --dateFrom [string]',
    description: 'Date From (2026-05-01 2020:52:00).',
    required: true
  })
  parseDateFrom(val: string): string {
    return val
  }

  @Option({
    flags: '-dt, --dateTo [string]',
    description: 'Date To (2026-05-01 2020:52:00).',
    required: true
  })
  parseDateTo(val: string): string {
    return val
  }

  async run(_passedParam: string[], options: IOptions): Promise<void> {
    this.logger.log(`🚀 Начинаем загрузку данных "${options.symbol}"...`)

    const date = new DateTimeUtil(options.dateTo)

    const baseDir = path.join(process.cwd(), 'tmp')
    await fs.mkdir(baseDir, { recursive: true })

    const fileName = `${options.fileName}-${options.dateFrom}:${options.dateTo}`
    const resFilePath = path.join(baseDir, `${fileName}.csv`)
    const tmpFilePath = path.join(baseDir, `${fileName}.tmp.json`)

    if (!await this.exists(tmpFilePath)) {
      await fs.writeFile(tmpFilePath, JSON.stringify({}), { encoding: 'utf-8' })
    }

    const res = await fs.readFile(tmpFilePath, { encoding: 'utf-8' })
    const tmp: any = JSON.parse(res)

    try {
      let i = 0
      while (date.isAfter(options.dateFrom)) {
        const startDate = new DateTimeUtil(date).subDays(5).startOfDay().format('YYYY-MM-DD HH:mm:ss')
        const endDate = new DateTimeUtil(date).endOfDay().format('YYYY-MM-DD HH:mm:ss')

        try {
          const res = await this.stock.timeSeries({
            interval: EHttpStockInterval.ONE_MIN,
            symbol: options.symbol,
            start_date: startDate,
            end_date: endDate,
            timezone: 'utc'
          })

          date.subDays(5)

          if (res.status === 'error') {
            continue
          }

          for (let item of res.values) {
            tmp[item.datetime] = {
              datetime: item.datetime,
              open: Number(item.open),
              high: Number(item.high),
              low: Number(item.low),
              close: Number(item.close),
              volume: Number(item.volume),
            }
          }

          await fs.writeFile(tmpFilePath, JSON.stringify(tmp), { encoding: 'utf-8' })

          const values = Object.values(tmp).sort((a: { datetime: string } , b: { datetime: string }) => {
            return a.datetime < b.datetime ? -1 : 1
          })
          const csv = CSVUtil.format(values)
          await fs.writeFile(resFilePath, csv, { encoding: 'utf-8' })
        } catch (e) {
          this.logger.error(e)
          return
        }

        await this.sleep(10000)
        i++
      }

      this.logger.log(resFilePath)
    } catch (error) {
      this.logger.error(error)
      throw error
    }
  }

  sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  async exists(filePath: string): Promise<boolean> {
    try {
      await fs.access(filePath)
      return true
    } catch (error) {
      return false
    }
  }
}
