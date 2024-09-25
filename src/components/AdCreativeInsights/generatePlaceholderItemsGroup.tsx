export const generatePlaceholderItemsGroup = (count: number, lbl = 'ooo', val = 'oooo') =>
  new Array(count).fill('').map((_, i) => ({
    key: `placeholder-${i}`,
    group: 'Performance',
    name: new Array(((i + 1) % 4) + 3).fill(lbl),
    value: new Array(((i + 1) % 3) + 3).fill(val)
  }));
export const generatePlaceholderItems = (count: number, lbl = 'ooo', val = 'oooo') =>
  new Array(count).fill('').map((_, i) => ({
    key: `placeholder-${i}`,
    value: new Array(((i + 1) % 3) + 3).fill(val).join('')
  }));
