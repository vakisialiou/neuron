import dayjs, { ManipulateType } from 'dayjs'
import utc from 'dayjs/plugin/utc'

dayjs.extend(utc)

type DateType = dayjs.Dayjs | DateTimeUtil | string | Date

export class DateTimeUtil {
  private date: dayjs.Dayjs

  constructor(date?: DateType) {
    if (date instanceof DateTimeUtil) {
      this.date = dayjs(date.get())
    } else {
      this.date = dayjs(date)
    }
  }

  get() {
    return this.date
  }

  utc(): DateTimeUtil {
    this.date = this.date.utc()
    return this
  }

  toISOString(): string {
    return this.date.toISOString()
  }

  toDate(): Date {
    return this.date.toDate()
  }

  startOfDay(): DateTimeUtil {
    this.date = this.date.startOf('day')
    return this
  }

  endOfDay(): DateTimeUtil {
    this.date = this.date.endOf('day')
    return this
  }

  subMinutes(minutes: number): DateTimeUtil {
    this.date = this.date.subtract(minutes, 'minute')
    return this
  }

  add(amount: number, unit: ManipulateType): DateTimeUtil {
    this.date = this.date.add(amount, unit)
    return this
  }

  addMinutes(minutes: number): DateTimeUtil {
    return this.add(minutes, 'minute')
  }

  subHours(hours: number): DateTimeUtil {
    this.date = this.date.subtract(hours, 'hour')
    return this
  }

  addHours(hours: number): DateTimeUtil {
    this.date = this.date.add(hours, 'hour')
    return this
  }

  subDays(days: number): DateTimeUtil {
    this.date = this.date.subtract(days, 'day')
    return this
  }

  addDays(days: number): DateTimeUtil {
    this.date = this.date.add(days, 'day')
    return this
  }

  endOf(unit: ManipulateType): DateTimeUtil {
    this.date = this.date.endOf(unit)
    return this
  }

  startOf(unit: ManipulateType): DateTimeUtil {
    this.date = this.date.startOf(unit)
    return this
  }

  isAfter(date: DateType, unit?: dayjs.OpUnitType): boolean {
    return this.date.isAfter(date instanceof DateTimeUtil ? date.get() : date, unit)
  }

  isBefore(date: DateType, unit?: dayjs.OpUnitType): boolean {
    return this.date.isBefore(date instanceof DateTimeUtil ? date.get() : date, unit)
  }

  isSame(date: DateType, unit?: dayjs.OpUnitType): boolean {
    return this.date.isSame(date instanceof DateTimeUtil ? date.get() : date, unit)
  }

  format(format: string): string {
    return this.date.format(format)
  }

  isValid(): boolean {
    return this.date.isValid()
  }

  static parseDateAsUtc(dateString: string): dayjs.Dayjs {
    try {
      const date = dayjs.utc(dateString + 'T00:00:00Z')

      if (!date.isValid()) {
        throw new Error(`Invalid date format: ${dateString}`)
      }

      return date
    } catch {
      throw new Error(`Failed to parse date as UTC: ${dateString}.`)
    }
  }

  static formatPeriod(date: DateType, unit: 'week' | 'month'): string {
    const d = new DateTimeUtil(date)

    if (unit === 'month') {
      return d.format('YYYYMM')
    } else {
      const weekOfMonth = Math.ceil(d.get().date() / 7)
      return d.format('YYYYMM') + weekOfMonth
    }
  }

  static splitDateRange(
    startDate: DateType,
    endDate: DateType,
    unit: 'week' | 'month',
  ): { start: string; end: string }[] {
    const dates: { start: string; end: string }[] = []
    let current = new DateTimeUtil(startDate).utc().startOf('day')
    if (!current.isValid()) {
      throw new Error(`Invalid start date.`)
    }

    const finalDate = new DateTimeUtil(endDate).utc().endOf('day')
    if (!finalDate.isValid()) {
      throw new Error(`Invalid end date.`)
    }

    while (current.isBefore(finalDate)) {
      const start = new DateTimeUtil(current).utc()
      const end = new DateTimeUtil(start).utc().startOf(unit).endOf(unit).endOf('day')

      if (end.isAfter(finalDate)) {
        dates.push({ start: start.toISOString(), end: finalDate.toISOString() })
      } else {
        dates.push({ start: start.toISOString(), end: end.toISOString() })
      }

      current = new DateTimeUtil(end).utc().add(1, 'millisecond')
    }

    return dates
  }
}
