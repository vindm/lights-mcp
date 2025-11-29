export type ApiQueryArgs<
  T extends {
    params?: unknown;
    payload?: unknown;
  }
> = (undefined extends T['params'] ? { params?: never } : { params: T['params'] }) &
  (undefined extends T['payload'] ? { payload?: never } : { payload: T['payload'] });
