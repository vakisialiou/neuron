export class CSVUtil {
  static parse(csvContent: string): unknown[] {
    const lines = csvContent.split('\n').filter((line: string) => line.trim() !== '')
    const headers = lines[0].split(',')
      .map((header: string) => header.trim().replace(/^"|"$/g, ''))

    return lines.slice(1).map((line: string) => {
      const values = CSVUtil.parseLine(line)
      const row: Record<string, string> = {}
      headers.forEach((header: string, index: number) => {
        row[header] = values[index] || ''
      })
      return row
    })
  }

  static parseLine(line: string): string[] {
    const values: string[] = []
    let current = ''
    let inQuotes = false

    for (let i = 0; i < line.length; i++) {
      const char = line[i]

      if (char === '"') {
        inQuotes = !inQuotes
      } else if (char === ',' && !inQuotes) {
        values.push(current.trim())
        current = ''
      } else {
        current += char
      }
    }

    // Добавляем последнее значение
    values.push(current.trim())

    // Убираем кавычки из значений
    return values.map((value: string) => value.replace(/^"|"$/g, ''))
  }

  /**
   * Извлекает заголовки (ключи) из первого объекта массива.
   * @param data - массив объектов
   * @returns массив строк с названиями заголовков
   */
  static extractHeaders(data: unknown[]): string[] {
    return Object.keys(data[0] || {})
  }

  /**
   * Преобразует массив заголовков в CSV-строку с экранированием
   * @param headers - массив названий заголовков
   * @returns CSV-строка заголовков, разделенных запятыми
   * @example formatHeaders(['name', 'age']) // '"name","age"'
   */
  static formatHeaders(headers: string[]): string {
    return headers.map((h: string) => `"${h}"`).join(',')
  }

  /**
   * Экранирует значение для безопасного использования в CSV
   * - null/undefined преобразуются в пустую строку
   * - объекты и массивы сериализуются в JSON
   * - двойные кавычки экранируются удвоением ("")
   *
   * @param value - значение любого типа
   * @returns экранированная строка, обернутая в кавычки
   * @example escapeValue('hello "world"') // '"hello ""world"""'
   */
  static escapeValue(value: unknown): string {
    if (value === null || value === undefined) {
      return '""'
    }
    if (typeof value === 'object') {
      value = JSON.stringify(value)
    }
    const escaped = String(value).replace(/"/g, '""')
    return `"${escaped}"`
  }

  /**
   * Преобразует один объект в CSV-строку (одна строка данных)
   * @param item - объект с данными
   * @param headers - массив названий полей в нужном порядке
   * @returns CSV-строка со значениями, разделенными запятыми
   */
  static formatRow(item: unknown, headers: string[]): string {
    const row = headers.map((header: string) => {
      const value = (item as Record<string, unknown>)[header]
      return this.escapeValue(value)
    })
    return row.join(',')
  }

  /**
   * Преобразует массив объектов в полную CSV-строку
   * @param data - массив объектов для конвертации
   * @param includeHeaders - включать ли строку заголовков (по умолчанию true)
   * @returns многострочная CSV-строка с данными
   * @example
   * format([{name: 'John', age: 30}], true)
   * // '"name","age"\n"John","30"'
   * format([{name: 'John', age: 30}], false)
   * // '"John","30"'
   */
  static format(data: unknown[], includeHeaders: boolean = true): string {
    if (data.length === 0) {
      return ''
    }

    const headers = this.extractHeaders(data)
    const result: string[] = []

    if (includeHeaders) {
      result.push(this.formatHeaders(headers))
    }

    for (const item of data) {
      result.push(this.formatRow(item, headers))
    }

    return result.join('\n')
  }
}
