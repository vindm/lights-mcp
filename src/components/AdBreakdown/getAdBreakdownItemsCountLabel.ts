import { pluralize } from '#/packages/ui';

export const getAdBreakdownItemsCountLabel = (data: { countAdId: number }): string => {
  return `${data?.countAdId} ${pluralize(data?.countAdId, 'ad')}`;
};
