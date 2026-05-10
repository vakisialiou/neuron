import { LoggerCommonService } from '@src/common/logger'
import { HttpCoreService } from '../http.core.service'
import { TimeSeriesDto } from './gtos/time-series.dto'
import { Injectable, Inject } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import { IHttpClientOptions } from '../interface'
import { IQueryTimeSeries } from './interface'
import { PROVIDER_STOCK } from './provider'
import { HttpService } from '@nestjs/axios'

@Injectable()
export class HttpStockCommonService extends HttpCoreService {

  constructor(
    @Inject(PROVIDER_STOCK) config: IHttpClientOptions,
    logger: LoggerCommonService,
    http: HttpService,
  ) {
    super(config, http, logger)
    logger.setContext(HttpStockCommonService.name)
  }

  public async timeSeries(query: IQueryTimeSeries) {
    const data = await this.get(this.generatePath('/time_series', {
      ...query,
      apikey: this.config.token
    }))
    return plainToInstance(TimeSeriesDto, data, { excludeExtraneousValues: true })
  }
}
