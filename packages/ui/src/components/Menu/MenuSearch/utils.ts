export const matchMenuItem = (label: string, filter: string) =>
  label.match(new RegExp(filter.replace(' ', '.*'), 'mi'));
