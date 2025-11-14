import { ShapeCreationException } from '../exceptions/ShapeCreationException';

export class CalculationValidator {
  public ensurePositive(value: number, metricName: string): void {
    if (!Number.isFinite(value) || value <= 0) {
      throw new ShapeCreationException(`${metricName} must be a positive finite number`);
    }
  }

  public ensureNonNegative(value: number, metricName: string): void {
    if (!Number.isFinite(value) || value < 0) {
      throw new ShapeCreationException(`${metricName} must be a non-negative finite number`);
    }
  }
}
