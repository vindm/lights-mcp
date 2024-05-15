export const generatePlaceholderItems = (count: number) =>
  new Array(count).fill('').map((_, i) => ({
    key: `placeholder-${i}`,
    group: 'Performance',
    name: new Array(((i + 1) % 4) + 3).fill('ooo'),
    value: new Array(((i + 1) % 3) + 3).fill('ooo')
  }));
