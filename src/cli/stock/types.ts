
export type ITrainRawItem = {
  datetime: string,
  open: string,
  high: string,
  low: string,
  close: string,
  volume: string
}

export type ITrainItem = {
  open: number,
  high: number,
  low: number,
  close: number,
  volume: number
}

export type ITrainRange = {
  min: ITrainItem,
  max: ITrainItem
}

export type ITrainRawData = ITrainRawItem[]

export type TChunk = {
  inputs: number[],
  targets: number[],
}
export type TTrainData = TChunk[]
