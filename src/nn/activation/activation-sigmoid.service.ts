import { ActivationAbstract } from './activation.abstract'

/**
 * Сигмоидная функция активации
 *
 * Что делает: сжимает любое число в диапазон от 0 до 1
 * Диапазон: от 0 до 1
 *
 * Где использовать:
 * - Выходные нейроны для бинарной классификации (да/нет)
 * - Когда нужна вероятность (0 = точно нет, 1 = точно да)
 * - Скрытые нейроны (но ReLU обычно лучше)
 */
export class ActivationSigmoid extends ActivationAbstract {
  func(x: number): number {
    return 1 / (1 + Math.exp(-x))
  }

  derivative(x: number): number {
    const sigmoid = this.func(x)
    return sigmoid * (1 - sigmoid)
  }
}
