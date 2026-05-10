import { NetworkAbstract, INetworkOptions, INetwork } from '../network.abstract'
import { LayerOutput } from '../../layers/layer-output.service'
import { LayerHidden } from '../../layers/layer-hidden.service'
import { shuffleArray } from '../../../lib/arr'

export { INetworkOptions, INetwork } from '../network.abstract'

export interface ITrainingData {
  inputs: number[]
  targets: number[]
}

/**
 * Ключевая особенность: Вы знаете правильный ответ.
 * Сеть просто ищет, чтобы минимизировать ошибку между своим прогнозом и вашим эталоном.
 */
export class NetworkSupervisedService extends NetworkAbstract {
  constructor(options?: INetworkOptions) {
    super(options)
  }

  public init(): this {
    for (let i = 0; i < this.options.hiddenLayers.length; i++) {
      const weightsCount =
        i === 0
          ? this.options.inputLayer.neuronsCount
          : this.options.hiddenLayers[i - 1].neuronsCount

      this.addHiddenLayer(
        new LayerHidden({
          neuronsCount: this.options.hiddenLayers[i].neuronsCount,
          activation: this.neuronHiddenActivation,
          weightsCount,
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

  public serialize(): INetwork {
    return {
      hiddenLayers: this.hiddenLayers.map((layer) => layer.serialize()),
      outputLayer: this.outputLayer.serialize(),
      options: { ...this.options },
    }
  }

  public deserialize(data: INetwork): this {
    this.hiddenLayers = data.hiddenLayers.map((layer) => {
      return new LayerHidden({ activation: this.neuronHiddenActivation })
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
    this.eventEmitter.emit('train-start')

    for (let epoch = 1; epoch <= epochs; epoch++) {
      this.eventEmitter.emit('epoch-start', { epoch })

      chunks = shuffleArray([...chunks])
      for (let chunk = 0; chunk < chunks.length; chunk++) {
        this.eventEmitter.emit('chunk-start', { epoch, chunk })
        const dataset = await datasetCallback(chunks[chunk])
        for (const data of dataset) {
          const outputs = this.forward(data.inputs)
          this.backward(data.targets, outputs)
          this.eventEmitter.emit('forward-output', { epoch, outputs, targets: data.targets })
        }
        this.eventEmitter.emit('chunk-end', { epoch, chunk })
      }

      this.eventEmitter.emit('epoch-end', { epoch })
    }

    this.eventEmitter.emit('train-end')
  }
}
