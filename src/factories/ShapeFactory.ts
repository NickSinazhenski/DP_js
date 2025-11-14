import { Shape } from '../entities/Shape';
import { ShapeType } from '../types/shapes';

export interface ShapeFactory<T extends Shape> {
  readonly type: ShapeType;
  create(id: string, values: number[]): T;
}
