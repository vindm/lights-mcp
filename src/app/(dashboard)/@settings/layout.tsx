'use client';
import SettingsModal from './SettingsModal';

const SettingsLayout = ({ children }: { children: React.ReactNode }) => {
  return <SettingsModal>{children}</SettingsModal>;
};

export default SettingsLayout;
