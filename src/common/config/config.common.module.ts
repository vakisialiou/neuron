import { ConfigCommonService } from './config.common.service'
import { ConfigModule } from '@nestjs/config'
import { Module } from '@nestjs/common'

@Module({
  imports: [ConfigModule.forRoot()],
  providers: [ConfigCommonService],
  exports: [ConfigCommonService],
})
export class ConfigCommonModule {}
