import prepareDataForVisualization from '../prepareDataForVisualization';

describe('prepareDataForVisualization', () => {
  it('should convert null values to 0', () => {
    const input = [
      { a: 1, b: null, c: 3 },
      { d: null, e: 5, f: null }
    ];
    const expectedOutput = [
      { a: 1, b: 0, c: 3 },
      { d: 0, e: 5, f: 0 }
    ];

    expect(prepareDataForVisualization(input)).toEqual(expectedOutput);
  });

  it('should handle empty array', () => {
    const input: any[] = [];
    const expectedOutput: any[] = [];

    expect(prepareDataForVisualization(input)).toEqual(expectedOutput);
  });

  it('should handle objects without null values', () => {
    const input = [
      { a: 1, b: 2, c: 3 },
      { d: 4, e: 5, f: 6 }
    ];
    const expectedOutput = [
      { a: 1, b: 2, c: 3 },
      { d: 4, e: 5, f: 6 }
    ];

    expect(prepareDataForVisualization(input)).toEqual(expectedOutput);
  });

  it('should handle mixed data types', () => {
    const input = [
      { a: 1, b: null, c: 'text', d: false },
      { e: null, f: 5.5, g: undefined, h: null }
    ];
    const expectedOutput = [
      { a: 1, b: 0, c: 'text', d: false },
      { e: 0, f: 5.5, g: undefined, h: 0 }
    ];

    expect(prepareDataForVisualization(input)).toEqual(expectedOutput);
  });

  it('should handle nested objects', () => {
    const input = [
      { a: { b: null }, c: 3 },
      { d: null, e: { f: 5 } }
    ];
    const expectedOutput = [
      { a: { b: null }, c: 3 },
      { d: 0, e: { f: 5 } }
    ];

    expect(prepareDataForVisualization(input)).toEqual(expectedOutput);
  });
});
