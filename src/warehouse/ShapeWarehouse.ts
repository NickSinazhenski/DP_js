import { Cone } from '../entities/Cone';
import { Shape, ShapeObserver } from '../entities/Shape';
import { Triangle } from '../entities/Triangle';
import { ConeService } from '../services/ConeService';
import { TriangleService } from '../services/TriangleService';

export type ShapeMetricType = 'area' | 'perimeter' | 'surfaceArea' | 'volume';

export type ShapeMetrics = Partial<Record<ShapeMetricType, number>>;

export class ShapeWarehouse implements ShapeObserver {
  private static instance: ShapeWarehouse | null = null;

  private readonly metrics = new Map<string, ShapeMetrics>();

  private constructor(
    private readonly triangleService: TriangleService,
    private readonly coneService: ConeService,
  ) {}

  public static initialize(
    triangleService: TriangleService,
    coneService: ConeService,
  ): ShapeWarehouse {
    if (ShapeWarehouse.instance === null) {
      ShapeWarehouse.instance = new ShapeWarehouse(triangleService, coneService);
    }
    return ShapeWarehouse.instance;
  }

  public static getInstance(): ShapeWarehouse {
    if (ShapeWarehouse.instance === null) {
      throw new Error('ShapeWarehouse is not initialized');
    }
    return ShapeWarehouse.instance;
  }

  public storeShape(shape: Shape): void {
    const metrics = this.calculateMetrics(shape);
    this.metrics.set(shape.id, metrics);
  }

  public removeShape(shapeId: string): void {
    this.metrics.delete(shapeId);
  }

  public clear(): void {
    this.metrics.clear();
  }

  public getMetrics(shapeId: string): ShapeMetrics | undefined {
    return this.metrics.get(shapeId);
  }

  public getMetric(shapeId: string, metric: ShapeMetricType): number | undefined {
    const metrics = this.metrics.get(shapeId);
    if (metrics === undefined) {
      return undefined;
    }
    return metrics[metric];
  }

  public onShapeUpdated(shape: Shape): void {
    const metrics = this.calculateMetrics(shape);
    this.metrics.set(shape.id, metrics);
  }

  private calculateMetrics(shape: Shape): ShapeMetrics {
    if (shape instanceof Triangle) {
      return {
        area: this.triangleService.calculateArea(shape),
        perimeter: this.triangleService.calculatePerimeter(shape),
      };
    }
    if (shape instanceof Cone) {
      return {
        surfaceArea: this.coneService.calculateSurfaceArea(shape),
        volume: this.coneService.calculateVolume(shape),
      };
    }
    return {};
  }
}
