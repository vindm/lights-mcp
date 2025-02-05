import { toast } from 'react-toastify';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { useContentItemsActionsContext } from '../components/ContentItemActionsProvider';
import {
  usePublishReportMutation,
  useUnpublishReportMutation
} from '../queries/usePublishReportMutation';

async function openPdfAndTrackFocus(pdfPublicKey: string) {
  return new Promise<void>((resolve, reject) => {
    if (!pdfPublicKey) {
      reject(new Error('PDF public key is missing'));
      return;
    }

    let hasLostFocus = false;

    const onBlur = () => {
      hasLostFocus = true;
    };

    const onFocus = () => {
      if (hasLostFocus) {
        cleanup();
        resolve();
      }
    };

    const cleanup = () => {
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && hasLostFocus) {
        cleanup();
        resolve();
      }
    };

    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibilityChange);

    window.open(`/api/pdf?publicKey=${pdfPublicKey}`, '_self');
  });
}

export const useExportToPdf = ({
  id,
  published,
  publicKey
}: {
  id: string;
  published?: boolean;
  publicKey?: string;
}) => {
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();
  const publishReport = usePublishReportMutation(id, true);
  const unpublishReport = useUnpublishReportMutation(id);

  const exportToPdf = () => {
    if (!subscription?.paid) {
      paywallTrigger(PAYWALL_TYPE.PDF);
      return;
    }

    toast.promise(
      (async () => {
        if (published && publicKey) {
          await openPdfAndTrackFocus(publicKey);
        } else {
          await publishReport.mutateAsync().then(async ({ publicKey }) => {
            await openPdfAndTrackFocus(publicKey).then(async () => {
              await unpublishReport.mutateAsync();
            });
          });
        }
      })(),
      {
        pending: 'Preparing a PDF...',
        success: 'PDF is ready',
        error: 'An error occurred'
      }
    );
  };

  return { exportToPdf };
};
