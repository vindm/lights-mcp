import { Dispatch, SetStateAction, useCallback, useEffect, useState } from 'react';
import { Key } from 'react-aria-components';
import { calcBoardWidths } from '#/src/components/Collection/Board/BoardRow/useBoardCellWidths/calcBoardWidths';
import { updateBoardWidths } from '#/src/components/Collection/Board/BoardRow/useBoardCellWidths/updateBoardWidths';
import { IBoardCell } from '#/src/components/Collection/Board/types';
import { calcRatioByWidth } from '#/src/components/Collection/Board/utils/calcRatioByWidth';

export type IBoardCellWidths = Record<string, number>;

export const useBoardCellWidths = (props: {
  cells: IBoardCell[];
  pageWidth: number;
  gap: number;
  onChange: (ratios: Record<string, number>) => void;
}): {
  cellWidths: IBoardCellWidths;
  setCellWidths: Dispatch<SetStateAction<IBoardCellWidths>>;
  handleCellResize: (id: Key, width: number) => void;
  handleCellResizeEnd: () => void;
} => {
  const { cells, pageWidth, gap, onChange } = props;

  const [widths, setWidths] = useState<IBoardCellWidths>(() =>
    calcBoardWidths({
      pageWidth,
      gap,
      cells
    })
  );

  useEffect(() => {
    if (!pageWidth) {
      return;
    }

    const nextWidths = calcBoardWidths({
      pageWidth,
      gap,
      cells
    });

    setWidths(nextWidths);
  }, [pageWidth, gap, cells]);

  const handleResize = useCallback(
    (id: Key, width: number) => {
      setWidths((widths) =>
        updateBoardWidths({
          id,
          width,
          widths,
          rowWidth: pageWidth,
          items: cells
        })
      );
    },
    [cells, pageWidth]
  );

  const handleResizeEnd = useCallback(() => {
    const ratios = cells.reduce<Record<Key, number>>(
      (acc, item) => ({
        ...acc,
        [item.id as Key]: calcRatioByWidth(widths[item.id as Key], pageWidth, gap)
      }),
      {}
    );

    onChange(ratios);
  }, [widths, pageWidth, gap, onChange]);

  return {
    cellWidths: widths,
    setCellWidths: setWidths,
    handleCellResize: handleResize,
    handleCellResizeEnd: handleResizeEnd
  };
};
