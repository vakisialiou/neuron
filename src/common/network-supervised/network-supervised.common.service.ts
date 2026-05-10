import { Injectable, Inject } from '@nestjs/common'
import { ManagerService } from './manager.service'
import {
  NetworkSupervisedService,
  INetwork
} from '@src/nn/networks/supervised/network-supervised.service'
import { PROVIDER_NETWORK_CONFIG } from './providers'
import { IModelConfig } from './interfaces'
import { ActivationOutputSoftmax } from '@src/nn/activation-output/activation-output-softmax.service'
import { ActivationReLU } from '@src/nn/activation/activation-relu.service'

@Injectable()
export class NetworkSupervisedCommonService {
  private readonly instance: NetworkSupervisedService

  constructor(
    @Inject(PROVIDER_NETWORK_CONFIG) private readonly config: IModelConfig,
    private readonly manager: ManagerService
  ) {
    this.instance = new NetworkSupervisedService(config.network)
  }

  public init() {
    this.instance.setNeuronHiddenActivation(new ActivationReLU())
    this.instance.setNeuronOutputActivation(new ActivationReLU())
    this.instance.setOutputActivation(new ActivationOutputSoftmax())
    this.instance.init()
  }

  public async saveModelSnapshot() {
    const snapshot = this.instance.serialize()
    return await this.manager.saveModelSnapshot(this.config.modelName, snapshot)
  }

  public async loadModelSnapshot() {
    const data = await this.manager.loadModelSnapshot<INetwork>(this.config.modelName)
    this.instance.deserialize(data)
    return data
  }

  public getInstance(): NetworkSupervisedService {
      return this.instance
  }
}
