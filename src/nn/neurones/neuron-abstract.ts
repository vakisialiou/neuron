import { ActivationAbstract } from '../activation/activation.abstract'

export interface IEntryData {
  sum: number
  inputs: number[]
}

export interface INeuron {
  bias: number
  output: number
  weights: number[]
}

export abstract class NeuronAbstract implements INeuron {
  bias: number = 0
  output: number = 0
  weights: number[] = []
  entry: IEntryData = { sum: 0, inputs: [] }
  activation: ActivationAbstract

  protected constructor(activation: ActivationAbstract) {
    this.activation = activation
  }

  public getActivation(): ActivationAbstract {
    return this.activation
  }

  public getEntry(): IEntryData {
    return this.entry
  }

  protected setEntry(entry: IEntryData): void {
    this.entry = {
      sum: entry.sum,
      inputs: [...entry.inputs],
    }
  }

  public getBias(): number {
    return this.bias
  }

  public setBias(bias: number): this {
    this.bias = bias
    return this
  }

  public getOutput(): number {
    return this.output
  }

  public setOutput(value: number): this {
    this.output = value
    return this
  }

  public reset(): this {
    this.output = 0
    this.entry = { sum: 0, inputs: [] }
    return this
  }

  public getWeights(): number[] {
    return this.weights
  }

  public setWeights(weights: number[]): this {
    this.weights = weights
    return this
  }

  public getWeight(index: number): number {
    return this.weights[index]
  }

  public setWeight(index: number, weight: number): this {
    this.weights[index] = weight
    return this
  }

  public getActivateSum(inputs: number[]): number {
    let sum = this.bias
    for (let i = 0; i < inputs.length; i++) {
      sum += inputs[i] * this.weights[i]
    }
    return sum
  }

  abstract activate(inputs: number[]): number
  abstract deserialize(data: INeuron): this
  abstract serialize(): INeuron

  public init(weightsCount: number): this {
    this.bias = this.generateBias()
    this.weights = this.generateWeights(weightsCount)
    return this
  }

  private generateBias(): number {
    return (Math.random() - 0.5) * 0.1
  }

  private generateWeights(count: number): number[] {
    const scale = Math.sqrt(2 / count)
    return Array(count)
      .fill(0)
      .map(() => (Math.random() - 0.5) * 2 * scale)
  }
}
