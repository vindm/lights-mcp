import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getWorkspaceWidgetsQueryKey } from '#/packages/homepage-insights/queries/useWorkspaceWidgetsQuery';
import {
  CreateWorkspaceWidgetRequest,
  UpdateWorkspaceWidgetRequest,
  WorkspaceWidget
} from '#/packages/homepage-insights/types/WorkspaceWidget';
import httpClient from '#/src/libs/api/backendHttpClient';

export function createWorkspaceWidgetApi(
  workspaceId: string,
  data: CreateWorkspaceWidgetRequest
): Promise<WorkspaceWidget> {
  return httpClient.post(`/workspace/${workspaceId}/widgets`, data);
}

export function updateWorkspaceWidgetApi(
  workspaceId: string,
  widgetId: string,
  data: UpdateWorkspaceWidgetRequest
): Promise<WorkspaceWidget> {
  return httpClient.put(`/workspace/${workspaceId}/widgets/${widgetId}`, data);
}

export const useWorkspaceWidgetsMutation = (
  workspaceId?: string,
  props?: {
    onSuccess?: (widget: WorkspaceWidget) => void | Promise<void>;
  }
) => {
  const queryClient = useQueryClient();

  if (!workspaceId) {
    throw new Error('Workspace ID is required');
  }

  const widgets = queryClient.getQueryData<WorkspaceWidget[]>(
    getWorkspaceWidgetsQueryKey(workspaceId)
  );

  return useMutation({
    mutationFn: (data: CreateWorkspaceWidgetRequest) => {
      if (!widgets || widgets.length === 0) {
        return createWorkspaceWidgetApi(workspaceId, data);
      }

      return updateWorkspaceWidgetApi(workspaceId, widgets[0].id, data);
    },
    onMutate: async (newWidget: CreateWorkspaceWidgetRequest) => {
      await queryClient.cancelQueries({
        queryKey: getWorkspaceWidgetsQueryKey(workspaceId)
      });

      const previousWidgets = queryClient.getQueryData<WorkspaceWidget[]>(
        getWorkspaceWidgetsQueryKey(workspaceId)
      );

      if (!previousWidgets || previousWidgets.length === 0) {
        const optimisticWidget: WorkspaceWidget = {
          id: `temp-${Date.now()}`,
          ...newWidget
        };

        queryClient.setQueryData(getWorkspaceWidgetsQueryKey(workspaceId), [optimisticWidget]);
      } else {
        const updatedWidgets = previousWidgets.map((widget, index) =>
          index === 0 ? { ...widget, ...newWidget } : widget
        );

        queryClient.setQueryData(getWorkspaceWidgetsQueryKey(workspaceId), updatedWidgets);
      }

      return { previousWidgets };
    },
    onError: (_error, _newWidget, context) => {
      if (context?.previousWidgets) {
        queryClient.setQueryData(getWorkspaceWidgetsQueryKey(workspaceId), context.previousWidgets);
      }
    },
    onSuccess: async (widget: WorkspaceWidget) => {
      queryClient.setQueryData(
        getWorkspaceWidgetsQueryKey(workspaceId),
        (old: WorkspaceWidget[] | undefined) => {
          if (!old || old.length === 0) {
            return [widget];
          }

          return old.map((w, index) => (index === 0 ? widget : w));
        }
      );
      props?.onSuccess?.(widget);
    }
  });
};
