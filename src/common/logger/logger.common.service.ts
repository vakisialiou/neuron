import { Injectable, Logger, Scope } from '@nestjs/common'

@Injectable({ scope: Scope.TRANSIENT })
export class LoggerCommonService extends Logger {
  private stringify(message: string, metadata?: unknown) {
    if (metadata) {
      return `${message}: ${JSON.stringify(metadata)}`
    }
    return message
  }

  public setContext(context: string) {
    this.context = context
    return this
  }

  public error(message: string, metadata?: unknown) {
    return super.error(this.stringify(message, metadata))
  }

  public warn(message: string, metadata?: unknown) {
    return super.warn(this.stringify(message, metadata))
  }

  public log(message: string, metadata?: unknown) {
    return super.log(this.stringify(message, metadata))
  }

  public fatal(message: string, metadata?: unknown) {
    return super.fatal(this.stringify(message, metadata))
  }

  public verbose(message: string, metadata?: unknown) {
    return super.verbose(this.stringify(message, metadata))
  }

  public debug(message: string, metadata?: unknown) {
    return super.debug(this.stringify(message, metadata))
  }
}
