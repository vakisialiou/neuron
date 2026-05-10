import { ActivationAbstract } from './activation.abstract'

/**
 * Гиперболический тангенс (Tanh)
 *
 * Что делает: сжимает любое число в диапазон от -1 до 1
 * Диапазон: от -1 до 1
 *
 * Где использовать:
 * - Выходные нейроны для классификации с отрицательными значениями
 * - Скрытые нейроны (но ReLU обычно лучше)
 * - Когда важны отрицательные значения
 */
export class ActivationTanh extends ActivationAbstract {
  func(x: number): number {
    return Math.tanh(x)
  }

  derivative(x: number): number {
    return 1 - Math.tanh(x) ** 2
  }
}
