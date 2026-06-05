import { defineConfig } from 'drizzle-kit'
import { DATABASE_URL, DB_DIALECT, DB_FILE_NAME } from './config'

export default defineConfig({
  out: './drizzle',
  schema:
    DB_DIALECT === 'sqlite'
      ? './src/db/sqliteSchema.ts'
      : './src/db/mysqlSchema.ts',
  dialect: DB_DIALECT === 'sqlite' ? 'sqlite' : 'mysql',
  dbCredentials: {
    url: DB_DIALECT === 'sqlite' ? DB_FILE_NAME : DATABASE_URL,
  },
})
