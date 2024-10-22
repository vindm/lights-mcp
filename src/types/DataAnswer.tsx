import { AdBreakdownResult } from './AdBreakdownResult';
import { PaginationMeta } from '../components/visualizations/AdBreakdownTable/pagination/usePaginationMetaQuery';

export interface DataAnswer {
  paginationMeta: PaginationMeta;
  queryResult: AdBreakdownResult;
}
