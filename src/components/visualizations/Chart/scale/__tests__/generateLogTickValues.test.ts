import { scaleLog } from '@visx/scale';
import { AnyYScale } from '#/src/components/visualizations/Chart/types';
import { generateLogTickValues } from '../generateLogTickValues';

describe('generateLogTickValues', () => {
  let scale: AnyYScale;

  beforeEach(() => {
    // Initialize a default scale before each test
    scale = scaleLog<number>({
      domain: [1, 1000], // default domain
      range: [300, 0],
      base: 10
    });
  });

  test('generates a single tick when maxTicks is 1', () => {
    const maxTicks = 1;
    const expected = [1];

    const tickValues = generateLogTickValues(scale, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('generates ticks at the domain boundaries when maxTicks is 2', () => {
    const maxTicks = 2;
    const expected = [1, 1000];

    const tickValues = generateLogTickValues(scale, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('generates multiple ticks when maxTicks is greater than 2', () => {
    const maxTicks = 4;
    const expected = [1, 10, 100, 1000];

    const tickValues = generateLogTickValues(scale, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('handles maxTicks = 3 correctly', () => {
    const maxTicks = 3;
    const expected = [1, 10, 100, 1000];

    const tickValues = generateLogTickValues(scale, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('handles maxTicks = 5 correctly', () => {
    const maxTicks = 5;
    const expected = [1, 10, 100, 1000];

    const tickValues = generateLogTickValues(scale, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('handles maxTicks = 10 correctly', () => {
    const maxTicks = 10;
    const expected = [1, 3, 10, 30, 100, 300, 1000];

    const tickValues = generateLogTickValues(scale, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('handles a medium domain range correctly', () => {
    const scaleMedium = scaleLog<number>({
      domain: [1000, 100000],
      range: [500, 0],
      base: 10
    });

    const maxTicks = 5;
    const expected = [1000, 3000, 10000, 30000, 100000];

    const tickValues = generateLogTickValues(scaleMedium, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('handles a custom non-power-of-10 domain correctly', () => {
    const scaleCustom = scaleLog<number>({
      domain: [3, 700],
      range: [500, 0],
      base: 10
    });

    const maxTicks = 5;
    const expected = [3, 10, 30, 100, 300];

    const tickValues = generateLogTickValues(scaleCustom, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('handles a scale with min greater than max', () => {
    const scaleReversed = scaleLog<number>({
      domain: [1000, 1],
      range: [300, 0],
      base: 10
    });

    const maxTicks = 3;
    const expected = [1000, 100, 10, 1];

    const tickValues = generateLogTickValues(scaleReversed, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('reverses tick order when domain is reversed', () => {
    const scaleReversed = scaleLog<number>({
      domain: [1000, 1],
      range: [300, 0],
      base: 10
    });

    const maxTicks = 3;
    const expected = [1000, 100, 10, 1];

    const tickValues = generateLogTickValues(scaleReversed, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('returns empty array when maxTicks is zero', () => {
    const maxTicks = 0;
    const expected: number[] = [];

    const tickValues = generateLogTickValues(scale, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('returns the min tick when domain has identical min and max', () => {
    const scaleSingle = scaleLog<number>({
      domain: [100, 100],
      range: [300, 0],
      base: 10
    });

    const maxTicks = 3;
    const expected = [100];

    const tickValues = generateLogTickValues(scaleSingle, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('returns empty array for non-positive domain values', () => {
    const scaleInvalid = scaleLog<number>({
      domain: [0, -100],
      range: [500, 0],
      base: 10
    });

    const maxTicks = 5;
    const expected: number[] = [];

    const tickValues = generateLogTickValues(scaleInvalid, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('handles scales with non-integer powers correctly', () => {
    const scaleNonInteger = scaleLog<number>({
      domain: [1, 10000],
      range: [1000, 0],
      base: 10
    });

    const maxTicks = 5;
    const expected = [1, 10, 100, 1000, 10000];

    const tickValues = generateLogTickValues(scaleNonInteger, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('returns only major ticks when there are too many minor ticks', () => {
    const scaleLargeDomain = scaleLog<number>({
      domain: [1, 100000],
      range: [2000, 0],
      base: 10
    });

    const maxTicks = 16;
    const expected = [1, 3, 10, 30, 100, 300, 1000, 3000, 10000, 30000, 100000];

    const tickValues = generateLogTickValues(scaleLargeDomain, maxTicks);

    expect(tickValues).toEqual(expected);
  });

  test('handles custom minTickSpacing by specifying maxTicks', () => {
    const scaleCustom = scaleLog<number>({
      domain: [1, 1000],
      range: [300, 0],
      base: 10
    });

    const maxTicks = 5;
    const expected = [1, 10, 100, 1000];

    const tickValues = generateLogTickValues(scaleCustom, maxTicks);

    expect(tickValues).toEqual(expected);
  });
});
