import { getPageNavOptions } from '../getPageNavOptions';

const props = {
  pageIndex: 0,
  pageSize: 10,
  total: 100
};

describe('Pagination Function', () => {
  it('should generate pageNavOptions correctly for 1st page', () => {
    const expectedResult = [0, 1, 2, 'gap', 9];
    const result = getPageNavOptions(props);
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 2d page', () => {
    const expectedResult = [0, 1, 2, 'gap', 9];
    const result = getPageNavOptions({ ...props, pageIndex: 1 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 3d page', () => {
    const expectedResult = [0, 1, 2, 3, 'gap', 9];
    const result = getPageNavOptions({ ...props, pageIndex: 2 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 4th page', () => {
    const expectedResult = [0, 'gap', 2, 3, 4, 'gap', 9];
    const result = getPageNavOptions({ ...props, pageIndex: 3 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 5th page', () => {
    const expectedResult = [0, 'gap', 3, 4, 5, 'gap', 9];
    const result = getPageNavOptions({ ...props, pageIndex: 4 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 6th page', () => {
    const expectedResult = [0, 'gap', 4, 5, 6, 'gap', 9];
    const result = getPageNavOptions({ ...props, pageIndex: 5 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 7th page', () => {
    const expectedResult = [0, 'gap', 5, 6, 7, 'gap', 9];
    const result = getPageNavOptions({ ...props, pageIndex: 6 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 8th page', () => {
    const expectedResult = [0, 'gap', 6, 7, 8, 9];
    const result = getPageNavOptions({ ...props, pageIndex: 7 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 9th page', () => {
    const expectedResult = [0, 'gap', 7, 8, 9];
    const result = getPageNavOptions({ ...props, pageIndex: 8 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 10th page', () => {
    const expectedResult = [0, 'gap', 7, 8, 9];
    const result = getPageNavOptions({ ...props, pageIndex: 9 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for small total', () => {
    const expectedResult = [0, 1];
    const result = getPageNavOptions({ ...props, total: 20 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for small total with large pageIndex', () => {
    const expectedResult = [0, 'gap', 8, 9];
    const result = getPageNavOptions({ ...props, pageIndex: 9, total: 20 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 5 pages', () => {
    const expectedResult = [0, 1, 2, 'gap', 4];
    const result = getPageNavOptions({ ...props, pageIndex: 0, total: 90, pageSize: 20 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 5 pages with large pageIndex', () => {
    const expectedResult = [0, 'gap', 2, 3, 4];
    const result = getPageNavOptions({ ...props, pageIndex: 3, total: 90, pageSize: 20 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 4 pages', () => {
    const expectedResult = [0, 1, 2, 3];
    const result = getPageNavOptions({ ...props, pageIndex: 0, total: 70, pageSize: 20 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 4 pages with large pageIndex', () => {
    const expectedResult = [0, 1, 2, 3];
    const result = getPageNavOptions({ ...props, pageIndex: 3, total: 70, pageSize: 20 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 3 pages', () => {
    const expectedResult = [0, 1, 2];
    const result = getPageNavOptions({ ...props, pageIndex: 0, total: 50, pageSize: 20 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 3 pages with large pageIndex', () => {
    const expectedResult = [0, 1, 2];
    const result = getPageNavOptions({ ...props, pageIndex: 2, total: 50, pageSize: 20 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 2 pages', () => {
    const expectedResult = [0, 1];
    const result = getPageNavOptions({ ...props, pageIndex: 0, total: 30, pageSize: 20 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 2 pages with large pageIndex', () => {
    const expectedResult = [0, 1];
    const result = getPageNavOptions({ ...props, pageIndex: 1, total: 30, pageSize: 20 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 1 pages', () => {
    const expectedResult = [0];
    const result = getPageNavOptions({ ...props, pageIndex: 0, total: 10, pageSize: 20 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for 1 pages with large pageIndex', () => {
    const expectedResult = [0];
    const result = getPageNavOptions({ ...props, pageIndex: 0, total: 10, pageSize: 20 });
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for large total with small page size', () => {
    const props = { pageIndex: 3, pageSize: 5, total: 1000 };
    const expectedResult = [0, 'gap', 2, 3, 4, 'gap', 199];
    const result = getPageNavOptions(props);
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for large total with large page size', () => {
    const props = { pageIndex: 5, pageSize: 100, total: 1000 };
    const expectedResult = [0, 'gap', 4, 5, 6, 'gap', 9];
    const result = getPageNavOptions(props);
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for small total and small page size', () => {
    const props = { pageIndex: 1, pageSize: 5, total: 7 };
    const expectedResult = [0, 1];
    const result = getPageNavOptions(props);
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for small total and large page size', () => {
    const props = { pageIndex: 0, pageSize: 100, total: 7 };
    const expectedResult = [0];
    const result = getPageNavOptions(props);
    expect(result).toEqual(expectedResult);
  });

  it('should generate pageNavOptions correctly for zero total', () => {
    const props = { pageIndex: 0, pageSize: 10, total: 0 };
    const expectedResult = [0];
    const result = getPageNavOptions(props);
    expect(result).toEqual(expectedResult);
  });
});
