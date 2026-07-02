import { pgTable, serial, varchar, timestamp, integer } from 'drizzle-orm/pg-core';
import { roles } from './role.schema.js';

export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    role_id: integer('role_id')
        .references(() => roles.id)
        .notNull(),
    username: varchar('username', {
        length: 24,
    })
        .notNull()
        .unique(),
    password: varchar('password', {
        length: 255,
    }).notNull(),
    full_name: varchar('full_name', {
        length: 80,
    }).notNull(),
    phone_number: varchar('phone_number', {
        length: 18,
    })
        .notNull()
        .unique(),
    created_by: integer('created_by'),
    updated_by: integer('updated_by'),
    deleted_by: integer('deleted_by'),
    created_at: timestamp('created_at').defaultNow().notNull(),
    updated_at: timestamp('updated_at').$onUpdate(() => new Date()),
    deleted_at: timestamp('deleted_at'),
});
