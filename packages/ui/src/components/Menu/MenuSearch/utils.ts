export const matchMenuItem = (label: any, filter: string) =>
  typeof label === 'string' ? label.match(new RegExp(filter.replace(' ', '.*'), 'mi')) : false;
