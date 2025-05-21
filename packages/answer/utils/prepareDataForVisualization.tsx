export default function prepareDataForVisualization(result: any[]): any[] {
  return result.map((resultItem) => {
    return Object.keys(resultItem).reduce(
      (finalItem, k) => ({ ...finalItem, [k]: resultItem[k] === null ? 0 : resultItem[k] }),
      {}
    );
  });
}
