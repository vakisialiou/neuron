// import { NnSupervisedService } from '../../rnn/nn-supervised.service'
// import { ActivationSigmoid } from '../../rnn/activation/activation-sigmoid.service'
// import { MetricsHelperService } from '../../helpers/metrics-helper.service'
// import { ActivationReLU } from '../../rnn/activation/activation-relu.service'
// import { CommandRunner, Option } from 'nest-commander'
// import { Logger } from '@nestjs/common'
//
// export interface NNSAbstractOptions {
//   rate: number
// }
//
// export abstract class NNSAbstract extends CommandRunner {
//   protected metrics: MetricsHelperService
//
//   constructor(protected readonly logger: Logger) {
//     super()
//
//     this.metrics = new MetricsHelperService()
//   }
//
//   createNN(options: NNSAbstractOptions): NnSupervisedService {
//     const nn = new NnSupervisedService({
//       inputLayer: { neuronsCount: 784 },
//       hiddenLayers: [{ neuronsCount: 128 }, { neuronsCount: 128 }],
//       outputLayer: { neuronsCount: 10 },
//       learningRate: options.rate,
//       isRecurrent: false,
//     })
//
//     nn.setNeuronHiddenActivation(ActivationReLU)
//     nn.setNeuronOutputActivation(ActivationSigmoid)
//     return nn
//   }
//
//   @Option({
//     flags: '-r, --rate [number]',
//     description: 'Learning rate.',
//     defaultValue: 0.00004,
//   })
//   parseRate(val: string): number {
//     return Number(val)
//   }
// }
