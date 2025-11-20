import Image from 'next/image';
import { Fragment } from 'react';
import { classNames } from '#/packages/ui';
import { Message } from '#/src/app/(dashboard)/adgen/types';

interface MessageDisplayProps {
  message: Partial<Message>;
  aspectRatio: string;
  handleSuggestionClick: (suggestion: string) => void;
  setActiveAd: (ad: any) => void;
  isLast: boolean;
}

export function MessageDisplay({
  message,
  aspectRatio,
  handleSuggestionClick,
  setActiveAd,
  isLast
}: MessageDisplayProps) {
  return (
    <div className='flex flex-col flex-1 gap-2'>
      <div
        className={classNames('w-full flex flex-row gap-2 justify-start items-center', {
          'flex-row-reverse': message.role === 'user'
        })}
      >
        <div
          className={classNames('border p-2 rounded-lg w-fit max-w-[60%]', {
            'border-neutral-3 bg-neutral-1': message.role === 'user',
            'border-primary-2 bg-primary-1/60': message.role !== 'user'
          })}
        >
          {message.content?.split('\n').map((line: string, lineIdx: number) => (
            <Fragment key={lineIdx}>
              {line}
              <br />
            </Fragment>
          ))}
        </div>
        {message.ads && message.ads.some((ad: any) => ad.status === 'failed') && (
          <div className='text-sm text-red-800'>
            {message.ads.filter((ad: any) => ad.status === 'failed').length} error(s)
          </div>
        )}
      </div>
      {message.image && (
        <img
          src={message.image}
          className={classNames('rounded-lg max-h-[200px] w-fit', {
            'place-self-start': message.role === 'assistant',
            'place-self-end': message.role !== 'assistant'
          })}
        />
      )}
      {message.ads && (
        <div className='flex flex-row gap-4'>
          {message.ads.map((ad: any, idx: number) =>
            ad.status !== 'failed' ? (
              <div className='w-1/4' key={ad.id || idx}>
                {ad.status === 'succeeded' ? (
                  <Image
                    alt='Generated ad'
                    width={aspectRatio === '1:1' ? 1000 : aspectRatio === '16:9' ? 1344 : 768}
                    height={aspectRatio === '1:1' ? 1000 : aspectRatio === '16:9' ? 768 : 1344}
                    src={ad.image}
                    className='border border-stone-200 rounded-lg hover:cursor-pointer hover:scale-105 transition-transform'
                    onClick={() => setActiveAd(ad)}
                  />
                ) : ad.status === 'pending' ? (
                  <div
                    className='rounded-lg w-full animate-pulse bg-neutral-2 relative'
                    style={{
                      paddingBottom:
                        aspectRatio === '1:1'
                          ? '100%'
                          : aspectRatio === '16:9'
                            ? '56.25%'
                            : aspectRatio === '9:16'
                              ? '175%'
                              : '100%'
                    }}
                  >
                    <div className='absolute inset-0 flex items-center justify-center'>
                      Generating...
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null
          )}
        </div>
      )}
      {message.suggestions && isLast && (
        <div className='flex flex-col items-start gap-1'>
          {message.suggestions.map((suggestion: any) => (
            <div
              className='text-sm text-stone-600 rounded-md bg-primary-1/25 border border-primary-3 px-2 py-1 cursor-pointer hover:bg-primary-1'
              key={suggestion}
              onClick={() => handleSuggestionClick(suggestion)}
            >
              {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
