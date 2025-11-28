import { Point } from '../../entities/Point';
import { Shape } from '../../entities/Shape';
import { EPSILON } from '../../utils/math';
import { Specification } from './Specification';

export type Quadrant = 1 | 2 | 3 | 4;

export class QuadrantSpecification implements Specification {
  constructor(private readonly quadrant: Quadrant) {}

  public isSatisfiedBy(shape: Shape): boolean {
    return shape.getDefiningPoints().every((point) => this.isPointInQuadrant(point));
  }

  private isPointInQuadrant(point: Point): boolean {
    const { x, y } = point;
    if (Math.abs(x) <= EPSILON || Math.abs(y) <= EPSILON) {
      return false;
    }
    if (this.quadrant === 1) {
      return x > 0 && y > 0;
    }
    if (this.quadrant === 2) {
      return x < 0 && y > 0;
    }
    if (this.quadrant === 3) {
      return x < 0 && y < 0;
    }
    return x > 0 && y < 0;
  }
}
