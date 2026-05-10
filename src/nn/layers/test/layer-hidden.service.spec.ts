import { ActivationTanh } from '../../activation/activation-tanh.service'
import { NeuronHidden } from '../../neurones/neuron-hidden.service'
import { LayerHidden } from '../layer-hidden.service'

describe('LayerHidden', () => {
  it('Should init layer.', () => {
    const layer = new LayerHidden({
      neuronsCount: 2,
      weightsCount: 3,
      isRecurrent: false,
      activation: new ActivationTanh(),
    }).init()

    const neurons = layer.getNeurons()
    expect(neurons[0]).toBeInstanceOf(NeuronHidden)
    expect(neurons[1]).toBeInstanceOf(NeuronHidden)

    neurons.forEach((neuron) => {
      expect(neuron.getWeights()).toHaveLength(3)
    })
  })
})
