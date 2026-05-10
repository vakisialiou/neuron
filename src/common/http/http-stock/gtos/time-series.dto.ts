import { IsString, IsArray, ValidateNested, IsIn } from 'class-validator'
import { TimeSeriesItemDto } from './time-series-item.dto'
import { Type, Expose } from 'class-transformer'

export class TimeSeriesMetaDto {
  @Expose()
  @IsString()
  symbol: string

  @Expose()
  @IsString()
  interval: string

  @Expose()
  @IsString()
  currency: string

  @Expose()
  @IsString()
  exchange_timezone: string

  @Expose()
  @IsString()
  exchange: string

  @Expose()
  @IsString()
  mic_code: string

  @Expose()
  @IsString()
  type: string
}

export class TimeSeriesDto {
  @Expose()
  @ValidateNested()
  @Type(() => TimeSeriesMetaDto)
  meta: TimeSeriesMetaDto

  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TimeSeriesItemDto)
  values: TimeSeriesItemDto[]

  @Expose()
  @IsIn(['ok', 'error'])
  status: string
}
