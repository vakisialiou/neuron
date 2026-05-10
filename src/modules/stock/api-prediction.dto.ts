import { IsArray, ArrayNotEmpty } from 'class-validator'

export class ApiPredictionDto {
  @IsArray()
  @ArrayNotEmpty()
  data: number[]
}
