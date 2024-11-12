type IntercomMethod = 'showNewMessage' | 'onHide';

interface IntercomParams {
  showNewMessage: [string];
  onHide: [() => void];
}

declare function Intercom<T extends IntercomMethod>(method: T, ...args: IntercomParams[T]): void;
