import React from 'react';

import { WithSessionProviders } from '#/src/api/session/WithProviders';

export const dynamic = 'force-dynamic';

export default WithSessionProviders((props: { children: React.ReactNode }) => props.children);
