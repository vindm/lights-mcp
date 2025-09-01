import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import React, { forwardRef } from 'react';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { withMockedProviders } from '#/src/utils/test-utils/withMockedProviders';
import { CreateWorkspaceForm, CreateWorkspaceFormProps } from '../CreateWorkspaceForm';

const mockMutateAsync = jest.fn().mockResolvedValue({
  name: 'My Workspace',
  website: 'https://example.com',
  timezone: expect.any(String)
});

jest.mock('../../queries/useCreateWorkspaceMutation', () => {
  return {
    __esModule: true,
    useCreateWorkspaceMutation: (opts?: { onSuccess?: (workspace: any) => any }) => ({
      mutateAsync: (...args: any[]) =>
        Promise.resolve(mockMutateAsync(...args)).then((workspace) =>
          opts?.onSuccess ? opts.onSuccess(workspace) : workspace
        )
    })
  };
});

jest.mock('../../../../src/libs/session/workspace/useWorkspace');

const mockUseWorkspace = useWorkspace as jest.Mock;

describe('CreateWorkspaceForm', () => {
  beforeEach(() => {
    mockUseWorkspace.mockReturnValue([null, jest.fn(), false]);
  });

  const TestComponent = forwardRef((props: Partial<CreateWorkspaceFormProps>, ref) => {
    return withMockedProviders(<CreateWorkspaceForm {...props} ref={ref} />);
  });

  it('renders form fields', () => {
    render(<TestComponent />);
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/website/i)).toBeInTheDocument();
  });

  it('shows error when name is empty', async () => {
    render(<TestComponent />);
    fireEvent.click(screen.getByText(/create/i));

    await waitFor(() => {
      expect(screen.getByText(/please type in a workspace name/i)).toBeInTheDocument();
    });
  });

  it('calls mutateAsync on valid submit', async () => {
    const onSuccess = jest.fn();
    render(<TestComponent onSuccess={onSuccess} />);

    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'My Workspace' } });
    fireEvent.change(screen.getByLabelText(/website/i), {
      target: { value: 'https://example.com' }
    });

    fireEvent.click(screen.getByText(/create/i));

    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'My Workspace',
          website: 'https://example.com',
          timezone: expect.any(String)
        })
      );
      expect(onSuccess).toHaveBeenCalled();
    });
  });
});
