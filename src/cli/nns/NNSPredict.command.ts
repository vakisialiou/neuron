// import { NnSupervisedService } from '../../rnn/nn-supervised.service'
// // import { CrossHelperService } from './../../modules/rnn/helpers/cross-helper.service'
// import { NNSAbstract, NNSAbstractOptions } from './NNS.abstract'
// import { loadImageDataset } from '../../lib/png'
// import { Command, Option } from 'nest-commander'
// import { chunkArray } from '../../lib/arr'
// import { Logger } from '@nestjs/common'
// import * as path from 'path'
// import * as fs from 'fs'
// // import { ActivationSigmoid } from '../../modules/rnn/activation/activation-sigmoid.service'
// // import { ActivationReLU } from '../../modules/rnn/activation/activation-relu.service'
//
// interface ISerialize {
//   nn: NnSupervisedService
// }
//
// interface NNSPredictCommandOptions extends NNSAbstractOptions {
//   name: string
//   batch: number
// }
//
// @Command({ name: 'nns-predict', description: 'Starts predicting of Neural Network Supervised.' })
// export class NNSPredictCommand extends NNSAbstract {
//   constructor(logger: Logger) {
//     super(logger)
//   }
//
//   async run(passedParam: string[], options: NNSPredictCommandOptions): Promise<void> {
//     this.logger.log(`🔧 Predicting NNS... ${JSON.stringify(options)}`)
//
//     // const nnOutput = this.createNN(options).init()
//
//     // const nnInput1 = new NeuralNetworkSupervisedService()
//     // nnInput1.setNeuronHiddenActivation(ActivationReLU)
//     // nnInput1.setNeuronOutputActivation(ActivationSigmoid)
//
//     // const tmp1 = path.join(__dirname, `../../../tmp/model-3/epochs/397-excellent.json`)
//     // const json1 = JSON.parse(fs.readFileSync(tmp1, 'utf8')) as ISerialize
//     // nnInput1.deserialize(json1.nn)
//
//     // const nnInput2 = new NeuralNetworkSupervisedService()
//     // nnInput2.setNeuronHiddenActivation(ActivationReLU)
//     // nnInput2.setNeuronOutputActivation(ActivationSigmoid)
//
//     // const tmp2 = path.join(__dirname, `../../../tmp/model-4/epochs/399-excellent.json`)
//     // const json2 = JSON.parse(fs.readFileSync(tmp2, 'utf8')) as ISerialize
//     // nnInput2.deserialize(json2.nn)
//
//     // const nn = CrossHelperService.run(nnOutput, nnInput1, nnInput2)
//
//     const tmp = path.join(__dirname, `../../../tmp/${options.name}.json`)
//     const mnistTrains = [path.join(__dirname, '../../../public/mnist_test')]
//
//     const nn = this.createNN(options)
//     const json = JSON.parse(fs.readFileSync(tmp, 'utf8')) as ISerialize
//     nn.deserialize(json.nn)
//
//     const files = mnistTrains
//       .map((mnistTrain) => {
//         const images = fs.readdirSync(mnistTrain).filter((f) => f.endsWith('.png'))
//         return images.map((file) => path.join(mnistTrain, file))
//       })
//       .flat()
//
//     const chunks = chunkArray<string>(files, options.batch)
//
//     let total = 0
//     let successCount = 0
//
//     for (const files of chunks) {
//       const dataset = loadImageDataset(files)
//       for (const data of dataset) {
//         const predicts = nn.predict(data.inputs)
//         const maxIndex = predicts.indexOf(Math.max(...predicts))
//         const targetIndex = data.targets.indexOf(Math.max(...data.targets))
//         const success = maxIndex === targetIndex
//         if (success) {
//           successCount++
//         }
//         total++
//         // this.logger.log({ success, maxIndex, targetIndex })
//       }
//     }
//
//     this.logger.log('✅ Predict End.')
//     const percent = (successCount / total) * 100
//     this.logger.log(
//       `Всего: ${total}, Успешных: ${successCount}, Процент успешных тестов: ${percent.toFixed(2)}%`,
//     )
//     return Promise.resolve()
//   }
//
//   @Option({
//     flags: '-b, --batch [number]',
//     description: 'Batch size to train.',
//     defaultValue: 3000,
//   })
//   parseBatchSize(val: string): number {
//     return Number(val)
//   }
//
//   @Option({
//     flags: '-n, --name [string]',
//     description: 'Name of the model.',
//     required: true,
//   })
//   parseName(val: string): string {
//     return val
//   }
// }
