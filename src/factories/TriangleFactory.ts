import { Point } from '../entities/Point';
import { Triangle } from '../entities/Triangle';
import { ShapeFactory } from './ShapeFactory';
import { TriangleValidator } from '../validators/TriangleValidator';

export class TriangleFactory implements ShapeFactory<Triangle> {
  public readonly type = 'triangle';

  constructor(private readonly validator: TriangleValidator) {}

  public create(id: string, values: number[]): Triangle {
    this.validator.ensureValuesCount(values);
    const coords = values as [number, number, number, number, number, number];
    const [x1, y1, x2, y2, x3, y3] = coords;
    const vertices: [Point, Point, Point] = [
      new Point(x1, y1),
      new Point(x2, y2),
      new Point(x3, y3),
    ];
    this.validator.ensureVertices(vertices);
    return new Triangle(id, vertices);
  }
}
