interface Window {
  ChiliPiper: {
    submit: (domain: string, routerName: string, options: unknown) => void;
  };
  closeDropdown?: () => void;
}
