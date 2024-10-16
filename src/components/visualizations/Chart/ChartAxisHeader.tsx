import { AnimatePresence, motion } from 'framer-motion';
import React, { useContext, useState } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { classNames } from '#/packages/ui';
import { ChartAxisHeaderLabel } from '#/src/components/visualizations/Chart/ChartAxisHeaderLabel';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartYAxisLabel } from '#/src/components/visualizations/Chart/ChartYAxisLabel';
import { ChartYAxisSettingsDropdown } from '#/src/components/visualizations/Chart/settings/ChartYAxisSettingsDropdown';

export const ChartAxisHeader = (props) => {
  const {
    type,
    axisKeys,
    rowColorScale,
    columnColorScale,
    settingsModel,
    focusedXAxisKey,
    width,
    isStatic,
    showPlaceholder,
    className
  } = props;

  const { setDisableToolTip, adsAccountIds } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const [open, setOpen] = useState(false);

  const fields = axisKeys?.map((key) => modelFieldsMap?.get(key)).filter(Boolean) as ModelField[];

  return (
    <AnimatePresence>
      {axisKeys?.length || open ? (
        <motion.div
          className={classNames(
            'flex flex-col flex-1 relative z-30 overflow-hidden',
            type === 0 ? 'items-start' : 'items-end',
            className
          )}
          transition={{ duration: 0.3, delay: 0.3 }}
          initial={{ opacity: 0, transition: { delay: 0 } }}
          animate={{
            opacity: showPlaceholder
              ? 0.3
              : focusedXAxisKey && !axisKeys?.includes(focusedXAxisKey)
                ? 0
                : 1
          }}
          exit={{ opacity: 0 }}
        >
          <ChartAxisHeaderLabel
            top={0}
            type={type}
            align={'side'}
            label={
              <ChartYAxisSettingsDropdown
                buttonProps={{ className: 'group/header' }}
                type={type}
                columnColorScale={columnColorScale}
                rowColorScale={rowColorScale}
                settingsModel={settingsModel}
                setDisableToolTip={setDisableToolTip}
                open={open}
                onOpenChange={setOpen}
                isStatic={isStatic}
                label={
                  <ChartYAxisLabel
                    type={type}
                    fields={fields}
                    parentWidth={width}
                    focusedXAxisKey={focusedXAxisKey}
                    columnColorScale={columnColorScale}
                  />
                }
              />
            }
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
