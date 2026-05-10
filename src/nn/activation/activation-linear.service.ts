import { ActivationAbstract } from './activation.abstract'

/**
 * Линейная функция активации
 *
 * Что делает: просто возвращает входное значение без изменений
 * Диапазон: любые числа (-∞ до +∞)
 *
 * Где использовать:
 * - Выходные нейроны для регрессии (предсказание чисел)
 * - Когда нужны неограниченные значения
 */
export class ActivationLinear extends ActivationAbstract {
  func(x: number): number {
    return x
  }

  derivative(x: number): number {
    return 1
  }
}
