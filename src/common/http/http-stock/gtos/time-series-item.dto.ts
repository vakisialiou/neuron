import { IsDateString, IsNumberString } from 'class-validator'
import { Expose } from 'class-transformer'

export class TimeSeriesItemDto {
  @Expose()
  @IsDateString()
  datetime: string

  @Expose()
  @IsNumberString()
  open: string

  @Expose()
  @IsNumberString()
  high: string

  @Expose()
  @IsNumberString()
  low: string

  @Expose()
  @IsNumberString()
  close: string

  @Expose()
  @IsNumberString()
  volume: string
}
