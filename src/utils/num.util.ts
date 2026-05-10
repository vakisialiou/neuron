export class NumUtil {
  public static normalize(val: number, min: number, max: number): number {
    if (max === min) {
      return 0
    }

    return (val - min) / (max - min)
  }
}
