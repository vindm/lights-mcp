const padSize = 8;
const textSpaceSize = 1;

export const TEXT_SIZE = 14.5;
export const SCROLL_BAR_SIZE = 20;
export const VERTICAL_TEXT_SIZE = 90;
export const VERTICAL_TEXT_WIDTH = 78.84702970297029;

export const isBottomBarVertical = (xBandwidth: number, width?: number) => xBandwidth < 60;

export const useBottomBarLayout = (props: {
  top?: number;
  xBandwidth: number;
  isVertical?: boolean;
  hasImage: boolean;
  hasTitle: boolean;
  hasSubTitle: boolean;
  hasScroll?: boolean;
}) => {
  const {
    top = 0,
    xBandwidth,
    hasImage,
    hasTitle,
    hasSubTitle,
    hasScroll,
    isVertical = isBottomBarVertical(xBandwidth)
  } = props;

  const withImage: boolean = hasImage && !isVertical;
  const withTitle: boolean = hasTitle;
  const withSubTitle: boolean = hasSubTitle && (!isVertical || xBandwidth > 50);

  const imageWidth: number = Math.min(36, xBandwidth * 0.75);
  const imageSize: number = withImage ? imageWidth : 0;
  const titleSize: number = withTitle ? (isVertical ? VERTICAL_TEXT_SIZE : TEXT_SIZE) : 0;
  const subTitleSize: number = withSubTitle ? TEXT_SIZE : 0;

  const imageY: number = top + 4 + padSize;
  const titleY: number = imageY + (withImage ? imageSize + 4 + padSize : 0) + TEXT_SIZE / 2;
  const subTitleY: number = titleY + (withTitle ? TEXT_SIZE + textSpaceSize : 0);

  const barSize: number =
    (isVertical
      ? titleSize
      : titleY +
        (isVertical ? titleSize : titleSize / 2) +
        (!isVertical && subTitleSize ? subTitleSize + textSpaceSize : 0)) +
    (hasScroll ? SCROLL_BAR_SIZE : 0);

  return {
    padSize,
    textSize: TEXT_SIZE,
    textSpaceSize,
    scrollBarSize: SCROLL_BAR_SIZE,

    withImage,
    imageSize,
    withTitle,
    titleSize,
    withSubTitle,
    subTitleSize,

    imageY,
    labelY: titleY,
    subLabelY: subTitleY,
    isVertical,
    barSize
  };
};
