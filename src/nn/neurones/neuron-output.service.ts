import { ActivationAbstract } from '../activation/activation.abstract'
import { NeuronAbstract, INeuron } from './neuron-abstract'

export interface INeuronOutputOptions {
  activation: ActivationAbstract
}

export interface INeuronOutput extends INeuron {
  output: number
}

export class NeuronOutput extends NeuronAbstract implements INeuronOutput {
  constructor(activation: ActivationAbstract) {
    super(activation)
  }

  public init(weightsCount: number): this {
    super.init(weightsCount)
    return this
  }

  public activate(inputs: number[]): number {
    let sum = this.getActivateSum(inputs)

    this.setEntry({ sum, inputs })
    this.output = this.activation.func(sum)
    return this.output
  }

  public serialize(): INeuronOutput {
    return {
      bias: this.bias,
      output: this.output,
      weights: this.weights,
    }
  }

  public deserialize(data: INeuronOutput): this {
    this.bias = data.bias
    this.output = data.output
    this.weights = data.weights
    return this
  }
}
