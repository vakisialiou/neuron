import { HttpCoreModule } from './http/http.core.module'
import { Module } from '@nestjs/common'

@Module({
  imports: [HttpCoreModule],
})
export class CoreModule {}
