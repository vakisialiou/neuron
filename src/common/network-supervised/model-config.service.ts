import { IModelConfig } from './interfaces'
import { Injectable } from '@nestjs/common'
import { EModelName } from './enums'

@Injectable()
export class ModelConfigService {
  private readonly map: Record<EModelName, IModelConfig> = {
    [EModelName.STOCK_30D]: {
      modelName: EModelName.STOCK_30D,
      network: {
        inputLayer: {
          neuronsCount: 600
        },
        hiddenLayers: [
          { neuronsCount: 128 },
          { neuronsCount: 64 },
        ],
        outputLayer: {
          neuronsCount: 2
        },
        learningRate: 0.0003,
      }
    },

    [EModelName.STOCK_60D]: {
      modelName: EModelName.STOCK_60D,
      network: {
        inputLayer: {
          neuronsCount: 61
        },
        hiddenLayers: [
          { neuronsCount: 256 }, // Например, начинаем с большей мощности
          { neuronsCount: 128 },
          { neuronsCount: 64 }
        ],
        outputLayer: {
          neuronsCount: 2
        },
        learningRate: 0.0001,
      }
    },

    [EModelName.STOCK_90D]: {
      modelName: EModelName.STOCK_90D,
      network: {
        inputLayer: {
          neuronsCount: 91
        },
        hiddenLayers: [
          { neuronsCount: 512 }, // Модель на большем объеме данных может потребовать более широких слоев
          { neuronsCount: 256 },
          { neuronsCount: 128 }
        ],
        outputLayer: {
          neuronsCount: 2
        },
        learningRate: 0.0001,
      }
    },
  }

  public get(modelName: EModelName): IModelConfig {
    return this.map[modelName]
  }
}
