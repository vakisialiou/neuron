import { INetworkOptions } from '../../../nn/networks/supervised/network-supervised.service'
import { EModelName } from '../enums'

export interface IModelConfig {
  modelName: EModelName
  network: INetworkOptions
}
