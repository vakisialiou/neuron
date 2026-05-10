import { Injectable } from '@nestjs/common'
import * as fs from 'fs/promises'
import * as path from 'path'

@Injectable()
export class ManagerService {

  private fileName = `weights.json`

  private generateDir(modelName: string): string {
    return path.join(process.cwd(), `models/${modelName}`)
  }

  private generateFilePath(modelName: string, fileName: string): string {
    const baseDir = this.generateDir(modelName)
    return path.join(baseDir, fileName)
  }

  public async saveModelSnapshot<T = unknown>(modelName: string, snapshot: T): Promise<string> {
    await fs.mkdir(this.generateDir(modelName), { recursive: true })
    const modelPath = this.generateFilePath(modelName, this.fileName)
    await fs.writeFile(modelPath, JSON.stringify(snapshot, undefined, 2), {
      encoding: 'utf8'
    })
    return modelPath
  }

  public async loadModelSnapshot<T>(modelName: string): Promise<T> {
    const modelPath = this.generateFilePath(modelName, this.fileName)
    const data = await fs.readFile(modelPath, { encoding: 'utf8' })
    return JSON.parse(data) as T
  }
}
