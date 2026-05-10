// export interface ILearningRateHelperOptions {
//   initialRate: number
//   // во сколько раз уменьшать (например, 0.5)
//   factor: number
//   // сколько эпох ждать без улучшения
//   patience: number
//   // минимальный learning rate
//   minRate: number
// }
//
// export class LearningRateHelperService {
//   private bestMetric: number = Infinity
//   private epochsSinceImprovement: number = 0
//   private currentRate: number
//   private options: ILearningRateHelperOptions
//
//   constructor(options: ILearningRateHelperOptions) {
//     this.options = options
//     this.currentRate = options.initialRate
//   }
//
//   // Вызывайте после каждой эпохи
//   step(currentMetric: number): number {
//     if (currentMetric < this.bestMetric) {
//       this.bestMetric = currentMetric
//       this.epochsSinceImprovement = 0
//     } else {
//       this.epochsSinceImprovement++
//       if (this.epochsSinceImprovement >= this.options.patience) {
//         this.currentRate = Math.max(this.currentRate * this.options.factor, this.options.minRate)
//         this.epochsSinceImprovement = 0
//       }
//     }
//     return this.currentRate
//   }
//
//   getLearningRate(): number {
//     return this.currentRate
//   }
// }
