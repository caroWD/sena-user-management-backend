import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import { getTemporalNow } from '../helpers/temporalHelper'

export const usersSqliteTable = sqliteTable('users', {
  id: integer('id', { mode: 'number' }).primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  createdAt: text('created_at').notNull().default(getTemporalNow().toJSON()),
  updatedAt: text('updated_at').notNull().default(getTemporalNow().toJSON()),
  deletedAt: text('deleted_at')
    .$type<string | null>()
    .$onUpdate(() => null),
})
