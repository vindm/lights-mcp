import {
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
  CodeBracketIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { ParentSize } from '@visx/responsive';
import React, { memo, useState } from 'react';
import { useEnhancedModelFields } from '#/packages/ai-copilot/components/research/artifacts/useEnhancedModelFields';
import { useNormalizedDataAndColumns } from '#/packages/ai-copilot/components/research/artifacts/useNormalizedColumns';
import { Button, LoaderOverlay, classNames } from '#/packages/ui';
import { ArtifactBarChart } from './components/ArtifactBarChart';
import { ArtifactGallery } from './components/ArtifactGallery';
import { ArtifactLineChart } from './components/ArtifactLineChart';
import { ArtifactTable } from './components/ArtifactTable';

enum ChatArtifactType {
  BAR = 'bar-chart',
  LINE = 'line-chart',
  TABLE = 'table',
  GALLERY = 'gallery'
}

const ARTIFACT_TEMPLATES = {
  [ChatArtifactType.BAR]: ArtifactBarChart,
  [ChatArtifactType.LINE]: ArtifactLineChart,
  [ChatArtifactType.TABLE]: ArtifactTable,
  [ChatArtifactType.GALLERY]: ArtifactGallery
};

interface InlineArtifactProps {
  identifier?: string;
  type?: ChatArtifactType;
  title?: string;
  children: string;
  loading?: boolean;
  props?: any;
  width?: number;
}

export const InlineArtifact: React.FC<InlineArtifactProps> = memo(
  ({ identifier, type, title, children, loading, props = {}, width = 0 }) => {
    const [showCode, setShowCode] = useState(false);
    const [expanded, setExpanded] = useState(false);

    const availableWidth = width - 48;
    const minWidth = !width ? '100%' : Math.min(768, availableWidth);
    const maxWidth = type === 'table' ? 'auto' : width ? `${availableWidth}px` : '100%';
    const paddingLeft = width ? (availableWidth - 768) / 2 : 0;

    return (
      <>
        <div
          className={classNames(
            `relative flex flex-col justify-stretch items-stretch overflow-x-auto no-scrollbar my-4`
          )}
          style={
            type === 'table'
              ? {
                  width: width ? `${availableWidth}px` : '100%',
                  transform: `translateX(-${paddingLeft}px)`,
                  paddingLeft: `${paddingLeft}px`,
                  marginBottom: '24px'
                }
              : {}
          }
        >
          <ParentSize key={identifier}>
            {(parent) => (
              <div className={'w-fit'} style={{ minWidth, maxWidth }}>
                <div className='bg-dark-50 px-3 py-2 border border-neutral-100 rounded-t flex flex-1 justify-between items-center'>
                  <h4 className='text-sm font-medium text-gray-900 sticky left-3'>
                    {title || identifier || type}
                  </h4>
                  <div className='flex gap-1 sticky right-3'>
                    <Button
                      size='sm'
                      icon={CodeBracketIcon}
                      weight='ghost'
                      color='neutral'
                      onClick={() => setShowCode(!showCode)}
                    />
                    <Button
                      size='sm'
                      icon={ArrowsPointingOutIcon}
                      weight='ghost'
                      color='neutral'
                      onClick={() => setExpanded(true)}
                    />
                  </div>
                </div>
                <div className={classNames('relative w-full', loading ? 'min-h-32' : '')}>
                  {type && <InlineArtifactContent type={type} {...props} width={parent.width} />}
                  {loading ? <LoaderOverlay isLoading /> : null}
                </div>
              </div>
            )}
          </ParentSize>

          {showCode && (
            <pre
              className='w-fit text-xs bg-gray-50 border-t px-4 py-2 overflow-auto'
              style={{ minWidth, maxWidth }}
            >
              <code>{children}</code>
            </pre>
          )}
        </div>

        {expanded && (
          <div className='fixed inset-0 bg-white z-50 overflow-auto'>
            <div className='flex justify-between items-center p-4 border-b sticky top-0 bg-dark-50'>
              <h3 className='text-lg font-semibold'>{title}</h3>
              <Button
                size='sm'
                weight='ghost'
                color='neutral'
                children={'Close'}
                icon={ArrowsPointingInIcon}
                onClick={() => setExpanded(false)}
              />
            </div>
            <div className='p-8'>
              <ParentSize key={identifier}>
                {(parent) => (
                  <InlineArtifactContent type={type} {...props} expanded width={parent.width} />
                )}
              </ParentSize>
            </div>
          </div>
        )}
      </>
    );
  }
);

const InlineArtifactContent = memo(({ type, ...props }) => {
  const { data, columns } = useNormalizedDataAndColumns({
    columns: props.columns,
    data: props.data
  });

  const modelFields = useEnhancedModelFields({
    columns
  });

  try {
    if (!type) {
      throw new Error('Missing or invalid type/data');
    }

    const Component = ARTIFACT_TEMPLATES[type as ChatArtifactType];
    if (!Component) {
      throw new Error(`Unknown type: ${type}`);
    }

    return <Component {...props} data={data} columns={columns} modelFields={modelFields} />;
  } catch (err) {
    return (
      <div className='p-4 bg-red-50 border border-red-200 rounded-b'>
        <div className='flex items-start gap-2'>
          <ExclamationTriangleIcon className='w-5 h-5 text-red-500 mt-0.5' />
          <div>
            <p className='text-sm text-red-700 font-medium'>Failed to render artifact</p>
            <p className='text-xs text-red-600 mt-1'>{(err as Error).message}</p>
          </div>
        </div>
      </div>
    );
  }
});
