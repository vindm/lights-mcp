import { Button, Modal, Spinner } from '#/packages/ui';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { MetricsColumnsOrder } from './MetricsColumnsOrder';
import { MetricsCurrentPreset } from './MetricsCurrentPreset';
import { useMetricsPresets } from './MetricsPresetsContext';
import { MetricsPresetsList } from './MetricsPresetsList';

export const MetricsPresetsModal = () => {
  const {
    dispatch,
    state: {
      applyButtonState,
      selectedPreset,
      isCreatingNewPreset,
      isLoadingPresets,
      adsAccountIds
    },
    modal: { isOpen, close }
  } = useMetricsPresets();

  const [workspace] = useWorkspace();

  return (
    <Modal
      show={isOpen}
      onClose={close}
      noPadding
      title={<div className='flex flex-row gap-x-4 items-center w-full'>Manage presets</div>}
      extraNearCloseButton={
        <span className='text-xs text-gray-500 font-normal ml-auto mr-0'>
          <AdAccountSelect
            size={'sm'}
            isStatic
            adsAccounts={workspace?.adsAccount}
            tip={'Showing presets available for this account only'}
            value={adsAccountIds}
            onChange={() => {
              return undefined;
            }}
          />
        </span>
      }
      size={'4xl'}
      bodyClassName='max-h-[80vh]'
    >
      <div className='flex flex-row min-w-full w-full min-h-80 max-h-[80vh] border-t border-b border-gray-200 mt-4'>
        <MetricsPresetsList />
        {isLoadingPresets ? (
          <div className='w-full min-h-full flex items-center justify-center border-gray-200 border-l'>
            <Spinner />
          </div>
        ) : selectedPreset ? (
          <>
            <MetricsCurrentPreset />
            <MetricsColumnsOrder />
          </>
        ) : (
          <div className='w-full min-h-full flex items-center justify-center border-gray-200 border-l'>
            <span className='text-sm text-gray-500'>No preset selected</span>
          </div>
        )}
      </div>

      <div className='px-6 py-4 flex flex-row gap-2 w-full bg-white relative z-10'>
        <Button
          size='md'
          color={'white'}
          weight={'ghost'}
          className={'-ml-2'}
          onClick={() => {
            dispatch({ type: 'CREATE_PRESET' });
          }}
          isDisabled={isCreatingNewPreset}
        >
          Create new preset
        </Button>

        <div className='ml-auto mr-0 gap-x-2 flex'>
          <Button size='md' color={'neutral'} weight={'outline'} onClick={() => close()}>
            Cancel
          </Button>
          <Button
            size='md'
            color={'primary'}
            onClick={() => {
              applyButtonState?.onClick();
            }}
            isDisabled={applyButtonState?.isDisabled}
            tip={applyButtonState?.tip}
          >
            {applyButtonState?.label}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
