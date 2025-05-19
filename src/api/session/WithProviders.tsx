import { LayoutWithProviders, LayoutWithSessionProviders } from '#/src/app/layoutWithProviders';

export const WithProviders = (Component: any) => async (props: any) => {
  return (
    <LayoutWithProviders>
      <Component {...props} />
    </LayoutWithProviders>
  );
};

export const WithSessionProviders = (Component: any) => async (props: any) => {
  return (
    <LayoutWithSessionProviders>
      <Component {...props} />
    </LayoutWithSessionProviders>
  );
};
