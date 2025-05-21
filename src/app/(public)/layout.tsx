import React from 'react';

import { WithProviders } from '#/src/api/session/WithProviders';

export const dynamic = 'force-dynamic';

export default WithProviders((props: { children: React.ReactNode }) => props.children);
