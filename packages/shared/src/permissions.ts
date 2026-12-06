export const PERMISSIONS = {
  DASHBOARD_PAGE: "dashboard.page",

  MEMBER_PAGE: "member.page",
  MEMBER_READ: "member.read",
  MEMBER_CREATE: "member.create",
  MEMBER_UPDATE: "member.update",
  MEMBER_DELETE: "member.delete",

  MEAL_PAGE: "meal.page",
  MEAL_READ: "meal.read",
  MEAL_CREATE: "meal.create",
  MEAL_UPDATE: "meal.update",
  MEAL_DELETE: "meal.delete",

  EXPENSE_PAGE: "expense.page",
  EXPENSE_READ: "expense.read",
  EXPENSE_CREATE: "expense.create",
  EXPENSE_UPDATE: "expense.update",
  EXPENSE_DELETE: "expense.delete",

  ROLE_PERMISSION_MANAGE: "role_permission.manage",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ALL_PERMISSIONS = Object.values(PERMISSIONS);
