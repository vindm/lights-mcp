import { DropItem } from 'react-aria';
import { isTextDropItem } from 'react-aria-components';
import { IBoardCell } from '#/src/components/Collection/Board/types';

export const parseDropItems = (items: DropItem[]): Promise<IBoardCell[]> =>
  Promise.all(
    items
      .filter(isTextDropItem)
      .map(async (item) => {
        const data = await item.getText('chart/data');
        const parsedData = data && JSON.parse(data);

        return parsedData;
      })
      .filter(Boolean)
  );
