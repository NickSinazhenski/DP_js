import { Shape } from '../../entities/Shape';
import { Specification } from './Specification';

export class NameSpecification implements Specification {
  private readonly names: Set<string>;

  constructor(names: string | string[]) {
    this.names = new Set(Array.isArray(names) ? names : [names]);
  }

  public isSatisfiedBy(shape: Shape): boolean {
    return this.names.has(shape.name);
  }
}
