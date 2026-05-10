import { PNG } from 'pngjs'
import * as fs from 'fs'

export function loadImageDataset(files: string[]): { inputs: number[]; targets: number[] }[] {
  const trainingData: { inputs: number[]; targets: number[] }[] = []
  for (const filePath of files) {
    // Извлекаем метку из имени файла, например, "000000-num5.png" -> 5
    const match = filePath.match(/num(\d)\.png$/)
    if (!match) {
      console.log('Skipping file:', filePath)
      continue
    }
    const digit = parseInt(match[1], 10)
    const pixels = loadPngAsInputArray(filePath)
    const targets = new Array(10).fill(0) as number[]
    targets[digit] = 1
    trainingData.push({ inputs: pixels, targets })
  }
  return trainingData
}

// Функция для преобразования PNG в массив (0..1)
export function loadPngAsInputArray(filePath: string): number[] {
  const buffer = fs.readFileSync(filePath)
  const png = PNG.sync.read(buffer)
  const arr: number[] = []
  for (let y = 0; y < png.height; y++) {
    for (let x = 0; x < png.width; x++) {
      const idx = (png.width * y + x) << 2
      // Инвертируем: 0 - белый, 1 - черный (как в MNIST)
      const avg = (png.data[idx] + png.data[idx + 1] + png.data[idx + 2]) / 3
      arr.push(1 - avg / 255)
    }
  }
  return arr
}
