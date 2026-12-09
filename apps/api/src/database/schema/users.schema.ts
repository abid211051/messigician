import { pgTable } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
