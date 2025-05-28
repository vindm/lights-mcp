import { WithAnalyticsProvider } from '#/src/libs/session/enhancers/WithAnalyticsProvider';
import { WithQueryClientProvider } from '#/src/libs/session/enhancers/WithQueryClientProvider';
import { WithToastProvider } from '#/src/libs/session/enhancers/WithToastProvider';
import { WithUserProvider } from '#/src/libs/session/enhancers/WithUserProvider';
import { compose } from '#/src/utils/enhance';

export const dynamic = 'force-dynamic';

const ComposedAuthLayout = compose(
  [WithUserProvider, { isUserOptional: true }],
  WithQueryClientProvider,
  WithAnalyticsProvider,
  WithToastProvider
)((props) => props.children);

export default ComposedAuthLayout;
