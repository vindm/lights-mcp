import { Thumbnail } from '#/src/components/Thumbnail';

export const UpliftAdExamples: React.FC<{
  adExamples: {
    adId: string;
    adName: string;
    thumbnailUrl: string;
  }[];
  openMediaModal: (data: any) => void;
}> = ({ adExamples, openMediaModal }) => {
  return (
    <div className='flex flex-row gap-2'>
      {adExamples.map((adExample) => (
        <Thumbnail
          key={adExample.adId}
          width={100}
          height={100}
          className='h-9 w-9 rounded cursor-pointer'
          src={'https://files.superads.ai/' + adExample.thumbnailUrl}
          alt={adExample.adName}
          onClick={() => openMediaModal(adExample)}
        />
      ))}
    </div>
  );
};
