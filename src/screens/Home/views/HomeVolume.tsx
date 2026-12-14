import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import Box from 'components/core/Box';
import Card from 'components/core/Card';
import Text from 'components/core/Text';

import { VOLUME_NO_SELECTION } from '../Home.constants';
import {
  getVolumeColumns,
  getVolumePeak,
  getVolumeScaleSteps,
  getVolumeTotal,
} from '../Home.helpers';
import { THomeVolumeProps } from '../Home.types';
import HomeVolumePlot from './HomeVolumePlot';
import HomeVolumeStat from './HomeVolumeStat';

function HomeVolume({ noteVolume }: THomeVolumeProps) {
  const { t } = useTranslation();
  const [selectedIndex, setSelectedIndex] = useState(VOLUME_NO_SELECTION);

  const columns = useMemo(() => getVolumeColumns(noteVolume), [noteVolume]);
  const peak = useMemo(() => getVolumePeak(columns), [columns]);
  const scaleMax = Math.max(peak, 1);
  const scaleSteps = useMemo(() => getVolumeScaleSteps(scaleMax), [scaleMax]);

  const selectedColumn = selectedIndex >= 0 ? columns[selectedIndex] : undefined;
  const activeColumn = selectedColumn ?? columns.find((column) => column.isToday);
  const hasAverage = noteVolume.average.length > 0;

  function handleSelect(index: number) {
    setSelectedIndex((previous) => (previous === index ? VOLUME_NO_SELECTION : index));
  }

  return (
    <Card gap="sm">
      <Box flexDirection="row" alignItems="baseline" justifyContent="space-between">
        <Text textId="screens.home.volume.title" variant="textBodyBold" />
        <Text variant="textBodySmall" color="textTertiary">
          {t('label.noteCount', { count: getVolumeTotal(noteVolume.current) })}
        </Text>
      </Box>
      <Box flexDirection="row" gap="m">
        <HomeVolumeStat
          labelId={selectedColumn?.labelId ?? 'label.today'}
          value={activeColumn?.current ?? 0}
          color="accent"
        />
        {hasAverage && (
          <HomeVolumeStat
            labelId="label.average"
            value={activeColumn?.average ?? 0}
            color="textPrimary"
          />
        )}
      </Box>
      <HomeVolumePlot
        columns={columns}
        scaleMax={scaleMax}
        scaleSteps={scaleSteps}
        selectedIndex={selectedIndex}
        onSelect={handleSelect}
      />
    </Card>
  );
}

export default HomeVolume;
