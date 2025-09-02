import { Thumbnail } from '#/src/components/Thumbnail';

export const UpliftAdExamples: React.FC<{
  adExamples: {
    adid: string;
    adname: string;
    thumbnailurl: string;
  }[];
}> = ({ adExamples }) => {
  return (
    <div className='flex flex-row gap-2'>
      {adExamples.map((adExample) => (
        <div key={adExample.adid} className='flex flex-col gap-2'>
          <Thumbnail
            width={100}
            height={100}
            src={'https://files.superads.ai/' + adExample.thumbnailurl}
            alt={adExample.adname}
          />
        </div>
      ))}
    </div>
  );
};
