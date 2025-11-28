import { Shape } from '../../entities/Shape';
import { CoordinateAxis } from '../../types/coordinates';

export type Comparator<T> = (a: T, b: T) => number;

export const compareById: Comparator<Shape> = (shapeA, shapeB) => shapeA.id.localeCompare(shapeB.id);

export const compareByName: Comparator<Shape> = (shapeA, shapeB) => shapeA.name.localeCompare(
  shapeB.name,
  undefined,
  { sensitivity: 'base' },
);

export const compareByCoordinate = (axis: CoordinateAxis): Comparator<Shape> => (shapeA, shapeB) => {
  const first = shapeA.getReferencePoint()[axis];
  const second = shapeB.getReferencePoint()[axis];
  if (first === second) {
    return 0;
  }
  return first < second ? -1 : 1;
};
