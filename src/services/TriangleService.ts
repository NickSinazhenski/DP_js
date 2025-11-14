import { Triangle } from '../entities/Triangle';
import { ShapeCreationException } from '../exceptions/ShapeCreationException';
import { CalculationValidator } from '../validators/CalculationValidator';
import { TriangleValidator } from '../validators/TriangleValidator';
import { areAlmostEqual, EPSILON } from '../utils/math';

type Axis2D = 'x' | 'y';

export class TriangleService {
  constructor(
    private readonly calculationValidator: CalculationValidator,
    private readonly triangleValidator: TriangleValidator,
  ) {}

  public calculatePerimeter(triangle: Triangle): number {
    this.triangleValidator.ensureVertices(triangle.vertices);
    const [sideA, sideB, sideC] = this.triangleValidator.getSideLengths(triangle);
    const perimeter = sideA + sideB + sideC;
    this.calculationValidator.ensurePositive(perimeter, 'Triangle perimeter');
    return perimeter;
  }

  public calculateArea(triangle: Triangle): number {
    this.triangleValidator.ensureVertices(triangle.vertices);
    const [sideA, sideB, sideC] = this.triangleValidator.getSideLengths(triangle);
    const semiPerimeter = (sideA + sideB + sideC) / 2;
    const squaredArea = semiPerimeter
      * (semiPerimeter - sideA)
      * (semiPerimeter - sideB)
      * (semiPerimeter - sideC);
    if (squaredArea <= 0) {
      throw new ShapeCreationException('Triangle area calculation failed');
    }
    const area = Math.sqrt(squaredArea);
    this.calculationValidator.ensurePositive(area, 'Triangle area');
    return area;
  }

  public isTriangle(triangle: Triangle): boolean {
    try {
      this.triangleValidator.ensureVertices(triangle.vertices);
      return true;
    } catch (error) {
      return false;
    }
  }

  public isRightTriangle(triangle: Triangle): boolean {
    const [sideA, sideB, sideC] = this.sortedSides(triangle);
    const leftSide = sideA ** 2 + sideB ** 2;
    const rightSide = sideC ** 2;
    return areAlmostEqual(leftSide, rightSide);
  }

  public isIsoscelesTriangle(triangle: Triangle): boolean {
    const [sideA, sideB, sideC] = this.triangleValidator.getSideLengths(triangle);
    return areAlmostEqual(sideA, sideB)
      || areAlmostEqual(sideB, sideC)
      || areAlmostEqual(sideA, sideC);
  }

  public isEquilateralTriangle(triangle: Triangle): boolean {
    const [sideA, sideB, sideC] = this.triangleValidator.getSideLengths(triangle);
    return areAlmostEqual(sideA, sideB) && areAlmostEqual(sideB, sideC);
  }

  public isAcuteTriangle(triangle: Triangle): boolean {
    const [sideA, sideB, sideC] = this.sortedSides(triangle);
    const comparison = sideA ** 2 + sideB ** 2 - sideC ** 2;
    return comparison > 0;
  }

  public isObtuseTriangle(triangle: Triangle): boolean {
    const [sideA, sideB, sideC] = this.sortedSides(triangle);
    const comparison = sideA ** 2 + sideB ** 2 - sideC ** 2;
    return comparison < 0;
  }

  public intersectsOnlyOneAxis(triangle: Triangle, distance: number): boolean {
    if (distance <= 0) {
      return false;
    }
    const intersectsX = this.intersectsAxisWithinDistance(triangle, 'x', distance);
    const intersectsY = this.intersectsAxisWithinDistance(triangle, 'y', distance);
    return (intersectsX && !intersectsY) || (!intersectsX && intersectsY);
  }

  private sortedSides(triangle: Triangle): [number, number, number] {
    const lengths = this.triangleValidator.getSideLengths(triangle);
    const sorted = lengths.sort((first, second) => first - second) as [number, number, number];
    return sorted;
  }

  private intersectsAxisWithinDistance(triangle: Triangle, axis: Axis2D, distance: number): boolean {
    const primaryKey = axis === 'x' ? 'y' : 'x';
    const axisKey = axis === 'x' ? 'x' : 'y';
    const vertices = triangle.vertices;
    for (const vertex of vertices) {
      const coordOnAxis = vertex[primaryKey];
      const distanceAlongAxis = Math.abs(vertex[axisKey]);
      if (Math.abs(coordOnAxis) <= EPSILON && distanceAlongAxis <= distance) {
        return true;
      }
    }
    for (let index = 0; index < vertices.length; index += 1) {
      const start = vertices[index]!;
      const end = vertices[(index + 1) % vertices.length]!;
      const startCoord = start[primaryKey];
      const endCoord = end[primaryKey];
      if (Math.abs(startCoord) <= EPSILON && Math.abs(endCoord) <= EPSILON) {
        const minDistance = Math.min(Math.abs(start[axisKey]), Math.abs(end[axisKey]));
        if (minDistance <= distance) {
          return true;
        }
      }
      if (startCoord * endCoord < 0) {
        const ratio = startCoord / (startCoord - endCoord);
        const intersectionPoint = start[axisKey] + ratio * (end[axisKey] - start[axisKey]);
        if (Math.abs(intersectionPoint) <= distance) {
          return true;
        }
      }
    }
    return false;
  }
}
