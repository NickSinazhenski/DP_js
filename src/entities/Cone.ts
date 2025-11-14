import { Point } from './Point';
import { Shape } from './Shape';

export class Cone extends Shape {
  constructor(
    id: string,
    public readonly baseCenter: Point,
    public readonly apex: Point,
    public readonly radius: number,
    public readonly height: number,
  ) {
    super(id);
  }
}
