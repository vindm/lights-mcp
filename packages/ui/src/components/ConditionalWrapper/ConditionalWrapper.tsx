export type ConditionalWrapperProps = {
  shouldWrap: boolean;
  wrapper: (children: JSX.Element) => JSX.Element;
  children: JSX.Element;
};

export const ConditionalWrapper = ({ shouldWrap, wrapper, children }: ConditionalWrapperProps) =>
  shouldWrap ? wrapper(children) : children;
