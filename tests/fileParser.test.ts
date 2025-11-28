import { describe, test, expect } from '@jest/globals';
import { FileParser } from '../src/utils/FileParser';
import { ParseException } from '../src/exceptions/ParseException';

describe('FileParser', () => {
  test('parses valid triangle line', () => {
    const parser = new FileParser('data/shapes.txt');
    const parsed = parser.parseLine('triangle sample 0 0 1 0 0 1');

    expect(parsed.shapeType).toBe('triangle');
    expect(parsed.values).toHaveLength(6);
  });

  test('rejects malformed lines', () => {
    const parser = new FileParser('data/shapes.txt');
    expect(() => parser.parseLine('triangle broken 0 0 bad data')).toThrow(ParseException);
    expect(() => parser.parseLine('unknown shape 0 0 0')).toThrow(ParseException);
  });
});
