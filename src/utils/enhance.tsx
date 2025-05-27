type ComposedFn = (...args) => any;
type Enhancer = (fn: ComposedFn) => ComposedFn;
type EnhancerConfig = Enhancer | [Enhancer, opts: any];

export const compose = (...enhancers: EnhancerConfig[]): Enhancer => {
  const fns: Enhancer[] = enhancers.map(wrap);

  if (fns.length === 0) {
    return (arg) => arg;
  }

  if (fns.length === 1) {
    return fns[0];
  }

  return (fn) => fns.reduceRight((composed, enhancer) => enhancer(composed), fn);
};

const wrap =
  (fn) =>
  (...args) =>
    Array.isArray(fn) ? fn[0](...args, fn[1]) : fn(...args);
