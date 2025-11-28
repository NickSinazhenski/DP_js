import { describe, test, expect } from '@jest/globals';
import { Cone } from '../src/entities/Cone';
import { Point } from '../src/entities/Point';
import { ShapeCreationException } from '../src/exceptions/ShapeCreationException';
import { ConeService } from '../src/services/ConeService';
import { CalculationValidator } from '../src/validators/CalculationValidator';
import { ConeValidator } from '../src/validators/ConeValidator';

const buildService = (): ConeService => new ConeService(
  new CalculationValidator(),
  new ConeValidator(),
);

describe('ConeService', () => {
  test('calculates metrics and detects axis intersections', () => {
    const service = buildService();
    const cone = new Cone('c1', new Point(0, 0, 5), new Point(0, 0, 1), 3, 4);

    const surfaceArea = service.calculateSurfaceArea(cone);
    const volume = service.calculateVolume(cone);
    const ratio = service.calculateVolumeRatio(cone, 2);

    expect(surfaceArea).toBeGreaterThan(70);
    expect(volume).toBeCloseTo((Math.PI * 3 ** 2 * 4) / 3);
    expect(ratio.upperVolume + ratio.lowerVolume).toBeCloseTo(volume);
    expect(service.detectBaseCoordinatePlane(cone)).toBeNull();
    expect(service.intersectsOnlyOneAxis(cone, 5)).toBe(true);
  });

  test('detects coordinate planes and guards invalid inputs', () => {
    const service = buildService();
    const planeCone = new Cone('c2', new Point(0, 0, 0), new Point(0, 0, -4), 2, 4);
    const invalidCone = new Cone('c3', new Point(1, 0, 4), new Point(0, 0, 0), 3, 4);

    expect(service.detectBaseCoordinatePlane(planeCone)).toBe('xy');
    expect(service.isValidCone(planeCone)).toBe(true);
    expect(service.isValidCone(invalidCone)).toBe(false);
    expect(() => service.calculateVolumeRatio(planeCone, -1)).toThrow(ShapeCreationException);
  });
});
