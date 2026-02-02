import { pgTable, text, integer, timestamp, index, uniqueIndex } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { nanoid } from 'nanoid';

// Tabela de Usuários
export const users = pgTable(
  'User',
  {
    id: text('id').primaryKey().$defaultFn(() => nanoid()),
    email: text('email').notNull().unique(),
    password: text('password').notNull(),
    name: text('name'),
    createdAt: timestamp('createdAt').defaultNow().notNull(),
    updatedAt: timestamp('updatedAt').defaultNow().notNull(),
  },
  (table) => ({
    emailIdx: uniqueIndex('email_idx').on(table.email),
  })
);

// Tabela de Vídeos
export const videos = pgTable(
  'Video',
  {
    id: text('id').primaryKey().$defaultFn(() => nanoid()),
    userId: text('userId').notNull().references(() => users.id, { onDelete: 'cascade' }),
    originalUrl: text('originalUrl').notNull(),
    maskedId: text('maskedId').notNull().unique(),
    title: text('title'),
    videoType: text('videoType').notNull(), // 'youtube' | 'vimeo' | 'direct'
    createdAt: timestamp('createdAt').defaultNow().notNull(),
    updatedAt: timestamp('updatedAt').defaultNow().notNull(),
  },
  (table) => ({
    userIdIdx: index('userId_idx').on(table.userId),
    maskedIdIdx: uniqueIndex('maskedId_idx').on(table.maskedId),
  })
);

// Tabela de Estatísticas de Vídeo
export const videoStats = pgTable(
  'VideoStats',
  {
    id: text('id').primaryKey().$defaultFn(() => nanoid()),
    videoId: text('videoId').notNull().unique().references(() => videos.id, { onDelete: 'cascade' }),
    views: integer('views').default(0).notNull(),
    lastViewedAt: timestamp('lastViewedAt'),
  },
  (table) => ({
    videoIdIdx: index('videoId_idx').on(table.videoId),
  })
);

// Relações
export const usersRelations = relations(users, ({ many }) => ({
  videos: many(videos),
}));

export const videosRelations = relations(videos, ({ one, many }) => ({
  user: one(users, {
    fields: [videos.userId],
    references: [users.id],
  }),
  stats: one(videoStats, {
    fields: [videos.id],
    references: [videoStats.videoId],
  }),
}));

export const videoStatsRelations = relations(videoStats, ({ one }) => ({
  video: one(videos, {
    fields: [videoStats.videoId],
    references: [videos.id],
  }),
}));

// Tipos TypeScript
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Video = typeof videos.$inferSelect;
export type NewVideo = typeof videos.$inferInsert;
export type VideoStats = typeof videoStats.$inferSelect;
export type NewVideoStats = typeof videoStats.$inferInsert;
