import Page from './(reporting)/page';

// This needs to be here to ensure the page is rendered in the background when
// @settings is rendered, commonly during hard refresh.
export default function Default() {
  return <Page />;
}
