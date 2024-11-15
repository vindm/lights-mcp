import { getFindPath } from './orderContentItems';
import { ContentItem } from '../types/ContentItem';

export const findParentPath = (id: string, contentItems: ContentItem[]) => {
  const findPath = getFindPath(contentItems);

  return findPath(id);
};
