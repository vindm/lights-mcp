export function customSort<T>(
  arr: T[],
  orderArr: T[] | null | undefined,
  sortingFunc: (a: T, b: T) => number
): T[] {
  const res = [...arr].sort((a, b) => {
    if (orderArr) {
      // Check if a and b are in the orderArr
      const indexA = orderArr.indexOf(a);
      const indexB = orderArr.indexOf(b);

      // If both are in the orderArr, sort by their order in the orderArr
      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB;
      }

      // If a is in the orderArr and b is not, move a after b
      if (indexA !== -1) {
        return 1;
      }

      // If b is in the orderArr and a is not, move b after a
      if (indexB !== -1) {
        return -1;
      }
    }

    // If neither a nor b are in the orderArr, use the custom sorting function
    return sortingFunc(a, b);
  });

  return res;
}
