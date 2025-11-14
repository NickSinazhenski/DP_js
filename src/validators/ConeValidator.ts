import { Cone } from '../entities/Cone';
import { Point } from '../entities/Point';
import { ValidationException } from '../exceptions/ValidationException';
import { EPSILON } from '../utils/math';

export type CoordinatePlane = 'xy' | 'yz' | 'xz';

export class ConeValidator {
  public ensureValuesCount(values: number[]): void {
    if (values.length !== 8) {
      throw new ValidationException('Cone line must contain 8 numeric values');
    }
  }

  public ensureDimensions(radius: number, height: number): void {
    if (radius <= 0 || height <= 0) {
      throw new ValidationException('Cone dimensions must be positive');
    }
  }

  public ensureAxisAlignment(baseCenter: Point, apex: Point): void {
    const sameX = Math.abs(baseCenter.x - apex.x) <= EPSILON;
    const sameY = Math.abs(baseCenter.y - apex.y) <= EPSILON;
    if (!sameX || !sameY) {
      throw new ValidationException('Cone axis must be parallel to the Z axis');
    }
  }

  public ensureHeightConsistency(baseCenter: Point, apex: Point, height: number): void {
    const actualHeight = Math.abs(baseCenter.z - apex.z);
    const matches = Math.abs(actualHeight - height) <= EPSILON;
    if (!matches) {
      throw new ValidationException('Specified cone height is inconsistent with apex and base center');
    }
  }

  public detectCoordinatePlane(cone: Cone): CoordinatePlane | null {
    if (Math.abs(cone.baseCenter.z) <= EPSILON) {
      return 'xy';
    }
    return null;
  }
}
