import { ActivationAbstract } from '../activation/activation.abstract'
import { ActivationLinear } from '../activation/activation-linear.service'
import { NeuronAbstract, INeuron } from '../neurones/neuron-abstract'

export interface ILayer {
  neurons: INeuron[]
  neuronsCount: number
  weightsCount: number
}

export interface ILayerOptions {
  neuronsCount?: number
  weightsCount?: number
  activation?: ActivationAbstract
}

export abstract class LayerAbstract implements ILayer {
  neurons: NeuronAbstract[] = []
  neuronsCount: number
  weightsCount: number
  activation: ActivationAbstract

  constructor(options?: ILayerOptions) {
    this.neuronsCount = options?.neuronsCount || 0
    this.weightsCount = options?.weightsCount || 0
    this.activation = options?.activation || new ActivationLinear()
  }

  abstract init(): this

  abstract activate(inputs: number[]): number[]

  abstract serialize(): ILayer

  abstract deserialize(data: ILayer): this

  setActivation(activation: ActivationAbstract): this {
    this.activation = activation
    return this
  }

  public getNeurons(): NeuronAbstract[] {
    return this.neurons
  }

  public setNeurons(neurons: NeuronAbstract[]): this {
    this.neurons = neurons
    return this
  }

  public getNeuron(index: number): NeuronAbstract {
    return this.neurons[index]
  }

  public reset(): this {
    this.neurons.forEach((neuron) => neuron.reset())
    return this
  }
}
