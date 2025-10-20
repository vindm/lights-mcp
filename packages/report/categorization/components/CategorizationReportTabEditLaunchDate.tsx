import { CalendarIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import { AdBreakdownSpecsSegmentLaunchDateWithin } from '#/packages/model/types/AdBreakdownModel';
import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { FieldRenderFormat } from '#/packages/model-field';
import { Button, Select } from '#/packages/ui';
import { CUSTOM_LAST_UNIT_LABELS } from '#/src/components/filters/date-range/consts';
import { NumericValueControl } from '#/src/components/filters/filter/controls/NumericValueControl';

export const CategorizationReportTabEditLaunchDate: React.FC<{
  launchDateWithin?: AdBreakdownSpecsSegmentLaunchDateWithin;
  setLaunchDateWithin: React.Dispatch<
    React.SetStateAction<AdBreakdownSpecsSegmentLaunchDateWithin | undefined>
  >;
  hiddenFilter: boolean;
  setHiddenFilter: React.Dispatch<React.SetStateAction<boolean>>;
}> = ({ launchDateWithin, setLaunchDateWithin, hiddenFilter, setHiddenFilter }) => {
  return (
    <div className='flex items-center gap-4'>
      <Button
        icon={hiddenFilter ? CalendarIcon : XMarkIcon}
        tip={hiddenFilter ? 'Show launch date filter' : 'Remove launch date filter'}
        color='default'
        isActive={!hiddenFilter}
        size='xs'
        onClick={() => {
          setHiddenFilter((prev) => {
            const newValue = !prev;

            setLaunchDateWithin((prev) => {
              if (!newValue) {
                return {
                  ...prev,
                  n: 7,
                  unit: CUSTOM_LAST_UNIT.DAY
                };
              }

              return undefined;
            });

            return newValue;
          });
        }}
        className='z-10 relative h-7'
      />
      <motion.div
        initial={false}
        animate={{
          x: hiddenFilter ? -100 : 0,
          opacity: hiddenFilter ? 0 : 1
        }}
        transition={{
          duration: 0.15,
          ease: 'easeInOut'
        }}
        className='w-full flex-1'
      >
        <div className='flex items-center gap-2 w-full flex-1'>
          <span className='text-xs font-medium leading-7 text-gray-700 '>Ads launched within</span>
          <NumericValueControl
            format={FieldRenderFormat.NUMBER}
            inputClassName='w-[40px]'
            className='min-w-auto'
            value={launchDateWithin?.n}
            onChange={(e) => {
              setLaunchDateWithin((prev) => ({
                ...prev,
                n: Number(e.target.value),
                unit: prev?.unit || CUSTOM_LAST_UNIT.DAY
              }));
            }}
          />

          <Select
            buttonProps={{
              flex: true,
              className: 'w-full',
              truncate: true,
              ['data-testid']: 'select-filter-value-dropdown'
            }}
            buttonClassName={'truncate'}
            containerClassName={'w-auto flex flex-1 basis-1/6 truncate'}
            color={'white'}
            weight={'outline'}
            dropdownMenuClassName='max-w-[400px]'
            options={[CUSTOM_LAST_UNIT.DAY, CUSTOM_LAST_UNIT.WEEK, CUSTOM_LAST_UNIT.MONTH].map(
              (option) => ({
                id: option,
                value: option,
                label: CUSTOM_LAST_UNIT_LABELS[option]
              })
            )}
            value={launchDateWithin?.unit || CUSTOM_LAST_UNIT.DAY}
            onChange={(value) => {
              setLaunchDateWithin((prev) => ({
                ...prev,
                unit: value as CUSTOM_LAST_UNIT,
                n: prev?.n || 7
              }));
            }}
            placeholder={'Select value'}
          />
        </div>
      </motion.div>
    </div>
  );
};
