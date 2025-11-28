import { Shape } from '../../entities/Shape';
import { ShapeMetricType, ShapeWarehouse } from '../../warehouse/ShapeWarehouse';
import { Specification } from './Specification';

export class MetricRangeSpecification implements Specification {
  constructor(
    private readonly warehouse: ShapeWarehouse,
    private readonly metric: ShapeMetricType,
    private readonly min?: number,
    private readonly max?: number,
  ) {}

  public isSatisfiedBy(shape: Shape): boolean {
    const value = this.warehouse.getMetric(shape.id, this.metric);
    if (value === undefined) {
      return false;
    }
    if (this.min !== undefined && value < this.min) {
      return false;
    }
    if (this.max !== undefined && value > this.max) {
      return false;
    }
    return true;
  }
}
