import { Cone } from '../entities/Cone';
import { Point } from '../entities/Point';
import { ShapeCreationException } from '../exceptions/ShapeCreationException';
import { CalculationValidator } from '../validators/CalculationValidator';
import { ConeValidator, CoordinatePlane } from '../validators/ConeValidator';
import { EPSILON } from '../utils/math';
import { CoordinateAxis } from '../types/coordinates';

export interface VolumeRatio {
  upperVolume: number;
  lowerVolume: number;
  ratio: number;
}

export class ConeService {
  constructor(
    private readonly calculationValidator: CalculationValidator,
    private readonly coneValidator: ConeValidator,
  ) {}

  public calculateSurfaceArea(cone: Cone): number {
    const slantHeight = Math.sqrt(cone.radius ** 2 + cone.height ** 2);
    const surfaceArea = Math.PI * cone.radius * (cone.radius + slantHeight);
    this.calculationValidator.ensurePositive(surfaceArea, 'Cone surface area');
    return surfaceArea;
  }

  public calculateVolume(cone: Cone): number {
    const volume = (Math.PI * cone.radius ** 2 * cone.height) / 3;
    this.calculationValidator.ensurePositive(volume, 'Cone volume');
    return volume;
  }

  public calculateVolumeRatio(cone: Cone, planeHeight: number): VolumeRatio {
    if (planeHeight <= 0 || planeHeight >= cone.height) {
      throw new ShapeCreationException('Plane height must be between 0 and the cone height');
    }
    const totalVolume = this.calculateVolume(cone);
    const heightRatio = planeHeight / cone.height;
    const upperVolume = totalVolume * heightRatio ** 3;
    const lowerVolume = totalVolume - upperVolume;
    this.calculationValidator.ensurePositive(upperVolume, 'Upper section volume');
    this.calculationValidator.ensurePositive(lowerVolume, 'Lower section volume');
    const ratio = upperVolume / lowerVolume;
    this.calculationValidator.ensurePositive(ratio, 'Volume ratio');
    return {
      upperVolume,
      lowerVolume,
      ratio,
    };
  }

  public isValidCone(cone: Cone): boolean {
    try {
      this.coneValidator.ensureAxisAlignment(cone.baseCenter, cone.apex);
      this.coneValidator.ensureDimensions(cone.radius, cone.height);
      this.coneValidator.ensureHeightConsistency(cone.baseCenter, cone.apex, cone.height);
      return true;
    } catch (error) {
      return false;
    }
  }

  public detectBaseCoordinatePlane(cone: Cone): CoordinatePlane | null {
    return this.coneValidator.detectCoordinatePlane(cone);
  }

  public intersectsOnlyOneAxis(cone: Cone, distance: number): boolean {
    if (distance <= 0) {
      return false;
    }
    const axes: CoordinateAxis[] = ['x', 'y', 'z'];
    const intersections = axes.filter((axis) => this.intersectsAxis(cone, axis, distance));
    return intersections.length === 1;
  }

  private intersectsAxis(cone: Cone, axis: CoordinateAxis, distance: number): boolean {
    const axisChecks = [cone.baseCenter, cone.apex].map((point) => this.isPointOnAxis(point, axis, distance));
    return axisChecks.some((value) => value);
  }

  private isPointOnAxis(point: Point, axis: CoordinateAxis, distance: number): boolean {
    if (axis === 'x') {
      return Math.abs(point.y) <= EPSILON && Math.abs(point.z) <= EPSILON && Math.abs(point.x) <= distance;
    }
    if (axis === 'y') {
      return Math.abs(point.x) <= EPSILON && Math.abs(point.z) <= EPSILON && Math.abs(point.y) <= distance;
    }
    return Math.abs(point.x) <= EPSILON && Math.abs(point.y) <= EPSILON && Math.abs(point.z) <= distance;
  }
}
