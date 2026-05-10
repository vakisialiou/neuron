import { NeuronHidden } from '../../../neurones/neuron-hidden.service'
import { ActivationAbstract } from '../../../activation/activation.abstract'
import { INeuron } from '../../../neurones/neuron-abstract'

export interface IRecurrentNeuronHidden extends INeuron {
  prevOutput: number
}

export class RecurrentNeuronHidden extends NeuronHidden implements IRecurrentNeuronHidden {
  prevOutput: number = 0

  constructor(activation: ActivationAbstract) {
    super(activation)
  }

  public activate(inputs: number[]): number {
    let sum = this.getActivateSum(inputs)
    sum += this.prevOutput * this.weights[inputs.length] || 0
    this.setEntry({ sum, inputs: [...inputs, this.prevOutput] })

    this.output = this.activation.func(sum)

    this.prevOutput = this.output

    return this.output
  }

  public reset(): this {
    super.reset()
    this.prevOutput = 0
    return this
  }

  public serialize(): IRecurrentNeuronHidden {
    return {
      ...super.serialize(),
      prevOutput: this.prevOutput,
    }
  }

  public deserialize(data: IRecurrentNeuronHidden): this {
    super.deserialize(data)
    this.prevOutput = data.prevOutput
    return this
  }
}
