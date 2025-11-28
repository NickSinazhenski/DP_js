import { Shape } from '../../entities/Shape';
import { Specification } from './Specification';

export class IdSpecification implements Specification {
  private readonly ids: Set<string>;

  constructor(ids: string | string[]) {
    this.ids = new Set(Array.isArray(ids) ? ids : [ids]);
  }

  public isSatisfiedBy(shape: Shape): boolean {
    return this.ids.has(shape.id);
  }
}
