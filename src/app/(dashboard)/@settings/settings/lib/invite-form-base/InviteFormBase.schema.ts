import { z } from 'zod';
import { roles } from '#/packages/permissions/permissions';

export const invitesFormEmailSchema = z.string().email('Invalid email address');

export const invitesFormSchema = z.object({
  invites: z
    .array(
      z.object({
        email: invitesFormEmailSchema,
        role: z.enum(roles),
        workspaceIds: z.array(z.string()).min(1, 'At least one workspace must be selected')
      })
    )
    .min(1, 'At least one member must be invited')
});

export type InvitesFormData = z.infer<typeof invitesFormSchema>;
