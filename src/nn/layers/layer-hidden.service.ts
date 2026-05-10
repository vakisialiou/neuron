import { NeuronHidden, INeuronHidden } from '../neurones/neuron-hidden.service'
import { LayerAbstract, ILayer, ILayerOptions } from './layer.abstract'

export interface ILayerHidden extends ILayer {
  neurons: INeuronHidden[]
}

export class LayerHidden extends LayerAbstract {
  neurons: NeuronHidden[] = []

  constructor(options?: ILayerOptions) {
    super(options)
  }

  public init(): this {
    this.neurons = []
    for (let i = 0; i < this.neuronsCount; i++) {
      this.neurons.push(new NeuronHidden(this.activation).init(this.weightsCount))
    }
    return this
  }

  public activate(inputs: number[]): number[] {
    return this.neurons.map((neuron) => neuron.activate(inputs))
  }

  public serialize(): ILayerHidden {
    return {
      neurons: this.neurons.map((neuron) => neuron.serialize()),
      neuronsCount: this.neuronsCount,
      weightsCount: this.weightsCount,
    }
  }

  public deserialize(data: ILayerHidden): this {
    this.neuronsCount = data.neuronsCount
    this.weightsCount = data.weightsCount

    this.neurons = data.neurons.map((neuron) => {
      return new NeuronHidden(this.activation).deserialize(neuron)
    })
    return this
  }
}
