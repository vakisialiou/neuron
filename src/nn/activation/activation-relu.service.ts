import { ActivationAbstract } from './activation.abstract'

/**
 * Rectified Linear Unit (ReLU)
 *
 * Что делает: отрицательные числа превращает в 0, положительные оставляет как есть
 * Диапазон: от 0 до +∞
 *
 * Где использовать:
 * - В основном в скрытых нейронах (лучше всего работает)
 * - Редко в выходных нейронах
 * - Когда нужны только положительные значения
 */
export class ActivationReLU extends ActivationAbstract {
  func(x: number): number {
    return Math.max(0, x)
  }

  derivative(x: number): number {
    return x > 0 ? 1 : 0
  }
}
