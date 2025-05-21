import React from 'react';

import { WithProviders } from '#/src/api/session/WithProviders';
import { WithUserAuthRequired } from '#/src/api/session/WithUserAuthRequired';

export const dynamic = 'force-dynamic';

export default WithUserAuthRequired(
  WithProviders((props: { children: React.ReactNode }) => props.children)
);
