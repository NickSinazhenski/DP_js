import { Cone } from './entities/Cone';
import { Triangle } from './entities/Triangle';
import { CustomException } from './exceptions/CustomException';
import { ShapeCreationException } from './exceptions/ShapeCreationException';
import { ConeFactory } from './factories/ConeFactory';
import { ShapeFactory } from './factories/ShapeFactory';
import { TriangleFactory } from './factories/TriangleFactory';
import { compareByCoordinate, compareById, compareByName } from './repository/comparators/ShapeComparators';
import { ShapeRepository } from './repository/ShapeRepository';
import { DistanceRangeSpecification } from './repository/specifications/DistanceRangeSpecification';
import { IdSpecification } from './repository/specifications/IdSpecification';
import { MetricRangeSpecification } from './repository/specifications/MetricRangeSpecification';
import { NameSpecification } from './repository/specifications/NameSpecification';
import { QuadrantSpecification } from './repository/specifications/QuadrantSpecification';
import { AndSpecification } from './repository/specifications/CompositeSpecifications';
import { ConeService } from './services/ConeService';
import { TriangleService } from './services/TriangleService';
import { ShapeType } from './types/shapes';
import { FileParser } from './utils/FileParser';
import { logger } from './utils/logger';
import { CalculationValidator } from './validators/CalculationValidator';
import { ConeValidator } from './validators/ConeValidator';
import { TriangleValidator } from './validators/TriangleValidator';
import { ShapeWarehouse } from './warehouse/ShapeWarehouse';

const DATA_FILE = 'data/shapes.txt';
const AXIS_INTERSECTION_DISTANCE = 5;
const VOLUME_PLANE_RATIO = 0.5;

const calculationValidator = new CalculationValidator();
const triangleValidator = new TriangleValidator();
const coneValidator = new ConeValidator();
const triangleFactory = new TriangleFactory(triangleValidator);
const coneFactory = new ConeFactory(coneValidator);
const triangleService = new TriangleService(calculationValidator, triangleValidator);
const coneService = new ConeService(calculationValidator, coneValidator);
const warehouse = ShapeWarehouse.initialize(triangleService, coneService);
const repository = new ShapeRepository(warehouse);

const factories = new Map<ShapeType, ShapeFactory<Triangle | Cone>>([
  ['triangle', triangleFactory],
  ['cone', coneFactory],
]);

const fileParser = new FileParser(DATA_FILE);

const processTriangle = (triangle: Triangle): void => {
  const metrics = warehouse.getMetrics(triangle.id);
  const area = metrics?.area ?? triangleService.calculateArea(triangle);
  const perimeter = metrics?.perimeter ?? triangleService.calculatePerimeter(triangle);
  const isTriangle = triangleService.isTriangle(triangle);
  const isRight = triangleService.isRightTriangle(triangle);
  const isIsosceles = triangleService.isIsoscelesTriangle(triangle);
  const isEquilateral = triangleService.isEquilateralTriangle(triangle);
  const isAcute = triangleService.isAcuteTriangle(triangle);
  const isObtuse = triangleService.isObtuseTriangle(triangle);
  const intersectsAxis = triangleService.intersectsOnlyOneAxis(triangle, AXIS_INTERSECTION_DISTANCE);
  logger.info({
    id: triangle.id,
    type: 'triangle',
    metrics: {
      area,
      perimeter,
      isTriangle,
      isRight,
      isIsosceles,
      isEquilateral,
      isAcute,
      isObtuse,
      intersectsAxis,
    },
  }, 'Triangle processed');
};

const processCone = (cone: Cone): void => {
  const metrics = warehouse.getMetrics(cone.id);
  const surfaceArea = metrics?.surfaceArea ?? coneService.calculateSurfaceArea(cone);
  const volume = metrics?.volume ?? coneService.calculateVolume(cone);
  const planeHeight = cone.height * VOLUME_PLANE_RATIO;
  const volumeRatio = coneService.calculateVolumeRatio(cone, planeHeight);
  const isValid = coneService.isValidCone(cone);
  const basePlane = coneService.detectBaseCoordinatePlane(cone);
  const intersectsAxis = coneService.intersectsOnlyOneAxis(cone, AXIS_INTERSECTION_DISTANCE);
  logger.info({
    id: cone.id,
    type: 'cone',
    metrics: {
      surfaceArea,
      volume,
      volumeRatio,
      isValid,
      basePlane,
      intersectsAxis,
    },
  }, 'Cone processed');
};

const processLine = (line: string, index: number): void => {
  if (line.trim().length === 0) {
    return;
  }
  try {
    const parsed = fileParser.parseLine(line);
    const factory = factories.get(parsed.shapeType);
    if (factory === undefined) {
      throw new ShapeCreationException(`No factory registered for type ${parsed.shapeType}`);
    }
    if (parsed.shapeType === 'triangle') {
      const triangle = factory.create(parsed.shapeId, parsed.values) as Triangle;
      repository.add(triangle);
      processTriangle(triangle);
      return;
    }
    const cone = factory.create(parsed.shapeId, parsed.values) as Cone;
    repository.add(cone);
    processCone(cone);
  } catch (error) {
    if (error instanceof CustomException) {
      logger.warn({ lineNumber: index + 1, reason: error.message }, 'Failed to process line');
      return;
    }
    if (error instanceof Error) {
      logger.warn({ lineNumber: index + 1, reason: error.message }, 'Failed to process line');
      return;
    }
    logger.warn({ lineNumber: index + 1 }, 'Failed to process line due to unknown error');
  }
};

const logRepositoryInsights = (): void => {
  const byId = repository.query(new IdSpecification('alpha'));
  const byName = repository.query(new NameSpecification(['gamma', 'validCone']));
  const firstQuadrant = repository.query(new QuadrantSpecification(1));
  const perimeterRange = repository.query(new MetricRangeSpecification(warehouse, 'perimeter', 5, 30));
  const closeToOriginSpec = new AndSpecification([
    new QuadrantSpecification(1),
    new DistanceRangeSpecification(0, 6),
  ]);
  const closeToOrigin = repository.query(closeToOriginSpec);

  logger.info({
    byId: byId.map((shape) => shape.id),
    byName: byName.map((shape) => shape.id),
    firstQuadrant: firstQuadrant.map((shape) => shape.id),
    perimeterRange: perimeterRange.map((shape) => shape.id),
    closeToOrigin: closeToOrigin.map((shape) => shape.id),
  }, 'Repository specification results');

  const sortedById = repository.sortWith(compareById).map((shape) => shape.id);
  const sortedByName = repository.sortWith(compareByName).map((shape) => shape.id);
  const sortedByX = repository.sortWith(compareByCoordinate('x')).map((shape) => shape.id);
  const sortedByY = repository.sortWith(compareByCoordinate('y')).map((shape) => shape.id);

  logger.info({
    sortedById,
    sortedByName,
    sortedByX,
    sortedByY,
  }, 'Repository sort results');
};

const run = (): void => {
  try {
    const lines = fileParser.readLines();
    lines.forEach((line, index) => {
      processLine(line, index);
    });
    logRepositoryInsights();
  } catch (error) {
    if (error instanceof CustomException) {
      logger.error({ reason: error.message, details: error.causeMessage }, 'Application terminated with an error');
      return;
    }
    if (error instanceof Error) {
      logger.error({ reason: error.message }, 'Application terminated with an unexpected error');
      return;
    }
    logger.error({}, 'Application terminated with an unknown error');
  }
};

run();
