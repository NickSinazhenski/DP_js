import { Shape } from '../../entities/Shape';
import { Specification } from './Specification';

export class DistanceRangeSpecification implements Specification {
  constructor(private readonly minDistance = 0, private readonly maxDistance = Infinity) {}

  public isSatisfiedBy(shape: Shape): boolean {
    const referencePoint = shape.getReferencePoint();
    const distance = Math.sqrt(
      referencePoint.x ** 2 + referencePoint.y ** 2 + referencePoint.z ** 2,
    );
    if (distance < this.minDistance) {
      return false;
    }
    if (distance > this.maxDistance) {
      return false;
    }
    return true;
  }
}
