'use client';

import { ErrorPage } from '../components/ErrorPage';

export default function Error() {
  return (
    <ErrorPage
      title={'Something went wrong'}
      subtitle={`Please try to reload the page. We're working on that problem.`}
      status={500}
    />
  );
}
