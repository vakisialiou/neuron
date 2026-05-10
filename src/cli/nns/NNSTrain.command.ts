// import { NnSupervisedService } from '../../rnn/nn-supervised.service'
// import { LearningRateHelperService } from '../../helpers/learning-rate-helper.service'
// import { NNSAbstract, NNSAbstractOptions } from './NNS.abstract'
// import { loadImageDataset } from '../../lib/png'
// import { Command, Option } from 'nest-commander'
// import { chunkArray } from '../../lib/arr'
// import { Logger } from '@nestjs/common'
// import * as path from 'path'
// import * as fs from 'fs'
//
// interface ISerialize {
//   nn: NnSupervisedService
// }
//
// interface NNSTrainCommandOptions extends NNSAbstractOptions {
//   name: string
//   batch: number
//   epochs: number
//   debug: boolean
// }
//
// @Command({ name: 'nns-train', description: 'Starts training of Neural Network Supervised.' })
// export class NNSTrainCommand extends NNSAbstract {
//   constructor(logger: Logger) {
//     super(logger)
//   }
//
//   async run(passedParam: string[], options: NNSTrainCommandOptions): Promise<void> {
//     this.logger.log(`🔧 Training NNS... ${JSON.stringify(options)}`)
//
//     const baseDir = path.join(__dirname, `../../../tmp/${options.name}`)
//     if (!fs.existsSync(baseDir)) {
//       fs.mkdirSync(baseDir, { recursive: true })
//     }
//
//     const epochsDir = path.join(baseDir, `epochs`)
//     if (!fs.existsSync(epochsDir)) {
//       fs.mkdirSync(epochsDir, { recursive: true })
//     }
//
//     const mainFilePath = path.join(baseDir, `main.json`)
//     const mnistTrains = [
//       path.join(__dirname, '../../../public/mnist_train'),
//       path.join(__dirname, '../../../public/mnist_custom'),
//     ]
//
//     const nn = this.createNN(options)
//
//     const rateHelper = new LearningRateHelperService({
//       initialRate: options.rate,
//       factor: 0.5,
//       patience: 10,
//       minRate: 1e-7,
//     })
//
//     if (!fs.existsSync(mainFilePath)) {
//       nn.init()
//     } else {
//       const json = JSON.parse(fs.readFileSync(mainFilePath, 'utf8')) as ISerialize
//       nn.deserialize(json.nn).setLearningRate(options.rate)
//     }
//
//     nn.on('epoch-start', ({ epoch }: { epoch: number }) => {
//       this.logger.log(`Epoch: ${epoch} started. Learning Rate: ${nn.getLearningRate()}`)
//       fs.writeFileSync(mainFilePath, JSON.stringify({ nn: nn.serialize() }))
//       this.logger.log(`Saved Model: [${mainFilePath}]`)
//     })
//
//     nn.on('epoch-end', () => {
//       const metricsManager = nn.getMetricsManager()
//
//       this.logger.log(this.metrics.generateReport(metricsManager))
//
//       const analysis = this.metrics.analyzeTraining(metricsManager)
//       const lastEpoch = metricsManager.getLastEpoch()
//
//       nn.setLearningRate(rateHelper.step(lastEpoch.trainLoss))
//
//       if (analysis.bestEpoch === lastEpoch.epoch) {
//         if (!analysis.isConverging || analysis.isOverfitting || analysis.isUnderfitting) {
//           return
//         }
//
//         const metrics = this.metrics.evaluateMetrics(metricsManager)
//         if (Number(metrics.accuracy.value) < 0.85) {
//           return
//         }
//
//         const filePath = path.join(epochsDir, `${lastEpoch.epoch}-${metrics.accuracy.quality}.json`)
//         fs.writeFileSync(filePath, JSON.stringify({ nn: nn.serialize() }))
//         this.logger.log(`Saved Epoch Model [${filePath}]`)
//       }
//     })
//
//     nn.on('train-end', () => {
//       fs.writeFileSync(mainFilePath, JSON.stringify({ nn: nn.serialize() }))
//       this.logger.log(`Saved Model: [${mainFilePath}]`)
//     })
//
//     let files = mnistTrains
//       .map((mnistTrain) => {
//         const images = fs.readdirSync(mnistTrain).filter((f) => f.endsWith('.png'))
//         return images.map((file) => path.join(mnistTrain, file))
//       })
//       .flat()
//
//     if (options.debug) {
//       files = files.slice(0, 2000)
//     }
//
//     const chunks = chunkArray<string>(files, options.batch)
//     await nn.train<string>(options.epochs, chunks, async (files) => {
//       return Promise.resolve(loadImageDataset(files))
//     })
//
//     this.logger.log('✅ Train End.')
//   }
//
//   @Option({
//     flags: '-e, --epochs [number]',
//     description: 'Number of epochs to train.',
//     defaultValue: 10,
//   })
//   parseEpochs(val: string): number {
//     return Number(val)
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
//
//   @Option({
//     flags: '-d, --debug [boolean]',
//     description: 'Debug mode.',
//     defaultValue: false,
//   })
//   parseDebug(val: string): boolean {
//     return val === 'true' || val === '1'
//   }
// }
