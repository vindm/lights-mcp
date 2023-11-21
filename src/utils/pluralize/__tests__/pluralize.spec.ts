import { pluralize } from '../pluralize';

describe('pluralize', () => {
  it.each([
    ['noun', 'nouns', 0],
    ['noun', 'nouns', 2],
    ['noun', 'noun', 1]
  ])('%s becomes %s if count is %i', (noun, expected, count) => {
    expect(pluralize(count, noun)).toBe(expected);
  });
});
