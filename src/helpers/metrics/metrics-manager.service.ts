// import { MetricsCalculatorService } from './metrics-calculator.service'
// import { Injectable } from '@nestjs/common'
//
// export interface IMetrics {
//   accuracy: number
//   loss: number
//   precision: number
//   recall: number
//   f1Score: number
// }
//
// export interface ITrainingMetrics {
//   epoch: number
//   epochTime: number
//   trainLoss: number
//   trainAccuracy: number
//   validationLoss?: number
//   validationAccuracy?: number
// }
//
// export interface IMetricsManagerService {
//   trainingHistory: ITrainingMetrics[]
//   currentEpochPredictions: number[][]
//   currentEpochTargets: number[][]
// }
//
// @Injectable()
// export class MetricsManagerService implements IMetricsManagerService {
//   trainingHistory: ITrainingMetrics[] = []
//   currentEpochPredictions: number[][] = []
//   currentEpochTargets: number[][] = []
//   currentEpochTimestamp: number
//
//   private enabled = false
//   private calculator = new MetricsCalculatorService()
//
//   setEnabled(enabled: boolean): this {
//     this.enabled = enabled
//     return this
//   }
//
//   isEnabled(): boolean {
//     return this.enabled
//   }
//
//   // Начать новую эпоху
//   startEpoch(): this {
//     this.currentEpochTimestamp = Date.now()
//     this.currentEpochPredictions = []
//     this.currentEpochTargets = []
//     return this
//   }
//
//   // Добавить предсказание и цель
//   addPrediction(prediction: number[], target: number[]): this {
//     this.currentEpochPredictions.push([...prediction])
//     this.currentEpochTargets.push([...target])
//     return this
//   }
//
//   getEpochNum(): number {
//     return this.trainingHistory.length
//   }
//
//   getEpoch(index: number): ITrainingMetrics {
//     return this.trainingHistory[index]
//   }
//
//   getLastEpoch(): ITrainingMetrics {
//     return this.trainingHistory[this.trainingHistory.length - 1]
//   }
//
//   // Завершить эпоху и сохранить метрики
//   endEpoch(): ITrainingMetrics {
//     const metrics: ITrainingMetrics = {
//       epoch: this.getEpochNum(),
//       epochTime: Date.now() - this.currentEpochTimestamp,
//       trainLoss: this.calculator.calculateLoss(
//         this.currentEpochPredictions,
//         this.currentEpochTargets,
//       ),
//       trainAccuracy: this.calculator.calculateAccuracy(
//         this.currentEpochPredictions,
//         this.currentEpochTargets,
//       ),
//     }
//
//     this.trainingHistory.push(metrics)
//     return metrics
//   }
//
//   // Получить текущую точность
//   getAccuracy(): number {
//     return this.calculator.calculateAccuracy(this.currentEpochPredictions, this.currentEpochTargets)
//   }
//
//   // Получить текущую ошибку
//   getLoss(): number {
//     return this.calculator.calculateLoss(this.currentEpochPredictions, this.currentEpochTargets)
//   }
//
//   // Получить полные метрики
//   getMetrics(): IMetrics {
//     const precision = this.calculator.calculatePrecision(
//       this.currentEpochPredictions,
//       this.currentEpochTargets,
//     )
//     const recall = this.calculator.calculateRecall(
//       this.currentEpochPredictions,
//       this.currentEpochTargets,
//     )
//
//     return {
//       accuracy: this.getAccuracy(),
//       loss: this.getLoss(),
//       precision,
//       recall,
//       f1Score: this.calculator.calculateF1Score(precision, recall),
//     }
//   }
//
//   // Получить историю обучения
//   getTrainingHistory(): ITrainingMetrics[] {
//     return [...this.trainingHistory]
//   }
//
//   // Сбросить все метрики
//   reset(): this {
//     this.trainingHistory = []
//     this.currentEpochPredictions = []
//     this.currentEpochTargets = []
//     return this
//   }
//
//   // Получить текущие данные для внешних вычислений
//   getCurrentData(): {
//     predictions: number[][]
//     targets: number[][]
//   } {
//     return {
//       predictions: [...this.currentEpochPredictions],
//       targets: [...this.currentEpochTargets],
//     }
//   }
//
//   // Проверить, есть ли данные для вычисления метрик
//   hasData(): boolean {
//     return this.currentEpochPredictions.length > 0
//   }
//
//   // Получить количество примеров в текущей эпохе
//   getCurrentEpochSize(): number {
//     return this.currentEpochPredictions.length
//   }
//
//   serialize(): IMetricsManagerService {
//     return {
//       trainingHistory: this.trainingHistory.map((item) => ({ ...item })),
//       currentEpochTargets: this.currentEpochTargets.map((arr) => [...arr]),
//       currentEpochPredictions: this.currentEpochPredictions.map((arr) => [...arr]),
//     }
//   }
//
//   deserialize(data: IMetricsManagerService): this {
//     this.trainingHistory = data.trainingHistory.map((item) => ({ ...item }))
//     this.currentEpochTargets = data.currentEpochTargets.map((arr) => [...arr])
//     this.currentEpochPredictions = data.currentEpochPredictions.map((arr) => [...arr])
//     return this
//   }
// }
