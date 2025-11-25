import React, { ReactNode, createContext, useContext, useState } from 'react';
import CreateOrganizationModal from './CreateOrganizationModal';
import { DeleteOrganizationModal } from './DeleteOrganizationModal';
import { LeaveOrganizationModal } from './LeaveOrganizationModal';
import { OrganizationSettingsModal } from './OrganizationSettingsModal';

type OrganizationActionsContextType = {
  openCreateOrganizationModal: () => void;
  openLeaveOrganizationModal: () => void;
  openDeleteOrganizationModal: () => void;
  openOrganizationSettingsModal: () => void;
};

const OrganizationActionsContext = createContext<OrganizationActionsContextType | undefined>(
  undefined
);

export const OrganizationActionsProvider: React.FC<{
  children: ReactNode;
}> = ({ children }) => {
  const [createOrganizationModalOpen, setCreateOrganizationModalOpen] = useState(false);
  const [leaveOrganizationModalOpen, setLeaveOrganizationModalOpen] = useState(false);
  const [deleteOrganizationModalOpen, setDeleteOrganizationModalOpen] = useState(false);
  const [organizationSettingsModalOpen, setOrganizationSettingsModalOpen] = useState(false);

  const openCreateOrganizationModal = () => setCreateOrganizationModalOpen(true);
  const openLeaveOrganizationModal = () => setLeaveOrganizationModalOpen(true);
  const openDeleteOrganizationModal = () => setDeleteOrganizationModalOpen(true);
  const openOrganizationSettingsModal = () => setOrganizationSettingsModalOpen(true);

  return (
    <OrganizationActionsContext.Provider
      value={{
        openCreateOrganizationModal,
        openLeaveOrganizationModal,
        openDeleteOrganizationModal,
        openOrganizationSettingsModal
      }}
    >
      <CreateOrganizationModal
        show={createOrganizationModalOpen}
        setOpen={setCreateOrganizationModalOpen}
      />
      <LeaveOrganizationModal
        show={leaveOrganizationModalOpen}
        setOpen={setLeaveOrganizationModalOpen}
      />
      <DeleteOrganizationModal
        show={deleteOrganizationModalOpen}
        setOpen={setDeleteOrganizationModalOpen}
      />
      <OrganizationSettingsModal
        show={organizationSettingsModalOpen}
        setOpen={setOrganizationSettingsModalOpen}
      />

      {children}
    </OrganizationActionsContext.Provider>
  );
};

export const useOrganizationActionsContext = (): OrganizationActionsContextType => {
  const context = useContext(OrganizationActionsContext);

  if (!context) {
    throw new Error(
      'useOrganizationActionsContext must be used within an OrganizationActionsProvider'
    );
  }

  return context;
};
