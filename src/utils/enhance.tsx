export type ComposedFn = (...args: any[]) => any;
export type Enhancer<T = any> = (fn: ComposedFn, opts?: T) => ComposedFn;
export type EnhancerConfig<T = any> = Enhancer<T> | [Enhancer<T>, opts: T];

export const compose = (...configs: EnhancerConfig[]): Enhancer => {
  const enhancers: Enhancer[] = configs.map(wrap);

  if (enhancers.length === 0) {
    return (arg) => arg;
  }

  if (enhancers.length === 1) {
    return enhancers[0];
  }

  return (fn) => enhancers.reduceRight((composed, enhancer) => enhancer(composed), fn);
};

const wrap =
  (fn: EnhancerConfig) =>
  (...args: any[]) =>
    Array.isArray(fn) ? fn[0](...args, fn[1]) : fn(...args);
