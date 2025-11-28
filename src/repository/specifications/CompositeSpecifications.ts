import { Shape } from '../../entities/Shape';
import { Specification } from './Specification';

export class AndSpecification implements Specification {
  constructor(private readonly specifications: Specification[]) {}

  public isSatisfiedBy(shape: Shape): boolean {
    return this.specifications.every((specification) => specification.isSatisfiedBy(shape));
  }
}

export class OrSpecification implements Specification {
  constructor(private readonly specifications: Specification[]) {}

  public isSatisfiedBy(shape: Shape): boolean {
    return this.specifications.some((specification) => specification.isSatisfiedBy(shape));
  }
}
