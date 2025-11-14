import { Cone } from '../entities/Cone';
import { Point } from '../entities/Point';
import { ShapeFactory } from './ShapeFactory';
import { ConeValidator } from '../validators/ConeValidator';

export class ConeFactory implements ShapeFactory<Cone> {
  public readonly type = 'cone';

  constructor(private readonly validator: ConeValidator) {}

  public create(id: string, values: number[]): Cone {
    this.validator.ensureValuesCount(values);
    const coords = values as [
      number,
      number,
      number,
      number,
      number,
      number,
      number,
      number,
    ];
    const baseCenter = new Point(coords[0], coords[1], coords[2]);
    const apex = new Point(coords[3], coords[4], coords[5]);
    const radius = coords[6];
    const height = coords[7];
    this.validator.ensureDimensions(radius, height);
    this.validator.ensureAxisAlignment(baseCenter, apex);
    this.validator.ensureHeightConsistency(baseCenter, apex, height);
    return new Cone(id, baseCenter, apex, radius, height);
  }
}
