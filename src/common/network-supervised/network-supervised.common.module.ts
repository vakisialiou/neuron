import { NetworkSupervisedCommonService } from './network-supervised.common.service'
import { ModelConfigService } from './model-config.service'
import { Module, DynamicModule } from '@nestjs/common'
import { PROVIDER_NETWORK_CONFIG } from './providers'
import {ManagerService} from './manager.service'
import { EModelName } from './enums'

@Module({})
export class NetworkSupervisedCommonModule {
  static forRoot(modelName: EModelName): DynamicModule {
    return {
      module: NetworkSupervisedCommonModule,
      providers: [
        ManagerService,
        ModelConfigService,
        {
          provide: PROVIDER_NETWORK_CONFIG,
          useFactory: (factory: ModelConfigService) => {
            return factory.get(modelName)
          },
          inject: [ModelConfigService]
        },
        NetworkSupervisedCommonService
      ],
      exports: [NetworkSupervisedCommonService]
    }
  }
}
