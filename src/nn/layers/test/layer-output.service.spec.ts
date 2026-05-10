import { ActivationTanh } from '../../activation/activation-tanh.service'
import { NeuronOutput } from '../../neurones/neuron-output.service'
import { LayerOutput } from '../layer-output.service'

describe('LayerOutput', () => {
  it('Should init layer.', () => {
    const layer = new LayerOutput({
      neuronsCount: 2,
      weightsCount: 3,
      activation: new ActivationTanh(),
    }).init()

    const neurons = layer.getNeurons()
    expect(neurons[0]).toBeInstanceOf(NeuronOutput)
    expect(neurons[1]).toBeInstanceOf(NeuronOutput)

    neurons.forEach((neuron) => {
      expect(neuron.getWeights()).toHaveLength(3)
    })
  })
})
