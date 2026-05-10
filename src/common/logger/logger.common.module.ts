import { LoggerCommonService } from './logger.common.service'
import { Module } from '@nestjs/common'

@Module({
  exports: [LoggerCommonService],
  providers: [LoggerCommonService],
})
export class LoggerCommonModule {}
