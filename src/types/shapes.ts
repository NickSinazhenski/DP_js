export type ShapeType = 'triangle' | 'cone';

export interface ParsedLine {
  shapeType: ShapeType;
  shapeId: string;
  values: number[];
}
