export default function prepareDataForVisualization(result: any[]): any[] {
  return result.map(resultItem => {
    Object.keys(resultItem).forEach(k => {
      if (resultItem[k] === null) {
        resultItem[k] = 0
      }
    })
  })
}
