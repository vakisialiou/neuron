import { ActivationAbstract } from '../activation/activation.abstract'
import { NeuronAbstract, INeuron } from './neuron-abstract'

export interface INeuronHidden extends INeuron {
  bias: number
}

export class NeuronHidden extends NeuronAbstract implements INeuronHidden {
  constructor(activation: ActivationAbstract) {
    super(activation)
  }

  public activate(inputs: number[]): number {
    let sum = this.getActivateSum(inputs)
    this.setEntry({ sum, inputs })
    this.output = this.activation.func(sum)
    return this.output
  }

  public serialize(): INeuronHidden {
    return {
      bias: this.bias,
      output: this.output,
      weights: this.weights,
    }
  }

  public deserialize(data: INeuronHidden): this {
    this.bias = data.bias
    this.output = data.output
    this.weights = data.weights
    return this
  }
}
