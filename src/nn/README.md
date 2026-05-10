1. Добавить оптимизаторы
  ```ts
  interface Optimizer {
    update(weights: number[], gradients: number[]): number[]
  }
  ```
2. Batch processing
  ```ts
  trainBatch(batch: TrainingData[]): void
  ```
3. Регуляризация
  ```ts
  setDropout(rate: number): this
  setL2Regularization(lambda: number): this
  ```
4. Метрики качества
  ```ts
  getAccuracy(): number
  getLoss(): number
  ```
