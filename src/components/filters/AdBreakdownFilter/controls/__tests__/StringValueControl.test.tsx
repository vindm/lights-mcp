import { parseStringValue } from '../StringValueControl';

describe('StringValueControl', () => {
  describe('parseStringValue', () => {
    it('should return an array of strings if the value contains commas and whitespaces', () => {
      const value = 'a,b , c';
      const expected = ['a', 'b', 'c'];
      expect(parseStringValue(value)).toEqual(expected);
    });

    it('should return an array of strings if the value is an array of strings', () => {
      const value = ['a', 'b', 'c'];
      const expected = ['a', 'b', 'c'];
      expect(parseStringValue(value)).toEqual(expected);
    });

    it('should return a string if the value does not contain commas', () => {
      const value = 'a';
      const expected = 'a';
      expect(parseStringValue(value)).toEqual(expected);
    });
  });
});
