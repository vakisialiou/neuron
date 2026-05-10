import { ActivationOutputLinear } from '../activation-output/activation-output-linear.service'
import { ActivationOutputAbstract } from '../activation-output/activation-output.abstract'
import { ActivationLinear } from '../activation/activation-linear.service'
import { ILayerOutput, LayerOutput } from '../layers/layer-output.service'
import { ILayerHidden, LayerHidden } from '../layers/layer-hidden.service'
import { ActivationAbstract } from '../activation/activation.abstract'
import { NeuronAbstract } from '../neurones/neuron-abstract'
import { Injectable } from '@nestjs/common'
import { EventEmitter } from 'events'

export interface ILayerOptions {
  neuronsCount: number
}

export interface INetworkOptions {
  hiddenLayers: ILayerOptions[]
  outputLayer: ILayerOptions
  inputLayer: ILayerOptions
  learningRate: number
}

export interface INetwork {
  outputLayer: ILayerOutput
  hiddenLayers: ILayerHidden[]
  options: INetworkOptions
}

@Injectable()
export abstract class NetworkAbstract implements INetwork {
  public options: INetworkOptions
  public outputLayer!: LayerOutput
  public hiddenLayers: LayerHidden[] = []
  protected eventEmitter: EventEmitter = new EventEmitter()
  protected outputActivation = new ActivationOutputLinear()
  protected neuronHiddenActivation = new ActivationLinear()
  protected neuronOutputActivation = new ActivationLinear()

  protected constructor(options?: INetworkOptions) {
    this.options = {
      hiddenLayers: options?.hiddenLayers ?? [{ neuronsCount: 32 }],
      outputLayer: options?.outputLayer ?? { neuronsCount: 2 },
      inputLayer: options?.inputLayer ?? { neuronsCount: 10 },
      learningRate: options?.learningRate ?? 0.00004,
    }
  }

  public abstract init(): this
  public abstract serialize(): INetwork
  public abstract deserialize(data: INetwork): this

  public on(event: string, listener: (...args: unknown[]) => void): this {
    this.eventEmitter.on(event, listener)
    return this
  }

  public abstract train<T>(
    epochs: number,
    chunks: T[][],
    datasetCallback: (chunk: T[]) => Promise<unknown[]>,
  ): Promise<void>

  public reset(): this {
    this.outputLayer.reset()
    this.hiddenLayers.forEach((layer) => layer.reset())
    return this
  }

  public predict(inputs: number[]): number[] {
    return this.forward(inputs)
  }

  public forward(inputs: number[]): number[] {
    if (inputs.length !== this.options.inputLayer.neuronsCount) {
      throw new Error(
        `Expected ${this.options.inputLayer.neuronsCount} inputs, got ${inputs.length}`,
      )
    }

    // 1. Первый скрытый слой
    let tmpOutputs = this.getHiddenLayer(0).activate(inputs)
    // console.log('First hidden layer outputs:', tmpOutputs)

    // 2. Промежуточные скрытые слои
    for (let i = 1; i < this.hiddenLayers.length; i++) {
      tmpOutputs = this.hiddenLayers[i].activate(tmpOutputs)
      // console.log(`Hidden layer ${i + 1} outputs:`, tmpOutputs)
    }

    // 3. Выходной слой
    tmpOutputs = this.outputLayer.activate(tmpOutputs)
    // console.log('Final outputs:', tmpOutputs)

    return this.outputActivation.func(tmpOutputs)
  }

  public backward(targets: number[], outputs: number[]) {
    // Вычисляем ошибку выходного слоя
    const outputErrors = outputs.map((output, i) => targets[i] - output)

    // Обратное распространение через выходной слой
    this.updateOutputLayer(outputErrors)

    // Обратное распространение через скрытые слои
    let currentErrors = outputErrors
    for (let i = this.hiddenLayers.length - 1; i >= 0; i--) {
      currentErrors = this.updateHiddenLayer(i, currentErrors)
    }
  }

  public setOutputActivation(activation: ActivationOutputAbstract): this {
    this.outputActivation = activation
    return this
  }

  public setNeuronHiddenActivation(activation: ActivationAbstract): this {
    this.neuronHiddenActivation = activation
    return this
  }

  public setNeuronOutputActivation(activation: ActivationAbstract): this {
    this.neuronOutputActivation = activation
    return this
  }

  public addHiddenLayer(layer: LayerHidden): this {
    this.hiddenLayers.push(layer)
    return this
  }

  public setOutputLayer(layer: LayerOutput): this {
    this.outputLayer = layer
    return this
  }

  public setLearningRate(value: number): this {
    this.options.learningRate = value
    return this
  }

  public getLearningRate(): number {
    return this.options.learningRate
  }

  public getHiddenLayer(index: number): LayerHidden {
    return this.hiddenLayers[index]
  }

  public getHiddenLayers(): LayerHidden[] {
    return this.hiddenLayers
  }

  public getOutputLayer(): LayerOutput {
    return this.outputLayer
  }

  private updateOutputLayer(outputErrors: number[]) {
    const outputNeurons = this.outputLayer.getNeurons()

    for (let i = 0; i < outputNeurons.length; i++) {
      const neuron = outputNeurons[i]
      const error = outputErrors[i]

      const { sum } = neuron.getEntry()
      const activation = neuron.getActivation()
      const derivative = activation.derivative(sum)
      this.updateNeuronWeights(neuron, error * derivative)
    }
  }

  private updateHiddenLayer(layerIndex: number, nextLayerErrors: number[]): number[] {
    const hiddenLayer = this.hiddenLayers[layerIndex]
    const neurons = hiddenLayer.getNeurons()
    const currentErrors: number[] = []

    for (let i = 0; i < neurons.length; i++) {
      const neuron = neurons[i]

      let error = 0
      const nextLayer = this.getNextLayer(layerIndex)
      const nextNeurons = nextLayer.getNeurons()
      for (let j = 0; j < nextNeurons.length; j++) {
        error += nextLayerErrors[j] * nextLayer.getNeuron(j).getWeight(i)
      }

      // Получаем данные из нейрона
      const { sum } = neuron.getEntry()

      // Вычисляем производную функции активации
      const derivative = this.neuronHiddenActivation.derivative(sum)

      // Вычисляем дельту
      const delta = error * derivative
      currentErrors.push(delta)

      // Обновляем веса
      this.updateNeuronWeights(neuron, delta)
    }

    return currentErrors
  }

  private getNextLayer(index: number) {
    if (index === this.hiddenLayers.length - 1) {
      return this.outputLayer
    } else {
      return this.hiddenLayers[index + 1]
    }
  }

  private clippingDelta(delta: number): number {
    const maxDelta = 1.0

    // Обрезаем дельту (gradient clipping)
    return Math.max(-maxDelta, Math.min(maxDelta, delta))
  }

  private updateNeuronWeights(neuron: NeuronAbstract, delta: number) {
    const clippedDelta = this.clippingDelta(delta)
    const weights = neuron.getWeights()
    const entry = neuron.getEntry()
    const bias = neuron.getBias()

    // Обновляем только входные веса (исключая possible bias-weight в конце)
    const inputsLength = entry.inputs.length
    for (let i = 0; i < Math.min(weights.length, inputsLength); i++) {
      weights[i] += this.options.learningRate * clippedDelta * entry.inputs[i]
    }

    // Обновляем смещение: b = b + learningRate * delta
    neuron.setBias(bias + this.options.learningRate * clippedDelta)
  }
}
