import React from 'react';
import { DocumentTextIcon, PhotoIcon } from '@heroicons/react/24/outline';

export const Brief = (props) => {
  const { brief } = props;

  return (
    <div className={'flex flex-col w-full divide-y'}>
      <BriefSection title={'Copy'}>
        <BriefContentSection title={'Objective'}>{brief.copy.objective}</BriefContentSection>
        <BriefContentSection title={'Tone and Style'}>
          {brief.copy.toneAndStyle}
        </BriefContentSection>
        <BriefContentSection title={'Target Audience'}>
          {brief.copy.targetAudience}
        </BriefContentSection>
        <BriefContentSection title={'Message/USP'}>{brief.copy.messageUSP}</BriefContentSection>
      </BriefSection>
      <BriefSection title={'Image'}>
        <StyleLabels labels={brief.image.style.labels} />
        <BriefContentSection title={'Description'}>
          {brief.image.style.description}
        </BriefContentSection>
        <BriefContentSection title={'Background'}>
          {brief.image.composition.background}
        </BriefContentSection>
        <BriefContentSection title={'Midground'}>
          {brief.image.composition.midground}
        </BriefContentSection>
        <BriefContentSection title={'Foreground'}>
          {brief.image.composition.foreground}
        </BriefContentSection>
        <BriefContentSection title={'Technique'}>
          {brief.image.composition.technique}
        </BriefContentSection>
      </BriefSection>
    </div>
  );
};
const BriefSection = ({ icon: Icon, title, children }) => (
  <div className={'flex flex-col gap-y-3 py-6 px-6'}>
    <div className={'flex gap-x-2 items-center'}>
      {Icon ? <Icon className={'text-gray-500 w-4 h-4'} /> : null}
      <h3 className={'text-sm font-bold text-gray-700'}>{title}</h3>
    </div>
    <div className={'flex flex-col gap-y-3'}>{children}</div>
  </div>
);
const BriefContentSection = (props) => (
  <div className={'flex flex-col gap-y-2'}>
    <h4 className={'font-medium text-gray-900 text-sm'}>{props.title}</h4>
    <div className={''}>
      {typeof props.children === 'string' ? (
        <p className={'text-sm text-gray-700'}>{props.children}</p>
      ) : (
        props.children
      )}
    </div>
  </div>
);
const StyleLabels = (props) => (
  <div className={'flex gap-x-2'}>
    {props.labels.map((label) => (
      <div key={label} className={'rounded bg-gray-100 py-1 px-3'}>
        <span className={'font-medium text-xs'}>{label}</span>
      </div>
    ))}
  </div>
);
