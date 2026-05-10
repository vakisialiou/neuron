import { ActivationLinear } from '../../activation/activation-linear.service'
import { NeuronOutput } from '../neuron-output.service'

describe('NeuronOutput', () => {
  it('Should init output neuron.', () => {
    const neuron = new NeuronOutput(new ActivationLinear()).init(2)
    expect(neuron.getWeights()).toHaveLength(2)
  })

  it('Should activate output neuron.', () => {
    const neuron = new NeuronOutput(new ActivationLinear()).init(3)
    expect(neuron.getWeights()).toHaveLength(3)

    const output1 = neuron.activate([1, 2, 3])
    expect(output1).not.toBeNaN()
    expect(output1).not.toBe(Infinity)
    expect(output1).not.toBe(-Infinity)

    const output2 = neuron.activate([1, 2, 3])
    expect(output2).not.toBeNaN()
    expect(output2).not.toBe(Infinity)
    expect(output2).not.toBe(-Infinity)

    expect(output1).toBe(output2)
  })

  it('Should activate output neuron with different inputs.', () => {
    const neuron = new NeuronOutput(new ActivationLinear()).init(2)

    const output1 = neuron.activate([1, 1])
    const output2 = neuron.activate([2, 2])

    expect(output1).not.toBe(output2)
  })
})
