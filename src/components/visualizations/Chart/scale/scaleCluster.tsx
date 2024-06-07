import { scaleLinear } from '@visx/scale';
import d3ScaleCluster from 'd3-scale-cluster';

export const scaleCluster = (props: { domain: number[]; numTicks: number; range: number[] }) => {
  const { range, domain: initialDomain, numTicks } = props;

  const domain = [...initialDomain].sort((a, b) => a - b).filter((tick) => tick !== 0);

  console.log({ initialDomain, domain });

  const clustersConfig = new Array(numTicks).fill(0).map((v, i) => i);
  const breakpointScale = d3ScaleCluster().domain(domain).range(clustersConfig);
  const breakpoints: number[] = breakpointScale.clusters();

  const valuesByCluster = [
    domain.filter((value) => value < breakpoints[0]),
    ...breakpoints.map((breakpoint, i) =>
      domain.filter((value) => value >= breakpoint && value < (breakpoints[i + 1] || Infinity))
    )
  ];

  const ticks = Array.from(
    new Set([0, ...valuesByCluster.map((values) => values.reduce((acc, val) => acc + val, 0))])
  );

  const max = range[0];
  const min = range[1];

  let lastY = max;
  let lastValue = 0;

  const ratio = 1 / (ticks.length - 1);
  const delta = (max - min) * ratio;

  const scaleByCluster = valuesByCluster.map((clusterValues) => {
    const nextY = Math.max(Math.floor(lastY - delta), 0);
    const range = [lastY, nextY];

    const domain = [
      lastValue,
      clusterValues.reduce((acc, val) => acc + val, 0) || Math.max(...clusterValues)
    ];

    const scale = scaleLinear<number>({
      range,
      domain
    });

    lastY = nextY;
    lastValue = domain[1];

    return scale;
  });

  const scale = (value) => {
    return scaleByCluster[breakpointScale(value)](value);
  };

  scale.ticks = () => ticks;
  scale.range = () => range;
  scale.domain = () => domain;

  return scale;
};
