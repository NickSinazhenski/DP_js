import { Point } from './Point';

export interface ShapeObserver {
  onShapeUpdated(shape: Shape): void;
}

export abstract class Shape {
  private readonly observers = new Set<ShapeObserver>();

  protected constructor(public readonly id: string, public readonly name: string = id) {}

  public addObserver(observer: ShapeObserver): void {
    this.observers.add(observer);
  }

  public removeObserver(observer: ShapeObserver): void {
    this.observers.delete(observer);
  }

  protected notifyObservers(): void {
    this.observers.forEach((observer) => observer.onShapeUpdated(this));
  }

  public abstract getReferencePoint(): Point;

  public abstract getDefiningPoints(): Point[];
}
