import { describe, test, expect } from '@jest/globals';
import { Point } from '../src/entities/Point';
import { Cone } from '../src/entities/Cone';
import { ConeValidator } from '../src/validators/ConeValidator';
import { ValidationException } from '../src/exceptions/ValidationException';

describe('ConeValidator', () => {
  test('validates axis alignment and detects coordinate plane', () => {
    const validator = new ConeValidator();
    const baseCenter = new Point(0, 0, 0);
    const apex = new Point(0, 0, 4);
    const cone = new Cone('cone', baseCenter, apex, 2, 4);

    expect(() => validator.ensureAxisAlignment(baseCenter, apex)).not.toThrow();
    expect(() => validator.ensureDimensions(cone.radius, cone.height)).not.toThrow();
    expect(() => validator.ensureHeightConsistency(baseCenter, apex, cone.height)).not.toThrow();
    expect(validator.detectCoordinatePlane(cone)).toBe('xy');
  });

  test('rejects invalid parameters', () => {
    const validator = new ConeValidator();
    const skewBase = new Point(1, 0, 0);
    const skewApex = new Point(0, 0, 2);

    expect(() => validator.ensureValuesCount([1, 2, 3])).toThrow(ValidationException);
    expect(() => validator.ensureDimensions(-2, 3)).toThrow(ValidationException);
    expect(() => validator.ensureAxisAlignment(skewBase, skewApex)).toThrow(ValidationException);
    expect(() => validator.ensureHeightConsistency(skewBase, skewApex, 10)).toThrow(ValidationException);
  });
});
