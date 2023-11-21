export const COLORS = [
  '#FB523D',
  '#FB73BB',
  '#89CE75',
  '#78DDE4',
  '#367323',
  '#FED700',
  '#76C5E7',
  '#FF9494',
  '#766AF0',
  '#FF7900'
];

export const formatBreakdownLabel = (breakdown: string, label: string) =>
  breakdown === 'landingPage' ? label.replace(/^(https?:\/\/)?(www.?)?/, '') : label;
