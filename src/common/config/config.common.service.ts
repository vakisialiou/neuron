import { NodeEnv, AppEnv } from '@src/enums'
import { Injectable } from '@nestjs/common'

@Injectable()
export class ConfigCommonService {
  /**
   * The name of the application
   */
  readonly appName: string = process.env.APP_NAME || 'Unknown'
  /**
   * The environment the application is running in
   */
  readonly appEnv: AppEnv = (process.env.APP_ENV as AppEnv) || AppEnv.LOCAL
  /**
   * The environment the node application is running in
   */
  readonly nodeEnv: NodeEnv = (process.env.NODE_ENV as NodeEnv) || NodeEnv.PROD
  /**
   * The prefix of the path of the application
   */
  readonly prefix: string = process.env.API_PREFIX || 'api'
  /**
   * The host the application is running on
   */
  readonly host: string = process.env.HOST || '0.0.0.0'
  /**
   * The port the application is running on
   */
  readonly port: number = parseInt(process.env.PORT || '3000')
  /**
   * The api key to get access to this application
   */
  readonly apiKey: string = process.env.WALLET_API_KEY || ''
}
