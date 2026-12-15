import React from 'react';

import { LEGAL_LINKS } from '../Settings.constants';
import SettingsLinkRow from './SettingsLinkRow';
import SettingsSection from './SettingsSection';

function SettingsLegal() {
  return (
    <SettingsSection titleId="label.legal">
      {LEGAL_LINKS.map((link, index) => (
        <SettingsLinkRow key={link.labelId} {...link} hasDivider={index < LEGAL_LINKS.length - 1} />
      ))}
    </SettingsSection>
  );
}

export default SettingsLegal;
