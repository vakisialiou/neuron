// import { NnAbstract } from '../rnn/nn.abstract'
//
// export class CrossHelperService {
//   static validate(
//     nnOutput: NnAbstract,
//     nnInput1: NnAbstract,
//     nnInput2: NnAbstract,
//   ): boolean {
//     const nnOutputLayers = nnOutput.getHiddenLayers()
//     const nnInput1Layers = nnInput1.getHiddenLayers()
//     const nnInput2Layers = nnInput2.getHiddenLayers()
//     if (nnOutputLayers.length !== nnInput1Layers.length) {
//       console.log('nnOutputLayers.length !== nnInput1Layers.length')
//       return false
//     }
//     if (nnInput1Layers.length !== nnInput2Layers.length) {
//       console.log('nnInput1Layers.length !== nnInput2Layers.length')
//       return false
//     }
//     for (let layerIndex = 0; layerIndex < nnOutputLayers.length; layerIndex++) {
//       const nnOutputNeurons = nnOutput.getHiddenLayer(layerIndex).getNeurons()
//       const nnInput1Neurons = nnInput1.getHiddenLayer(layerIndex).getNeurons()
//       const nnInput2Neurons = nnInput2.getHiddenLayer(layerIndex).getNeurons()
//
//       if (nnOutputNeurons.length !== nnInput1Neurons.length) {
//         console.log('nnOutputNeurons.length !== nnInput1Neurons.length')
//         return false
//       }
//       if (nnInput1Neurons.length !== nnInput2Neurons.length) {
//         console.log('nnInput1Neurons.length !== nnInput2Neurons.length')
//         return false
//       }
//
//       for (let neuronIndex = 0; neuronIndex < nnOutputNeurons.length; neuronIndex++) {
//         const nnOutputWeights = nnOutput
//           .getHiddenLayer(layerIndex)
//           .getNeuron(neuronIndex)
//           .getWeights()
//         const nnInput1Weights = nnInput1
//           .getHiddenLayer(layerIndex)
//           .getNeuron(neuronIndex)
//           .getWeights()
//         const nnInput2Weights = nnInput2
//           .getHiddenLayer(layerIndex)
//           .getNeuron(neuronIndex)
//           .getWeights()
//
//         if (nnOutputWeights.length !== nnInput1Weights.length) {
//           console.log('nnOutputWeights.length !== nnInput1Weights.length')
//           return false
//         }
//         if (nnInput1Weights.length !== nnInput2Weights.length) {
//           console.log('nnInput1Weights.length !== nnInput2Weights.length')
//           return false
//         }
//       }
//     }
//     return true
//   }
//
//   static run(
//     nnOutput: NnAbstract,
//     nnInput1: NnAbstract,
//     nnInput2: NnAbstract,
//   ): NnAbstract {
//     const layers = nnOutput.getHiddenLayers()
//
//     for (let layerIndex = 0; layerIndex < layers.length; layerIndex++) {
//       const neurons = nnOutput.getHiddenLayer(layerIndex).getNeurons()
//
//       for (let neuronIndex = 0; neuronIndex < neurons.length; neuronIndex++) {
//         const neuron1 = nnInput1.getHiddenLayer(layerIndex).getNeuron(neuronIndex)
//         const neuron2 = nnInput2.getHiddenLayer(layerIndex).getNeuron(neuronIndex)
//
//         const neuron = nnOutput.getHiddenLayer(layerIndex).getNeuron(neuronIndex)
//         const weights = neuron.getWeights()
//         for (let weightIndex = 0; weightIndex < weights.length; weightIndex++) {
//           if (Math.random() < 0.5) {
//             neuron.setWeight(weightIndex, neuron1.getWeight(weightIndex))
//           } else {
//             neuron.setWeight(weightIndex, neuron2.getWeight(weightIndex))
//           }
//
//           // TODO: нужно ли и можно ли скрещивать биас, тем полее отдельно от весов?
//           if (Math.random() < 0.5) {
//             neuron.setBias(neuron1.getBias())
//           } else {
//             neuron.setBias(neuron2.getBias())
//           }
//         }
//       }
//     }
//
//     return nnOutput
//   }
// }
