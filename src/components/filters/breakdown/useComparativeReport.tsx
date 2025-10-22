import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo } from 'react';

export const useComparativeReport = ({
  withCreate,
  openCustomBreakdownForm
}: {
  withCreate: boolean;
  openCustomBreakdownForm: () => void;
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const isComparativeReport = useMemo(
    () => withCreate && searchParams.get('builder') === '1' && pathname.includes('draft'),
    [withCreate, searchParams, pathname]
  );

  useEffect(() => {
    if (isComparativeReport) {
      openCustomBreakdownForm();

      const params = new URLSearchParams(searchParams);
      params.delete('builder');
      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname);
    }
  }, [isComparativeReport]);
};
