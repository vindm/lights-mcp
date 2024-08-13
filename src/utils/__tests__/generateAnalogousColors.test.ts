import { generateAnalogousColors } from '../generateAnalogousColors';

describe('generateAnalogousColors', () => {
  it('should generate analogous colors correctly', () => {
    const primaryHex = '#ff0000';
    const analogousColors = generateAnalogousColors(primaryHex, 3);
    expect(analogousColors.length).toBe(3);
    expect(analogousColors).toContain('#FF3333');
    expect(analogousColors).toContain('#FF33F5');
    expect(analogousColors).toContain('#4733FF');
  });
});
