import { Point } from './Point';
import { Shape } from './Shape';

export class Cone extends Shape {
  private baseCenterData: Point;
  private apexData: Point;
  private radiusData: number;
  private heightData: number;

  constructor(
    id: string,
    baseCenter: Point,
    apex: Point,
    radius: number,
    height: number,
    name?: string,
  ) {
    super(id, name);
    this.baseCenterData = baseCenter;
    this.apexData = apex;
    this.radiusData = radius;
    this.heightData = height;
  }

  public get baseCenter(): Point {
    return this.baseCenterData;
  }

  public get apex(): Point {
    return this.apexData;
  }

  public get radius(): number {
    return this.radiusData;
  }

  public get height(): number {
    return this.heightData;
  }

  public updateBaseCenter(point: Point): void {
    this.baseCenterData = point;
    this.notifyObservers();
  }

  public updateApex(point: Point): void {
    this.apexData = point;
    this.notifyObservers();
  }

  public updateRadius(radius: number): void {
    this.radiusData = radius;
    this.notifyObservers();
  }

  public updateHeight(height: number): void {
    this.heightData = height;
    this.notifyObservers();
  }

  public updateDimensions(params: {
    baseCenter?: Point;
    apex?: Point;
    radius?: number;
    height?: number;
  }): void {
    if (params.baseCenter !== undefined) {
      this.baseCenterData = params.baseCenter;
    }
    if (params.apex !== undefined) {
      this.apexData = params.apex;
    }
    if (params.radius !== undefined) {
      this.radiusData = params.radius;
    }
    if (params.height !== undefined) {
      this.heightData = params.height;
    }
    this.notifyObservers();
  }

  public getReferencePoint(): Point {
    return this.baseCenterData;
  }

  public getDefiningPoints(): Point[] {
    return [this.baseCenterData, this.apexData];
  }
}
