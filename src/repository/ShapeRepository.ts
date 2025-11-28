import { Shape } from '../entities/Shape';
import { ShapeWarehouse } from '../warehouse/ShapeWarehouse';
import { Comparator } from './comparators/ShapeComparators';
import { Specification } from './specifications/Specification';

export class ShapeRepository {
  private readonly shapes = new Map<string, Shape>();

  constructor(private readonly warehouse: ShapeWarehouse) {}

  public add(shape: Shape): void {
    if (this.shapes.has(shape.id)) {
      throw new Error(`Shape with id ${shape.id} already exists in the repository`);
    }
    this.shapes.set(shape.id, shape);
    shape.addObserver(this.warehouse);
    this.warehouse.storeShape(shape);
  }

  public addMany(shapes: Shape[]): void {
    shapes.forEach((shape) => this.add(shape));
  }

  public removeById(shapeId: string): boolean {
    const shape = this.shapes.get(shapeId);
    if (shape === undefined) {
      return false;
    }
    shape.removeObserver(this.warehouse);
    this.shapes.delete(shapeId);
    this.warehouse.removeShape(shapeId);
    return true;
  }

  public remove(shape: Shape): boolean {
    return this.removeById(shape.id);
  }

  public findById(shapeId: string): Shape | undefined {
    return this.shapes.get(shapeId);
  }

  public list(): Shape[] {
    return Array.from(this.shapes.values());
  }

  public count(): number {
    return this.shapes.size;
  }

  public clear(): void {
    this.shapes.forEach((shape, id) => {
      shape.removeObserver(this.warehouse);
      this.warehouse.removeShape(id);
    });
    this.shapes.clear();
  }

  public query(specification: Specification): Shape[] {
    return this.list().filter((shape) => specification.isSatisfiedBy(shape));
  }

  public sortWith(comparator: Comparator<Shape>): Shape[] {
    return this.list().sort(comparator);
  }
}
