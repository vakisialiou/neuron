import { LayerAbstract, ILayer, ILayerOptions } from '../../../layers/layer.abstract'
import { RecurrentNeuronHidden, IRecurrentNeuronHidden } from '../neurones/neuron-hidden.service'

export interface IRecurrentLayerHidden extends ILayer {
  neurons: IRecurrentNeuronHidden[]
}

export class RecurrentLayerHidden extends LayerAbstract {
  neurons: RecurrentNeuronHidden[] = []

  constructor(options?: ILayerOptions) {
    super(options)
  }

  public init(): this {
    this.neurons = []
    for (let i = 0; i < this.neuronsCount; i++) {
      this.neurons.push(new RecurrentNeuronHidden(this.activation).init(this.weightsCount))
    }
    return this
  }

  public activate(inputs: number[]): number[] {
    return this.neurons.map((neuron) => neuron.activate(inputs))
  }

  public serialize(): IRecurrentLayerHidden {
    return {
      neurons: this.neurons.map((neuron) => neuron.serialize()),
      neuronsCount: this.neuronsCount,
      weightsCount: this.weightsCount,
    }
  }

  public deserialize(data: IRecurrentLayerHidden): this {
    this.neuronsCount = data.neuronsCount
    this.weightsCount = data.weightsCount

    this.neurons = data.neurons.map((neuron) => {
      return new RecurrentNeuronHidden(this.activation).deserialize(neuron)
    })
    return this
  }
}
