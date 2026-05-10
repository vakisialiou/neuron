import { ActivationOutputAbstract } from './activation-output.abstract'

/**
 * Softmax функция активации
 *
 * Что делает: превращает числа в вероятности (сумма = 1)
 * Диапазон: от 0 до 1, сумма всех выходов = 1
 *
 * Где использовать:
 * - ТОЛЬКО в выходных нейронах для многоклассовой классификации
 * - Когда нужно выбрать один класс из нескольких
 * - Каждый выход = вероятность принадлежности к классу
 */
export class ActivationOutputSoftmax extends ActivationOutputAbstract {
  func(outputs: number[]): number[] {
    const maxOutput = Math.max(...outputs)
    const expOutputs = outputs.map((output) => Math.exp(output - maxOutput))
    const sumExpOutputs = expOutputs.reduce((sum, exp) => sum + exp, 0)
    return expOutputs.map((exp) => exp / sumExpOutputs)
  }
}
