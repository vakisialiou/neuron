import { StockModule } from './modules/stock/stock.module'
import { CoreModule } from '@src/common/core.module'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { Module } from '@nestjs/common'

@Module({
  imports: [CoreModule, StockModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
