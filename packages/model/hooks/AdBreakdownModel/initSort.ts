import { AdBreakdownSpecs, AxisAssignment } from '../../types/AdBreakdownModel';

export const initSort = (value: Partial<AdBreakdownSpecs>) => {
  if (
    value?.config?.sort === null ||
    value.columns?.every((col) => col.propertyName !== value?.config?.sort?.[0]?.propertyName)
  ) {
    const firstColName =
      value.visualization?.columns.find((col) => col.axisAssignment === AxisAssignment.Y)
        ?.propertyName || value.columns?.[0]?.propertyName;

    if (firstColName && value?.config) {
      value.config.sort = [
        {
          propertyName: firstColName,
          direction: 'DESC'
        }
      ];
    }
  }
};
