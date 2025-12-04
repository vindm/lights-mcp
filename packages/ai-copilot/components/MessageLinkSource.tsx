import { DocumentTextIcon } from '@heroicons/react/24/outline';
import { ParentSize } from '@visx/responsive';
import React, { FC, useContext, useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { Button, Dropdown, Menu, Modal } from '#/packages/ui';
import { ChatArtifactType, InlineArtifactContent } from './research/artifacts/InlineArtifact';
import { Artifact, MessageContext } from './research/MessageContext';

export const MessageLinkSource: FC<{ href: string }> = ({ href }) => {
  const { artifactsMap } = useContext(MessageContext);

  const ids = href?.replace('#', '')?.split(',');
  const artifacts = ids?.map((id) => artifactsMap.get(id)) as Artifact[];

  const [index, setIndex] = useState(0);
  const [modalShown, setModalShown] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  if (!artifacts?.length) {
    return null;
  }

  const artifact = artifacts[index];
  const isSingleArtifact = artifacts.length === 1;

  const buttonContent = (
    <>
      <span className={'overflow-hidden inline-flex max-w-[100px]'}>
        <span className={'overflow-ellipsis overflow-hidden'}>
          {artifacts[0]?.title || 'Source'}
        </span>
      </span>
      {artifacts[1] ? <span className={'overflow-hidden'}> +{artifacts.length - 1}</span> : null}
    </>
  );

  const buttonClassName =
    'py-px px-2 rounded-full whitespace-nowrap text-dark-800 font-medium text-[10px] leading-3 gap-0 overflow-hidden text-ellipsis';

  const artifactModal = (
    <Modal size={'10/12'} title={artifact?.title} bodyClassName={'overflow-auto'}>
      <div className='flex flex-col gap-8 pr-8'>
        {artifact?.summary ? (
          <p className={'bg-neutral-50 p-4 rounded grow-1 max-w-[800px] text-sm leading-5'}>
            {artifact?.summary}
          </p>
        ) : null}
        <div className={'flex flex-1 overflow-x-auto'}>
          <ParentSize key={artifact?.id}>
            {(parent) => (
              <InlineArtifactContent
                expanded
                type={ChatArtifactType.TABLE}
                data={artifact?.result?.result?.data}
                width={parent.width}
              />
            )}
          </ParentSize>
        </div>
      </div>
    </Modal>
  );

  if (isSingleArtifact) {
    return (
      <DialogTrigger onOpenChange={setModalShown} isOpen={modalShown}>
        <Button weight={'solid'} color={'neutral'} className={buttonClassName}>
          {buttonContent}
        </Button>
        {artifactModal}
      </DialogTrigger>
    );
  }

  const menuItems = artifacts.map((artifact, idx) => ({
    id: idx,
    label: artifact?.title || `Source ${idx + 1}`,
    icon: DocumentTextIcon,
    onClick: () => {
      setIndex(idx);
      setDropdownOpen(false);
      setTimeout(() => setModalShown(true), 0);
    }
  }));

  return (
    <>
      <Dropdown
        open={dropdownOpen}
        onOpenChange={setDropdownOpen}
        label={buttonContent}
        weight={'solid'}
        color={'neutral'}
        buttonClassName={buttonClassName}
        placement={'bottom'}
        actions={undefined}
        containerClassName={'inline-block'}
      >
        <Menu
          groups={[
            {
              header: `Sources · ${artifacts.length}`,
              items: menuItems
            }
          ]}
          onAction={(idx) => {
            setIndex(Number(idx));
            setDropdownOpen(false);
            setTimeout(() => setModalShown(true), 0);
          }}
        />
      </Dropdown>
      <DialogTrigger onOpenChange={setModalShown} isOpen={modalShown}>
        {artifactModal}
      </DialogTrigger>
    </>
  );
};
