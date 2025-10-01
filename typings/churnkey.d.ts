interface Window {
  churnkey: {
    init: (action: string, config: any) => void;
    check: (action: string, config: any) => void;
  };
}
