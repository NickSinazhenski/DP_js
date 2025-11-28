import { describe, test, expect } from '@jest/globals';
import { Point } from '../src/entities/Point';
import { Triangle } from '../src/entities/Triangle';
import { TriangleValidator } from '../src/validators/TriangleValidator';
import { ValidationException } from '../src/exceptions/ValidationException';

const buildTriangle = (): Triangle => new Triangle('t1', [
  new Point(0, 0),
  new Point(3, 0),
  new Point(0, 4),
]);

describe('TriangleValidator', () => {
  test('calculates side lengths for a valid triangle', () => {
    const validator = new TriangleValidator();
    const triangle = buildTriangle();

    expect(() => validator.ensureVertices(triangle.vertices)).not.toThrow();
    const [a, b, c] = validator.getSideLengths(triangle);

    expect(a).toBeCloseTo(3);
    expect(b).toBeCloseTo(5);
    expect(c).toBeCloseTo(4);
  });

  test('rejects invalid value counts and degenerate triangles', () => {
    const validator = new TriangleValidator();
    const invalidTriangle = new Triangle('flat', [
      new Point(0, 0),
      new Point(1, 1),
      new Point(2, 2),
    ]);

    expect(() => validator.ensureValuesCount([0, 1, 2])).toThrow(ValidationException);
    expect(() => validator.ensureVertices(invalidTriangle.vertices)).toThrow(ValidationException);
  });
});
