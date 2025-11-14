import fs from 'node:fs';
import path from 'node:path';
import { FLOAT_PATTERN, SHAPE_TYPE_PATTERN } from '../constants/patterns';
import { ParseException } from '../exceptions/ParseException';
import { ParsedLine, ShapeType } from '../types/shapes';

export class FileParser {
  constructor(private readonly relativePath: string) {}

  public readLines(): string[] {
    try {
      const absolutePath = path.resolve(process.cwd(), this.relativePath);
      const fileContent = fs.readFileSync(absolutePath, 'utf-8');
      return fileContent.split(/\r?\n/u);
    } catch (error) {
      if (error instanceof Error) {
        throw new ParseException('Unable to read data file', error.message);
      }
      throw new ParseException('Unable to read data file');
    }
  }

  public parseLine(line: string): ParsedLine {
    const sanitized = line.trim();
    if (sanitized.length === 0) {
      throw new ParseException('Empty line');
    }

    const tokens = sanitized.split(/\s+/u);
    if (tokens.length < 3) {
      throw new ParseException('Line must include a type, id, and numeric values');
    }

    const [rawType, shapeId, ...valueTokens] = tokens;
    if (rawType === undefined) {
      throw new ParseException('Shape type token is missing');
    }
    if (!SHAPE_TYPE_PATTERN.test(rawType)) {
      throw new ParseException(`Unsupported shape type: ${rawType}`);
    }
    const shapeType = rawType.toLowerCase() as ShapeType;
    if (shapeId === undefined || shapeId.length === 0) {
      throw new ParseException('Shape id must be present');
    }

    const invalidToken = valueTokens.find((token) => !FLOAT_PATTERN.test(token));
    if (invalidToken !== undefined) {
      throw new ParseException(`Token '${invalidToken}' is not a valid number`);
    }

    const values = valueTokens.map((token) => Number(token));
    return {
      shapeType,
      shapeId,
      values,
    };
  }
}
