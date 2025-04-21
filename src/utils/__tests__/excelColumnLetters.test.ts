import { getExcelColumnLetter } from '../excelColumnLetters';

describe('getExcelColumnLetter', () => {
  it('should return single letters for indices 0-25', () => {
    expect(getExcelColumnLetter(0)).toBe('A');
    expect(getExcelColumnLetter(1)).toBe('B');
    expect(getExcelColumnLetter(25)).toBe('Z');
  });

  it('should return double letters for indices 26-51', () => {
    expect(getExcelColumnLetter(26)).toBe('AA');
    expect(getExcelColumnLetter(27)).toBe('AB');
    expect(getExcelColumnLetter(51)).toBe('AZ');
  });

  it('should return triple letters for indices 702-727', () => {
    expect(getExcelColumnLetter(702)).toBe('AAA');
    expect(getExcelColumnLetter(703)).toBe('AAB');
    expect(getExcelColumnLetter(727)).toBe('AAZ');
  });

  it('should handle large indices', () => {
    expect(getExcelColumnLetter(18277)).toBe('ZZZ');
    expect(getExcelColumnLetter(18278)).toBe('AAAA');
  });
});
