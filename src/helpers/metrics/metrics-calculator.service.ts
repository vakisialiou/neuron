// import { Injectable } from '@nestjs/common'
//
// @Injectable()
// export class MetricsCalculatorService {
//   // Вычисляет точность (accuracy)
//   calculateAccuracy(predictions: number[][], targets: number[][]): number {
//     let correct = 0
//     let total = 0
//
//     for (let i = 0; i < predictions.length; i++) {
//       const pred = this.getPredictedClass(predictions[i])
//       const target = this.getTargetClass(targets[i])
//
//       if (pred === target) correct++
//       total++
//     }
//
//     return total > 0 ? correct / total : 0
//   }
//
//   // Вычисляет среднеквадратичную ошибку (MSE)
//   calculateLoss(predictions: number[][], targets: number[][]): number {
//     let totalLoss = 0
//     let totalSamples = 0
//
//     for (let i = 0; i < predictions.length; i++) {
//       for (let j = 0; j < predictions[i].length; j++) {
//         const error = targets[i][j] - predictions[i][j]
//         totalLoss += error * error
//         totalSamples++
//       }
//     }
//
//     return totalSamples > 0 ? totalLoss / totalSamples : 0
//   }
//
//   // Вычисляет precision для бинарной классификации
//   calculatePrecision(
//     predictions: number[][],
//     targets: number[][],
//     positiveClass: number = 1,
//   ): number {
//     let truePositives = 0
//     let falsePositives = 0
//
//     for (let i = 0; i < predictions.length; i++) {
//       const pred = this.getPredictedClass(predictions[i])
//       const target = this.getTargetClass(targets[i])
//
//       if (pred === positiveClass && target === positiveClass) {
//         truePositives++
//       } else if (pred === positiveClass && target !== positiveClass) {
//         falsePositives++
//       }
//     }
//
//     return truePositives + falsePositives > 0 ? truePositives / (truePositives + falsePositives) : 0
//   }
//
//   // Вычисляет recall для бинарной классификации
//   calculateRecall(predictions: number[][], targets: number[][], positiveClass: number = 1): number {
//     let truePositives = 0
//     let falseNegatives = 0
//
//     for (let i = 0; i < predictions.length; i++) {
//       const pred = this.getPredictedClass(predictions[i])
//       const target = this.getTargetClass(targets[i])
//
//       if (pred === positiveClass && target === positiveClass) {
//         truePositives++
//       } else if (pred !== positiveClass && target === positiveClass) {
//         falseNegatives++
//       }
//     }
//
//     return truePositives + falseNegatives > 0 ? truePositives / (truePositives + falseNegatives) : 0
//   }
//
//   // Вычисляет F1-score
//   calculateF1Score(precision: number, recall: number): number {
//     return precision + recall > 0 ? (2 * (precision * recall)) / (precision + recall) : 0
//   }
//
//   // Получает предсказанный класс (индекс максимального значения)
//   private getPredictedClass(prediction: number[]): number {
//     return prediction.indexOf(Math.max(...prediction))
//   }
//
//   // Получает целевой класс (индекс максимального значения)
//   private getTargetClass(target: number[]): number {
//     return target.indexOf(Math.max(...target))
//   }
// }
