import { describe, test, expect } from '@jest/globals';
import { Cone } from '../src/entities/Cone';
import { Point } from '../src/entities/Point';
import { Triangle } from '../src/entities/Triangle';
import { compareByCoordinate, compareById, compareByName } from '../src/repository/comparators/ShapeComparators';
import { ShapeRepository } from '../src/repository/ShapeRepository';
import { DistanceRangeSpecification } from '../src/repository/specifications/DistanceRangeSpecification';
import { IdSpecification } from '../src/repository/specifications/IdSpecification';
import { MetricRangeSpecification } from '../src/repository/specifications/MetricRangeSpecification';
import { NameSpecification } from '../src/repository/specifications/NameSpecification';
import { QuadrantSpecification } from '../src/repository/specifications/QuadrantSpecification';
import { TriangleService } from '../src/services/TriangleService';
import { ConeService } from '../src/services/ConeService';
import { CalculationValidator } from '../src/validators/CalculationValidator';
import { TriangleValidator } from '../src/validators/TriangleValidator';
import { ConeValidator } from '../src/validators/ConeValidator';
import { ShapeWarehouse } from '../src/warehouse/ShapeWarehouse';

const calculationValidator = new CalculationValidator();
const triangleValidator = new TriangleValidator();
const coneValidator = new ConeValidator();
const triangleService = new TriangleService(calculationValidator, triangleValidator);
const coneService = new ConeService(calculationValidator, coneValidator);
const warehouse = ShapeWarehouse.initialize(triangleService, coneService);

const buildRepository = (): ShapeRepository => {
  warehouse.clear();
  return new ShapeRepository(warehouse);
};

describe('ShapeRepository and specifications', () => {
  test('adds shapes, stores metrics, and reacts to updates', () => {
    const repository = buildRepository();
    const triangle = new Triangle('t-observer', [
      new Point(0, 0),
      new Point(3, 0),
      new Point(0, 4),
    ]);

    repository.add(triangle);
    const metrics = warehouse.getMetrics(triangle.id);
    expect(metrics?.area).toBeCloseTo(6);
    expect(metrics?.perimeter).toBeCloseTo(12);

    triangle.updateVertex(2, new Point(0, 5));
    const updatedMetrics = warehouse.getMetrics(triangle.id);
    expect(updatedMetrics?.area).toBeCloseTo(7.5);
    expect(updatedMetrics?.perimeter).toBeCloseTo(13.83095, 4);
  });

  test('queries and sorts shapes using specifications and comparators', () => {
    const repository = buildRepository();
    const triangleA = new Triangle('alpha', [
      new Point(1, 1),
      new Point(3, 1),
      new Point(1, 4),
    ]);
    const triangleB = new Triangle('beta', [
      new Point(-3, 1),
      new Point(-1, 1),
      new Point(-2, 4),
    ]);
    const cone = new Cone(
      'cone',
      new Point(1, 1, 1),
      new Point(1, 1, 4),
      2,
      3,
      'ConeName',
    );
    repository.add(triangleA);
    repository.add(triangleB);
    repository.add(cone);

    expect(repository.query(new IdSpecification('alpha'))).toHaveLength(1);
    expect(repository.query(new NameSpecification('ConeName'))).toHaveLength(1);
    expect(repository.query(new QuadrantSpecification(1))).toHaveLength(2);

    const perimeterRange = new MetricRangeSpecification(warehouse, 'perimeter', 5, 50);
    const closeToOrigin = new DistanceRangeSpecification(0, 2);
    expect(repository.query(perimeterRange)).toHaveLength(2);
    expect(repository.query(closeToOrigin)).toHaveLength(2);

    const byId = repository.sortWith(compareById).map((shape) => shape.id);
    const byName = repository.sortWith(compareByName).map((shape) => shape.name);
    const byX = repository.sortWith(compareByCoordinate('x')).map((shape) => shape.id);

    expect(byId).toEqual(['alpha', 'beta', 'cone']);
    expect(byName).toEqual(['alpha', 'beta', 'ConeName']);
    expect(byX[0]).toBe('beta');
  });

  test('removes shapes and clears warehouse records', () => {
    const repository = buildRepository();
    const triangle = new Triangle('gamma', [
      new Point(1, 1),
      new Point(2, 1),
      new Point(1, 2),
    ]);
    repository.add(triangle);
    expect(repository.count()).toBe(1);

    expect(repository.removeById(triangle.id)).toBe(true);
    expect(repository.count()).toBe(0);
    expect(warehouse.getMetrics(triangle.id)).toBeUndefined();
  });
});
