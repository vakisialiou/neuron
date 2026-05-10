// import { MetricsManagerService, ITrainingMetrics } from './metrics/metrics-manager.service'
// import { Injectable } from '@nestjs/common'
//
// export interface IMetricsQuality {
//   loss: {
//     value: number
//     quality: 'excellent' | 'good' | 'fair' | 'poor'
//     description: string
//   }
//   accuracy: {
//     value: number
//     quality: 'excellent' | 'good' | 'fair' | 'poor'
//     description: string
//   }
//   overall: {
//     quality: 'excellent' | 'good' | 'fair' | 'poor'
//     description: string
//     recommendations: string[]
//   }
// }
//
// export interface ITrainingAnalysis {
//   isConverging: boolean
//   isOverfitting: boolean
//   isUnderfitting: boolean
//   bestEpoch: number
//   recommendations: string[]
// }
//
// @Injectable()
// export class MetricsHelperService {
//   // Оценить качество текущих метрик
//   evaluateMetrics(metricsManager: MetricsManagerService): IMetricsQuality {
//     const metrics = metricsManager.getMetrics()
//
//     const lossQuality = this.evaluateLoss(metrics.loss)
//     const accuracyQuality = this.evaluateAccuracy(metrics.accuracy)
//     const overallQuality = this.evaluateOverall(lossQuality, accuracyQuality)
//
//     return {
//       loss: lossQuality,
//       accuracy: accuracyQuality,
//       overall: overallQuality,
//     }
//   }
//
//   // Оценить качество обучения на основе истории
//   analyzeTraining(metricsManager: MetricsManagerService): ITrainingAnalysis {
//     const history = metricsManager.getTrainingHistory()
//
//     if (history.length < 2) {
//       return {
//         isConverging: false,
//         isOverfitting: false,
//         isUnderfitting: false,
//         bestEpoch: 0,
//         recommendations: ['Недостаточно данных для анализа. Нужно минимум 2 эпохи.'],
//       }
//     }
//
//     const isConverging = this.checkConvergence(history)
//     const isOverfitting = this.checkOverfitting(history)
//     const isUnderfitting = this.checkUnderfitting(history)
//     const bestEpoch = this.findBestEpoch(history)
//     const recommendations = this.generateRecommendations(
//       history,
//       isConverging,
//       isOverfitting,
//       isUnderfitting,
//     )
//
//     return {
//       isConverging,
//       isOverfitting,
//       isUnderfitting,
//       bestEpoch,
//       recommendations,
//     }
//   }
//
//   // Получить текстовый отчет о качестве
//   generateReport(metricsManager: MetricsManagerService): string {
//     const epoch = metricsManager.getLastEpoch()
//     const quality = this.evaluateMetrics(metricsManager)
//     const analysis = this.analyzeTraining(metricsManager)
//
//     let report = '\n'
//     report += '-'.repeat(32) + '\n'
//     report += `ОТЧЕТ О КАЧЕСТВЕ МОДЕЛИ (${epoch.epoch})\n`
//     report += '-'.repeat(32) + '\n'
//
//     // Текущие метрики
//     const metrics = metricsManager.getMetrics()
//     report += `🎯 ТОЧНОСТЬ: ${(metrics.accuracy * 100).toFixed(2)}% (${quality.accuracy.quality})\n`
//     report += `📉 ОШИБКА: ${metrics.loss.toFixed(4)} (${quality.loss.quality})\n`
//     report += `📈 F1-SCORE: ${metrics.f1Score.toFixed(4)}\n\n`
//
//     const totalTime = metricsManager.getTrainingHistory().reduce((a, v) => {
//       return a + (v.epochTime || 0)
//     }, 0)
//
//     report += `ВРЕМЯ ОБУЧЕНИЯ:\n`
//     report += `• Общее: ${(totalTime / 1000 / 60).toFixed(3)} мин.\n`
//     report += `• Эпоха: ${(epoch.epochTime / 1000 / 60).toFixed(3)} мин.\n\n`
//
//     // Описания
//     report += `📝 ОПИСАНИЕ:\n`
//     report += `• Точность: ${quality.accuracy.description}\n`
//     report += `• Ошибка: ${quality.loss.description}\n`
//     report += `• Общее качество: ${quality.overall.description}\n\n`
//
//     // Анализ обучения
//     if (metricsManager.getTrainingHistory().length > 0) {
//       report += `АНАЛИЗ ОБУЧЕНИЯ:\n`
//       report += `• Сходимость: ${analysis.isConverging ? '✅ Да' : '❌ Нет'}\n`
//       report += `• Переобучение: ${analysis.isOverfitting ? '⚠️ Да' : '✅ Нет'}\n`
//       report += `• Недообучение: ${analysis.isUnderfitting ? '⚠️ Да' : '✅ Нет'}\n`
//       report += `• Лучшая эпоха: ${analysis.bestEpoch}\n\n`
//
//       if (analysis.recommendations.length > 0) {
//         report += `💡 РЕКОМЕНДАЦИИ:\n`
//         analysis.recommendations.forEach((rec) => {
//           report += `• ${rec}\n`
//         })
//       }
//     }
//
//     return report
//   }
//
//   // Приватные методы для оценки
//   private evaluateLoss(loss: number): IMetricsQuality['loss'] {
//     if (loss < 0.01) {
//       return {
//         value: loss,
//         quality: 'excellent',
//         description: 'Отличная ошибка! Модель работает очень хорошо.',
//       }
//     } else if (loss < 0.1) {
//       return {
//         value: loss,
//         quality: 'good',
//         description: 'Хорошая ошибка. Модель показывает достойные результаты.',
//       }
//     } else if (loss < 0.3) {
//       return {
//         value: loss,
//         quality: 'fair',
//         description: 'Удовлетворительная ошибка. Есть возможности для улучшения.',
//       }
//     } else {
//       return {
//         value: loss,
//         quality: 'poor',
//         description: 'Высокая ошибка. Модель требует доработки.',
//       }
//     }
//   }
//
//   private evaluateAccuracy(accuracy: number): IMetricsQuality['accuracy'] {
//     if (accuracy > 0.95) {
//       return {
//         value: accuracy,
//         quality: 'excellent',
//         description: 'Отличная точность! Модель почти идеальна.',
//       }
//     } else if (accuracy > 0.85) {
//       return {
//         value: accuracy,
//         quality: 'good',
//         description: 'Хорошая точность. Модель работает надежно.',
//       }
//     } else if (accuracy > 0.7) {
//       return {
//         value: accuracy,
//         quality: 'fair',
//         description: 'Удовлетворительная точность. Есть потенциал для роста.',
//       }
//     } else {
//       return {
//         value: accuracy,
//         quality: 'poor',
//         description: 'Низкая точность. Модель требует серьезной доработки.',
//       }
//     }
//   }
//
//   private evaluateOverall(
//     lossQuality: IMetricsQuality['loss'],
//     accuracyQuality: IMetricsQuality['accuracy'],
//   ): IMetricsQuality['overall'] {
//     const recommendations: string[] = []
//
//     // Определяем общее качество
//     let overallQuality: 'excellent' | 'good' | 'fair' | 'poor'
//
//     if (lossQuality.quality === 'excellent' && accuracyQuality.quality === 'excellent') {
//       overallQuality = 'excellent'
//     } else if (lossQuality.quality === 'poor' || accuracyQuality.quality === 'poor') {
//       overallQuality = 'poor'
//     } else if (lossQuality.quality === 'good' && accuracyQuality.quality === 'good') {
//       overallQuality = 'good'
//     } else {
//       overallQuality = 'fair'
//     }
//
//     // Генерируем рекомендации
//     if (lossQuality.quality === 'poor') {
//       recommendations.push('Уменьшите learning rate или увеличьте количество эпох')
//     }
//     if (accuracyQuality.quality === 'poor') {
//       recommendations.push('Попробуйте изменить архитектуру сети или функции активации')
//     }
//     if (overallQuality === 'excellent') {
//       recommendations.push('Модель готова к использованию!')
//     }
//
//     return {
//       quality: overallQuality,
//       description: this.getOverallDescription(overallQuality),
//       recommendations,
//     }
//   }
//
//   private getOverallDescription(quality: string): string {
//     switch (quality) {
//       case 'excellent': {
//         return 'Модель показывает отличные результаты и готова к продакшену.'
//       }
//       case 'good': {
//         return 'Модель работает хорошо и может быть использована в большинстве случаев.'
//       }
//       case 'fair': {
//         return 'Модель требует доработки, но имеет потенциал.'
//       }
//       case 'poor': {
//         return 'Модель нуждается в серьезной переработке.'
//       }
//       default: {
//         return 'Не удалось оценить качество модели.'
//       }
//     }
//   }
//
//   private checkConvergence(history: ITrainingMetrics[]): boolean {
//     if (history.length < 5) return false
//
//     const recent = history.slice(-5)
//     const lossChanges = recent
//       .map((_, i) => (i > 0 ? Math.abs(recent[i].trainLoss - recent[i - 1].trainLoss) : 0))
//       .slice(1)
//
//     const avgChange = lossChanges.reduce((sum, change) => sum + change, 0) / lossChanges.length
//     return avgChange < 0.001 // Сходимость если среднее изменение < 0.001
//   }
//
//   private checkOverfitting(history: ITrainingMetrics[]): boolean {
//     if (history.length < 10) return false
//
//     const recent = history.slice(-10)
//     const accuracyTrend = recent.map((m) => m.trainAccuracy)
//
//     // Проверяем, не растет ли точность слишком быстро
//     const accuracyIncreases = accuracyTrend
//       .map((_, i) => (i > 0 ? accuracyTrend[i] - accuracyTrend[i - 1] : 0))
//       .slice(1)
//
//     const avgIncrease =
//       accuracyIncreases.reduce((sum, inc) => sum + inc, 0) / accuracyIncreases.length
//     return avgIncrease > 0.05 // Возможное переобучение при быстром росте точности
//   }
//
//   private checkUnderfitting(history: ITrainingMetrics[]): boolean {
//     if (history.length < 5) return false
//
//     const recent = history.slice(-5)
//     const avgAccuracy = recent.reduce((sum, m) => sum + m.trainAccuracy, 0) / recent.length
//     const avgLoss = recent.reduce((sum, m) => sum + m.trainLoss, 0) / recent.length
//
//     return avgAccuracy < 0.6 && avgLoss > 0.5 // Недообучение при низкой точности и высокой ошибке
//   }
//
//   private findBestEpoch(history: ITrainingMetrics[]): number {
//     let bestEpoch = 0
//     let bestScore = -Infinity
//
//     history.forEach((metrics) => {
//       const score = metrics.trainAccuracy - metrics.trainLoss // Простая метрика качества
//       if (score > bestScore) {
//         bestScore = score
//         bestEpoch = metrics.epoch
//       }
//     })
//
//     return bestEpoch
//   }
//
//   private generateRecommendations(
//     history: ITrainingMetrics[],
//     isConverging: boolean,
//     isOverfitting: boolean,
//     isUnderfitting: boolean,
//   ): string[] {
//     const recommendations: string[] = []
//
//     if (!isConverging) {
//       recommendations.push('Увеличьте количество эпох обучения')
//       recommendations.push('Попробуйте уменьшить learning rate')
//     }
//
//     if (isOverfitting) {
//       recommendations.push('Добавьте регуляризацию (L1/L2)')
//       recommendations.push('Уменьшите сложность модели')
//       recommendations.push('Используйте early stopping')
//     }
//
//     if (isUnderfitting) {
//       recommendations.push('Увеличьте сложность модели (больше слоев/нейронов)')
//       recommendations.push('Попробуйте увеличить learning rate')
//       recommendations.push('Проверьте качество входных данных')
//     }
//
//     if (recommendations.length === 0) {
//       recommendations.push('Модель обучается стабильно. Продолжайте мониторинг.')
//     }
//
//     return recommendations
//   }
// }
