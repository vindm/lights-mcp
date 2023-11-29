'use client';
import {platformOptions} from '#/src/constants/PlatformOptions';
import {Alert} from '#/src/components/Alert';
import {RocketLaunchIcon} from '@heroicons/react/20/solid';
import {useGetAdAccountsImportStatus} from '#/src/api/workspace';
import Loader from '#/src/components/Loader';
import {Progressbar} from '#/src/components/Progressbar';

function Page() {
  const workAdAccountImportQuery = useGetAdAccountsImportStatus();

  //const [modalData, setModalData] = useState<any | null>(null)
  return (
    <div className={'h-screen'}>
      <h1 className='w-full mb-6 bg-transparent text-2xl font-bold leading-none tracking-tight text-black md:text-3xl lg:text-4xl'>
        Home
      </h1>
      <p className='text-sm text-gray-750'>
        Welcome to Superads, simple and powerful ad analytics that helps everyone make better
        decisions. Get started by creating a report!
      </p>
      <div className='mt-6 mb-6'>
        <Alert symbol={RocketLaunchIcon}>
            It can take up to 48 hours for the initial import of Facebook & Instagram data,
            but once they are loaded in you will be able to perform queries in less than a second powered by our data
            platform
        </Alert>
      </div>

      <h3 className='mb-4 text-sm text-gray-550'>Connected accounts</h3>
      <div>
        {workAdAccountImportQuery.isLoading && (
          <div>
            <Loader />
          </div>
        )}
        {workAdAccountImportQuery.data?.map((adAccount) => {
          const platform = platformOptions.find((it) => it.value == adAccount.type);
          const percentage = Math.ceil(adAccount.importResult.percentage * 100);

          return (
            <div
              key={adAccount.id}
              className='flex border-b border-black/5 py-2 px-2.5 gap-2 items-center'
            >
              <div className='flex-1 text-sm text-gray-770 flex gap-3 items-center'>
                <img className='w-6 h-6' src={platform!.imgSrc} />
                {adAccount.adsAccountName} ({adAccount.adsAccountId})
              </div>
              <div className='w-72 flex gap-3 items-center'>
                <div className='text-sm text-gray-550'>Imported {percentage}%</div>
                <Progressbar className='flex-1' percentage={percentage} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Page;
