import { Point } from '../entities/Point';

export const EPSILON = 1e-6;

export const calculateDistance = (pointA: Point, pointB: Point): number => {
  const deltaX = pointA.x - pointB.x;
  const deltaY = pointA.y - pointB.y;
  const deltaZ = pointA.z - pointB.z;
  const squaredSum = deltaX ** 2 + deltaY ** 2 + deltaZ ** 2;
  return Math.sqrt(squaredSum);
};

export const areAlmostEqual = (valueA: number, valueB: number, tolerance = EPSILON): boolean => {
  const difference = Math.abs(valueA - valueB);
  return difference <= tolerance;
};

export const calculateDotProduct = (vectorA: Point, vectorB: Point): number => {
  const multiplication = vectorA.x * vectorB.x + vectorA.y * vectorB.y + vectorA.z * vectorB.z;
  return multiplication;
};

export const buildVector = (from: Point, to: Point): Point => {
  const x = to.x - from.x;
  const y = to.y - from.y;
  const z = to.z - from.z;
  return new Point(x, y, z);
};

export const calculate2DTriangleArea = (pointA: Point, pointB: Point, pointC: Point): number => {
  const determinant = pointA.x * (pointB.y - pointC.y)
    + pointB.x * (pointC.y - pointA.y)
    + pointC.x * (pointA.y - pointB.y);
  return Math.abs(determinant) / 2;
};
