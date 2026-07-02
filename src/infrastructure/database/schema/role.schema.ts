import { pgTable, serial, varchar, timestamp, integer, type AnyPgColumn } from 'drizzle-orm/pg-core';
import { users } from './user.schema.js';

export const roles = pgTable('roles', {
    id: serial('id').primaryKey(),
    role_name: varchar('role_name', {
        length: 32,
    })
        .notNull()
        .unique(),
    created_by: integer('created_by').references((): AnyPgColumn => users.id),
    updated_by: integer('updated_by').references((): AnyPgColumn => users.id),
    deleted_by: integer('deleted_by').references((): AnyPgColumn => users.id),
    created_at: timestamp('created_at').defaultNow().notNull(),
    updated_at: timestamp('updated_at').$onUpdate(() => new Date()),
    deleted_at: timestamp('deleted_at'),
});
