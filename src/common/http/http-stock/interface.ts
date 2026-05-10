import { EHttpStockInterval } from '@src/common/http/http-stock/enum'

export interface IQueryTimeSeries {
  symbol: string
  timezone: string
  interval: EHttpStockInterval
  start_date?: string
  end_date?: string
}
