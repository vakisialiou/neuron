import { NeuronOutput, INeuronOutput } from '../neurones/neuron-output.service'
import { LayerAbstract, ILayer } from './layer.abstract'

export interface ILayerOutput extends ILayer {
  neurons: INeuronOutput[]
}

export class LayerOutput extends LayerAbstract {
  neurons: NeuronOutput[] = []

  public init(): this {
    this.neurons = []
    for (let i = 0; i < this.neuronsCount; i++) {
      this.neurons.push(new NeuronOutput(this.activation).init(this.weightsCount))
    }
    return this
  }

  public activate(inputs: number[]): number[] {
    return this.neurons.map((neuron) => neuron.activate(inputs))
  }

  serialize(): ILayerOutput {
    return {
      neurons: this.neurons.map((neuron) => neuron.serialize()),
      neuronsCount: this.neuronsCount,
      weightsCount: this.weightsCount,
    }
  }

  deserialize(data: ILayerOutput): this {
    this.neurons = data.neurons.map((neuron) => {
      return new NeuronOutput(this.activation).deserialize(neuron)
    })
    return this
  }
}
