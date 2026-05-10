import { ActivationOutputAbstract } from './activation-output.abstract'

/**
 * Линейная функция активации
 *
 * Что делает: возвращает входные значения без изменений
 * Диапазон: от -∞ до +∞ (без ограничений)
 *
 * Где использовать:
 * - В выходных нейронах для задач регрессии
 * - Когда нужны неограниченные числовые значения
 * - Для предсказания непрерывных величин (цена, температура и т.д.)
 * - НЕ подходит для классификации (нет ограничений на выходы)
 */
export class ActivationOutputLinear extends ActivationOutputAbstract {
  func(outputs: number[]): number[] {
    return outputs
  }
}
