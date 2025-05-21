'use client';

import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/20/solid';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import classNames from 'classnames';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { TextArea } from 'react-aria-components';
import { useForm } from 'react-hook-form';
import { Button, Modal } from '#/packages/ui';
import { BrandSelector } from '#/src/app/(dashboard)/adgen/BrandSelector';
import { MessageDisplay } from '#/src/app/(dashboard)/adgen/MessageDisplay';
import { Ad, Message } from '#/src/app/(dashboard)/adgen/types';
import pusher from '#/src/libs/pusher/pusher';

export enum FlowState {
  Describe = 'describe',
  Answer = 'answer',
  Chat = 'chat'
}
interface AdgenChatProps {
  chatId?: string | null;
  initialMessages?: Partial<Message>[];
  initialAdDetails?: any;
  initialFlowState?: FlowState;
  activeBrandId?: string | null;
  setActiveBrandId?: (id: string | null) => void;
}

export function AdgenChat({
  chatId = null,
  initialMessages = [],
  initialAdDetails = {},
  initialFlowState = FlowState.Describe,
  activeBrandId = null,
  setActiveBrandId = () => undefined
}: AdgenChatProps) {
  const [flowState, setFlowState] = useState<FlowState>(initialFlowState);
  const [messages, setMessages] = useState<Partial<Message>[]>(initialMessages);
  const [adDetails, setAdDetails] = useState<any>(initialAdDetails);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [activeAd, setActiveAd] = useState<any>(null);
  const queryClient = useQueryClient();

  const { register, setValue, getValues } = useForm();

  const handleAdgenStarted = useCallback(
    (data: any) => {
      setMessages((messages) => {
        return messages.map((m) => {
          // Only change the relevant message
          if (m.id === data.message_id) {
            return {
              ...m,
              ads: m.ads
                ?.map((ad, index, array) => {
                  if (ad.id === data.ad.id) {
                    return { ...ad, ...data.ad };
                  } else if (
                    !ad.id &&
                    !array.slice(0, index).some((a) => !a.id) &&
                    !array.some((a) => a.id === data.ad.id)
                  ) {
                    return { ...ad, ...data.ad };
                  }
                  return ad;
                })
                .sort((a, b) => (a.id && b.id ? a.id.localeCompare(b.id) : a.id ? -1 : 1))
            };
          } else {
            return m;
          }
        });
      });
    },
    [setMessages]
  );

  const handleAdgenCompleted = useCallback(
    (data: any) => {
      setMessages((messages) => {
        return messages.map((m) => {
          // Only change the relevant message
          if (m.id === data.message_id) {
            return {
              ...m,
              ads: m.ads?.map((ad) => {
                // In the message, only change the ad with relevant id
                if (ad.id === data.ad_id) {
                  return {
                    ...ad,
                    status: data.status,
                    image: data.image,
                    image_s3_key: data.image_s3_key
                  };
                } else {
                  return ad;
                }
              })
            };
          } else {
            return m;
          }
        });
      });
    },
    [setMessages]
  );

  useEffect(() => {
    if (!chatId) {
      return;
    }

    const channelName = `adgen.${chatId}`;

    // eslint-disable-next-line no-console
    console.log('Subscribing to channel:', channelName);

    const channel = pusher.subscribe(channelName);
    channel.bind('adgen_started', handleAdgenStarted);
    channel.bind('adgen_completed', handleAdgenCompleted);

    return () => {
      channel.unbind('adgen_started', handleAdgenStarted);
      channel.unbind('adgen_completed', handleAdgenCompleted);
      pusher.unsubscribe(channelName);
    };
  }, [chatId, queryClient, handleAdgenStarted, handleAdgenCompleted]);

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const formData = new FormData();
      formData.append('file', file);

      try {
        const response = await fetch('/api/adgen/upload', {
          method: 'POST',
          body: formData
        });

        if (!response.ok) {
          throw new Error('Upload failed');
        }

        const data = await response.json();
        setUploadedImage(data.serving_url);
      } catch (error) {
        console.error('Error uploading image:', error);
        // Optionally, you can set an error state or show a notification to the user
      }
    }
  };

  const handleSend = () => {
    const message = getValues('message');

    if (!message) {
      return;
    }

    setValue('message', '');
    setUploadedImage(null);
    const updatedMessages = [...messages];

    if (uploadedImage) {
      updatedMessages.push({ role: 'user', content: message, image: uploadedImage });
    } else {
      updatedMessages.push({ role: 'user', content: message });
    }

    if (flowState === FlowState.Describe) {
      sendAdDescription({
        message: message,
        brand_id: activeBrandId
      });
    } else if (flowState === FlowState.Answer) {
      sendAdDescription({
        message: message,
        chat_id: chatId
      });
    } else if (flowState === FlowState.Chat) {
      sendChatMessage({
        message: message,
        controlnet_image: uploadedImage,
        chat_id: chatId
      });
    }
    setMessages(updatedMessages);
  };

  const { mutate: sendAdDescription, isPending: isSendingAdDescription } = useMutation({
    mutationFn: (data: any) => {
      return fetch('/api/adgen/description', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
          'Content-Type': 'application/json'
        }
      }).then((res) => res.json());
    },
    onSuccess: (data) => {
      if (!chatId) {
        const chat = data.chat;
        queryClient.invalidateQueries({ queryKey: ['adgen-chats'] });
        // Optimistically add the new chat to the query data
        queryClient.setQueryData(['adgen-chats'], (oldData: any) => {
          const newChat = {
            id: chat.id,
            title: chat.title,
            created_at: chat.created_at,
            brand_id: chat.brand_id
          };
          return oldData ? [newChat, ...oldData] : [newChat];
        });

        // Update the URL without reloading the page
        window.history.pushState({}, '', `/adgen/chats/${data.chat.id}`);
      }
      setAdDetails(data.details);

      const updatedMessages = [...messages];

      const assistantMessage = data.assistant_message;
      if (Object.values(data.details).some((value) => value === null)) {
        setFlowState(FlowState.Answer);
        updatedMessages.push({
          id: assistantMessage.id,
          content: assistantMessage.content,
          suggestions: assistantMessage.suggestions,
          role: 'assistant'
        });
      } else {
        setFlowState(FlowState.Chat);
        updatedMessages.push({
          id: assistantMessage.id,
          content: assistantMessage.content,
          role: 'assistant',
          ads: Array(4).fill({ status: 'pending' })
        });
      }

      setMessages(updatedMessages);
    }
  });

  const handleVariationsFromPrompt = (ad: Ad) => {
    const messageText = 'Please, generate some variations of the selected image';
    setMessages((prevMessages) => [
      ...prevMessages,
      {
        role: 'user',
        content: messageText,
        image: activeAd.image
      }
    ]);
    sendChatMessage({
      message: messageText,
      image: ad.image_s3_key,
      brainstormed_details: ad.inputs,
      output_dimensions: ad.outputs,
      txt2img_prompt: ad.txt2img_prompt,
      chat_id: chatId
    });
    setActiveAd(null); // close the modal
  };

  const handleVariationsFromComposition = () => {
    const messageText = 'Please, generate similar images';
    setMessages((prevMessages) => [
      ...prevMessages,
      {
        role: 'user',
        content: messageText,
        image: activeAd.image
      }
    ]);
    sendChatMessage({
      message: messageText,
      image: activeAd.image_s3_key,
      controlnet_image: activeAd.image,
      chat_id: chatId
    });
    setActiveAd(null); // close the modal
  };

  const handleSuggestionClick = (suggestion: string) => {
    const updatedMessages = [...messages];

    updatedMessages.push({ role: 'user', content: suggestion });

    sendAdDescription({
      message: suggestion,
      chat_id: chatId
    });

    setMessages(updatedMessages);
  };

  const { mutate: sendChatMessage, isPending: isSendingChatMessage } = useMutation({
    mutationFn: (data: any) => {
      return fetch('/api/adgen/chat', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
          'Content-Type': 'application/json'
        }
      }).then((res) => res.json());
    },
    onSuccess: (data) => {
      const assistantMessage = {
        role: 'assistant',
        id: data.id,
        content: data.message,
        ads: Array(4).fill({ status: 'pending' })
      };

      setMessages((prevMessages: any) => [...prevMessages, assistantMessage]);
    }
  });

  const isPending = isSendingChatMessage || isSendingAdDescription;

  return (
    <div id='adgen'>
      {activeAd && (
        <ActiveAdModal
          ad={activeAd}
          aspectRatio={adDetails?.aspect_ratio}
          onClose={() => setActiveAd(null)}
          onVariationsFromPrompt={handleVariationsFromPrompt}
          onVariationsFromComposition={handleVariationsFromComposition}
        />
      )}
      <div className='flex flex-col gap-4'>
        <div className='border border-neutral-3 rounded-lg p-2 flex flex-col gap-2 max-w-[1000px]'>
          <h2 className='text-lg font-semibold flex items-center justify-between'>
            <span>{flowState === FlowState.Describe ? 'Ad Description' : 'Chat'}</span>
            <BrandSelector activeBrandId={activeBrandId} setActiveBrandId={setActiveBrandId} />
          </h2>
          {messages.map((message: any, msgIndex: number) => (
            <div
              key={msgIndex}
              className={classNames('flex flex-row gap-2', {
                'self-stretch flex-row-reverse': message.role === 'user',
                'self-stretch': message.role === 'assistant'
              })}
            >
              <div
                className={classNames(
                  'flex-none font-semibold w-8 h-8 border rounded-full flex items-center justify-center ',
                  {
                    'bg-primary-1/20 border-primary-2': message.role === 'assistant',
                    'bg-neutral-1/20 border-neutral-3': message.role === 'user'
                  }
                )}
              >
                {message.role === 'assistant' ? 'AI' : 'U'}
              </div>

              <MessageDisplay
                message={message}
                aspectRatio={adDetails?.aspect_ratio}
                handleSuggestionClick={handleSuggestionClick}
                setActiveAd={setActiveAd}
                isLast={msgIndex === messages.length - 1}
              />

              <div className='flex-none w-8'></div>
            </div>
          ))}
          <div className='flex flex-row items-end gap-2'>
            <TextArea
              className='text-sm border border-neutral-3 rounded-lg w-full'
              placeholder={
                flowState === FlowState.Describe
                  ? 'Describe the ad you want to create in as much or as little detail as you like'
                  : 'Type your message here'
              }
              {...register('message')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (!isPending) {
                    handleSend();
                  }
                }
              }}
            ></TextArea>
            <div className='flex flex-col'>
              {/* Disable uploading functionality for now */}
              {false && flowState === FlowState.Chat && (
                <>
                  <Button
                    size='sm'
                    color='primary'
                    onClick={() => document.getElementById('imageUpload')?.click()}
                    isDisabled={isPending}
                  >
                    Upload
                  </Button>
                  <input
                    type='file'
                    id='imageUpload'
                    style={{ display: 'none' }}
                    onChange={handleImageUpload}
                  />
                </>
              )}
              <Button
                className='p-1 rounded-lg'
                size='sm'
                color='neutral'
                onClick={handleSend}
                weight='ghost'
                isDisabled={isPending}
              >
                {isPending ? (
                  <LoadingIcon className={'size-6'} />
                ) : (
                  <SendIcon className={'size-6 text-stone-700'} />
                )}
              </Button>
            </div>
          </div>
          {uploadedImage && (
            <img src={uploadedImage} className='rounded-lg mt-2 max-h-[100px] w-fit' />
          )}
        </div>
      </div>
    </div>
  );
}

function LoadingIcon({ className }: any) {
  return (
    <svg
      className={classNames('animate-spin', className)}
      width='24'
      height='24'
      viewBox='0 0 24 24'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        fill='none'
        stroke='currentColor'
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M12 3a9 9 0 1 0 9 9'
      />
    </svg>
  );
}

function SendIcon({ className }: any) {
  return (
    <svg
      className={className}
      width='24'
      height='24'
      viewBox='0 0 24 24'
      xmlns='http://www.w3.org/2000/svg'
    >
      <g fill='none' fillRule='evenodd'>
        <path d='m12.594 23.258l-.012.002l-.071.035l-.02.004l-.014-.004l-.071-.036q-.016-.004-.024.006l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.016-.018m.264-.113l-.014.002l-.184.093l-.01.01l-.003.011l.018.43l.005.012l.008.008l.201.092q.019.005.029-.008l.004-.014l-.034-.614q-.005-.019-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.003-.011l.018-.43l-.003-.012l-.01-.01z' />
        <path
          fill='currentColor'
          d='M17.991 6.01L5.399 10.563l4.195 2.428l3.699-3.7a1 1 0 0 1 1.414 1.415l-3.7 3.7l2.43 4.194L17.99 6.01Zm.323-2.244c1.195-.433 2.353.725 1.92 1.92l-5.282 14.605c-.434 1.198-2.07 1.344-2.709.241l-3.217-5.558l-5.558-3.217c-1.103-.639-.957-2.275.241-2.709z'
        />
      </g>
    </svg>
  );
}
interface ActiveAdModalProps {
  ad: Ad;
  onClose: () => void;
  onVariationsFromPrompt: (ad: Ad) => void;
  onVariationsFromComposition: () => void;
  aspectRatio: string;
}

function ActiveAdModal({
  ad,
  onClose,
  onVariationsFromPrompt,
  onVariationsFromComposition,
  aspectRatio
}: ActiveAdModalProps) {
  const [prompt, setPrompt] = useState(ad.txt2img_prompt);
  const [isShowingDetails, setIsShowingDetails] = useState(false);

  return (
    <Modal show size={'6xl'} onClose={onClose} title={'Generated Ad'}>
      <div className='h-full w-full flex flex-col items-center gap-8'>
        <div className='flex-1 flex justify-center items-start'>
          <Image
            src={ad.image || ''}
            alt='Generated Ad'
            width={aspectRatio === '1:1' ? 1000 : aspectRatio === '16:9' ? 1344 : 768}
            height={aspectRatio === '1:1' ? 1000 : aspectRatio === '16:9' ? 768 : 1344}
            className='rounded-lg w-fit max-h-[80vh] border border-neutral-2 shadow-lg'
          />
        </div>
        <div className='w-1/2 flex flex-col gap-8'>
          <Button
            size='xl'
            color='primary'
            onClick={() => onVariationsFromPrompt({ ...ad, txt2img_prompt: prompt })}
          >
            Create variations from prompt
          </Button>
          <Button
            className='hidden'
            size='lg'
            color='primary'
            onClick={onVariationsFromComposition}
          >
            Create variations from composition
          </Button>

          <Button size='lg' color='neutral' onClick={() => setIsShowingDetails((x) => !x)}>
            <span className='flex flex-row gap-2 items-center justify-center'>
              <span>{isShowingDetails ? 'Hide' : 'Show'} details</span>
              {isShowingDetails ? (
                <ChevronUpIcon className='size-6 text-stone-700' />
              ) : (
                <ChevronDownIcon className='size-6 text-stone-700' />
              )}
            </span>
          </Button>
          {isShowingDetails && (
            <div className='flex flex-col gap-8'>
              <div className='flex flex-col gap-4'>
                <h3 className='text-lg font-semibold'>Ad Prompt</h3>
                <TextArea
                  value={prompt as string | undefined}
                  onChange={(e) => setPrompt(e.target.value)}
                  className='w-full p-2 border border-neutral-3 rounded-lg min-h-[300px]'
                />
              </div>
              <div className='flex flex-col gap-4'>
                <h3 className='text-lg font-semibold'>Ad Inputs</h3>
                {ad.inputs &&
                  Object.entries(ad.inputs).map(([key, value]) => (
                    <div key={key} className='flex flex-col gap-2'>
                      <label className='font-medium'>{key}</label>
                      <TextArea
                        disabled
                        value={value as string | undefined}
                        className='w-full p-2 border border-neutral-3 rounded-lg'
                      />
                    </div>
                  ))}
              </div>
              <div className='flex flex-col gap-4'>
                <h3 className='text-lg font-semibold'>Ad Outputs</h3>
                {ad.outputs &&
                  Object.entries(ad.outputs).map(([key, value]) => (
                    <div key={key} className='flex flex-col gap-2'>
                      <label className='font-medium'>{key}</label>
                      <TextArea
                        disabled
                        value={value as string | undefined}
                        className='w-full p-2 border border-neutral-3 rounded-lg'
                      />
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
