import { AdBreakdownResult } from './AdBreakdownResult';
import { PaginationMeta } from './PaginationMeta';

export interface DataAnswer {
  paginationMeta: PaginationMeta;
  queryResult: AdBreakdownResult;
}
