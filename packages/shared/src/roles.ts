export const ROLES = ["OWNER", "ADMIN", "MANAGER", "MEMBER"] as const;

export type Role = (typeof ROLES)[number];
