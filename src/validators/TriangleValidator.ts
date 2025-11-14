import { Point } from '../entities/Point';
import { Triangle } from '../entities/Triangle';
import { ValidationException } from '../exceptions/ValidationException';
import { EPSILON, calculate2DTriangleArea, calculateDistance } from '../utils/math';

export class TriangleValidator {
  public ensureValuesCount(values: number[]): void {
    if (values.length !== 6) {
      throw new ValidationException('Triangle line must contain 6 numeric values');
    }
  }

  public ensureVertices(vertices: [Point, Point, Point]): void {
    const area = calculate2DTriangleArea(vertices[0], vertices[1], vertices[2]);
    if (area <= EPSILON) {
      throw new ValidationException('Provided points do not form a triangle');
    }
  }

  public ensureSides(triangle: Triangle): void {
    const [sideA, sideB, sideC] = this.getSideLengths(triangle);
    if (sideA <= EPSILON || sideB <= EPSILON || sideC <= EPSILON) {
      throw new ValidationException('Triangle sides must be positive');
    }
  }

  public getSideLengths(triangle: Triangle): [number, number, number] {
    const [pointA, pointB, pointC] = triangle.vertices;
    const sideA = calculateDistance(pointA, pointB);
    const sideB = calculateDistance(pointB, pointC);
    const sideC = calculateDistance(pointC, pointA);
    return [sideA, sideB, sideC];
  }
}
