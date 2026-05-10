import { NeuronHidden } from '../neuron-hidden.service'
import { ActivationTanh } from '../../activation/activation-tanh.service'

describe('NeuronHidden', () => {
  it('Should init hidden neuron.', () => {
    const neuron = new NeuronHidden(new ActivationTanh(), false).init(3)
    expect(neuron.getWeights()).toHaveLength(3)
  })

  it('Should init recurrent neuron.', () => {
    const neuron = new NeuronHidden(new ActivationTanh(), true).init(3)
    expect(neuron.getWeights()).toHaveLength(4)
  })

  it('Should activate hidden neuron.', () => {
    const neuron = new NeuronHidden(new ActivationTanh(), true).init(3)
    expect(neuron.getWeights()).toHaveLength(4)

    const output1 = neuron.activate([1, 2, 3])
    expect(output1).toBeGreaterThanOrEqual(-1)
    expect(output1).toBeLessThanOrEqual(1)

    const output2 = neuron.activate([1, 2, 3])
    expect(output2).toBeGreaterThanOrEqual(-1)
    expect(output2).toBeLessThanOrEqual(1)

    expect(output1).not.toBe(output2)
  })
})
