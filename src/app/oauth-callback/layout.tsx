import React from 'react';

import { WithBaseProviders } from '#/src/api/session/WithProviders';

export const dynamic = 'force-dynamic';

export default WithBaseProviders((props: { children: React.ReactNode }) => props.children);
