import { RecurrentLayerHidden, IRecurrentLayerHidden } from './layers/layer-hidden.service'
import { NetworkAbstract, INetworkOptions, INetwork } from '../network.abstract'
import { LayerOutput } from '../../layers/layer-output.service'

export interface ITrainingData {
  state: number[]
  action: number[]
  reward: number
  nextState: number[]
  isTerminal: boolean
}

interface INetworkReinforcement extends INetwork {
  hiddenLayers: IRecurrentLayerHidden[]
}

/**
 * Ключевая особенность: Правильного ответа заранее нет.
 * Награда приходит случайно в зависимости от действий, и сеть учится предсказывать выигрышную стратегию.
 */
export class NetworkReinforcementService extends NetworkAbstract implements INetworkReinforcement {
  public hiddenLayers: RecurrentLayerHidden[] = []

  protected constructor(options: INetworkOptions) {
    super(options)
  }

  public init(): this {
    for (let i = 0; i < this.options.hiddenLayers.length; i++) {
      const weightsCount =
        i === 0
          ? this.options.inputLayer.neuronsCount
          : this.options.hiddenLayers[i - 1].neuronsCount

      this.addHiddenLayer(
        new RecurrentLayerHidden({
          neuronsCount: this.options.hiddenLayers[i].neuronsCount,
          activation: this.neuronHiddenActivation,
          weightsCount: weightsCount + 1,
        }).init(),
      )
    }

    this.setOutputLayer(
      new LayerOutput({
        weightsCount: this.options.hiddenLayers[this.options.hiddenLayers.length - 1].neuronsCount,
        neuronsCount: this.options.outputLayer.neuronsCount,
        activation: this.neuronOutputActivation,
      }).init(),
    )

    return this
  }

  public serialize(): INetworkReinforcement {
    return {
      hiddenLayers: this.hiddenLayers.map((layer) => layer.serialize()),
      outputLayer: this.outputLayer.serialize(),
      options: { ...this.options },
    }
  }

  public deserialize(data: INetworkReinforcement): this {
    this.hiddenLayers = data.hiddenLayers.map((layer) => {
      return new RecurrentLayerHidden({ activation: this.neuronHiddenActivation })
        .deserialize(layer)
    })

    this.outputLayer = new LayerOutput({ activation: this.neuronOutputActivation })
      .deserialize(data.outputLayer)

    this.options = { ...data.options }
    return this
  }

  public async train<T>(
    epochs: number,
    chunks: T[][],
    datasetCallback: (chunk: T[]) => Promise<ITrainingData[]>,
  ): Promise<void> {
    for (let e = 0; e < epochs; e++) {

      for (let i = 0; i < chunks.length; i++) {
        const dataset = await datasetCallback(chunks[i])
        for (const data of dataset) {
          // Получаем текущее предсказание
          const outputs = this.forward(data.state)

          // Получаем Q-значения для следующего состояния
          const nextQValues = data.isTerminal
            ? (new Array(this.getOutputLayer().neuronsCount).fill(0) as number[])
            : this.forward(data.nextState)

          // Вычисляем целевые Q-значения (Q-Learning)
          const maxNextQ = Math.max(...nextQValues)
          const targets = outputs.map((qValue, actionIndex) => {
            if (actionIndex === this.getActionIndex(data.action)) {
              // Для выбранного действия: Q(s,a) = reward + γ * max Q(s',a')
              return data.reward + 0.9 * maxNextQ
            } else {
              // Для остальных действий оставляем текущие значения
              return qValue
            }
          })

          // Обучаем сеть
          this.backward(targets, outputs)
          this.eventEmitter.emit('epoch-output', { outputs, targets })
        }
      }

      this.eventEmitter.emit('epoch-end')
    }

    this.eventEmitter.emit('train-end')
  }

  // Вспомогательный метод для определения индекса действия
  private getActionIndex(action: number[]): number {
    return action.indexOf(Math.max(...action))
  }

  // Вспомогательный метод для вычисления средней награды
  private calculateAverageReward(episodes: ITrainingData[]): number {
    const totalReward = episodes.reduce((sum, episode) => sum + episode.reward, 0)
    return totalReward / episodes.length
  }
}
