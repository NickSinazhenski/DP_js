import { Point } from './Point';
import { Shape } from './Shape';

export class Triangle extends Shape {
  private verticesData: [Point, Point, Point];

  constructor(id: string, vertices: [Point, Point, Point], name?: string) {
    super(id, name);
    this.verticesData = vertices;
  }

  public get vertices(): [Point, Point, Point] {
    return [...this.verticesData] as [Point, Point, Point];
  }

  public updateVertices(vertices: [Point, Point, Point]): void {
    this.verticesData = vertices;
    this.notifyObservers();
  }

  public updateVertex(index: number, point: Point): void {
    if (index < 0 || index > 2) {
      throw new RangeError('Vertex index must be between 0 and 2');
    }
    const updated = [...this.verticesData] as [Point, Point, Point];
    updated[index] = point;
    this.verticesData = updated;
    this.notifyObservers();
  }

  public getReferencePoint(): Point {
    return this.verticesData[0];
  }

  public getDefiningPoints(): Point[] {
    return [...this.verticesData];
  }
}
