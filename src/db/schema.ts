import { pgTable, text, integer, boolean, jsonb, timestamp, index } from 'drizzle-orm/pg-core';
import type { Character } from '@/rules/core/types';

export const characters = pgTable(
  'characters',
  {
    id: text('id').primaryKey(),
    userId: text('user_id'), // Clerk userId when signed in (nullable for public/guest share snapshots)
    settingId: text('setting_id').notNull().default('mistborn'),
    name: text('name').notNull().default('Unnamed Hero'),
    level: integer('level').notNull().default(1),
    shareSlug: text('share_slug').unique(),
    isPublic: boolean('is_public').notNull().default(false),
    data: jsonb('data').$type<Character>().notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('idx_characters_user_id').on(table.userId),
    index('idx_characters_share_slug').on(table.shareSlug),
    index('idx_characters_setting_id').on(table.settingId),
  ]
);

export type CharacterRow = typeof characters.$inferSelect;
export type NewCharacterRow = typeof characters.$inferInsert;
