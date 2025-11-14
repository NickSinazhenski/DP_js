import { Point } from './Point';
import { Shape } from './Shape';

export class Triangle extends Shape {
  constructor(id: string, public readonly vertices: [Point, Point, Point]) {
    super(id);
  }
}
