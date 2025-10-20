import { AdBreakdownSpecs } from '../../types/AdBreakdownModel';

export const DEFAULT_PAGINATION = {
  pageSize: 20,
  pageNumber: 0
};

export const initPagination = (value: Partial<AdBreakdownSpecs>) => {
  value.pagination = DEFAULT_PAGINATION;
};
