export const roles = ['ADMIN', 'USER', 'GUEST'] as const;

export type Role = (typeof roles)[number];

const getLevelForRole = (role: Role): number => {
  return [...roles].reverse().findIndex((r) => r === role);
};

export const hasPermission = (userRole: Role, minTargetRole: Role): boolean => {
  return getLevelForRole(userRole) >= getLevelForRole(minTargetRole);
};
