import { describe, test, expect } from '@jest/globals';
import { Triangle } from '../src/entities/Triangle';
import { Point } from '../src/entities/Point';
import { TriangleService } from '../src/services/TriangleService';
import { CalculationValidator } from '../src/validators/CalculationValidator';
import { TriangleValidator } from '../src/validators/TriangleValidator';
import { ValidationException } from '../src/exceptions/ValidationException';

const buildService = (): TriangleService => new TriangleService(
  new CalculationValidator(),
  new TriangleValidator(),
);

describe('TriangleService', () => {
  test('calculates metrics and identifies triangle types', () => {
    const service = buildService();
    const triangle = new Triangle('t1', [
      new Point(0, 0),
      new Point(3, 0),
      new Point(0, 4),
    ]);

    const area = service.calculateArea(triangle);
    const perimeter = service.calculatePerimeter(triangle);

    expect(area).toBeCloseTo(6);
    expect(perimeter).toBeCloseTo(12);
    expect(service.isRightTriangle(triangle)).toBe(true);
    expect(service.isEquilateralTriangle(triangle)).toBe(false);
  });

  test('distinguishes acute and obtuse triangles and axis intersections', () => {
    const service = buildService();
    const triangle = new Triangle('t2', [
      new Point(0, 2),
      new Point(3, 2),
      new Point(1, 6),
    ]);

    expect(service.isAcuteTriangle(triangle)).toBe(true);
    expect(service.isObtuseTriangle(triangle)).toBe(false);
    expect(service.intersectsOnlyOneAxis(triangle, 1)).toBe(false);
    expect(service.intersectsOnlyOneAxis(triangle, 3)).toBe(true);
  });

  test('rejects degenerate triangles', () => {
    const service = buildService();
    const invalidTriangle = new Triangle('t3', [
      new Point(0, 0),
      new Point(1, 1),
      new Point(2, 2),
    ]);

    expect(service.isTriangle(invalidTriangle)).toBe(false);
    expect(() => service.calculateArea(invalidTriangle)).toThrow(ValidationException);
  });
});
