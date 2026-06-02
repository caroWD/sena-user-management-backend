import {
  DATABASE_HOST,
  DATABASE_NAME,
  DATABASE_PASSWORD,
  DATABASE_USER,
  DB_DIALECT,
  DB_FILE_NAME,
} from '../../../config'
import { createPool } from 'mysql2/promise'
import { createClient } from '@libsql/client'
import { drizzle as sqliteDrizzle } from 'drizzle-orm/libsql'
import { drizzle as mysqlDrizzle } from 'drizzle-orm/mysql2'
import { usersSqliteTable } from '../sqliteSchema'
import { sqliteUsers } from './initial-records/sqlite/sqliteUsers'
import { usersMysqlTable } from '../mysqlSchema'
import { mysqlUsers } from './initial-records/mysql/mysqlUsers'

const clientSqlite = createClient({ url: DB_FILE_NAME })

const poolConnection = createPool({
  host: DATABASE_HOST,
  user: DATABASE_USER,
  password: DATABASE_PASSWORD,
  database: DATABASE_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

export const sqliteDB = sqliteDrizzle({ client: clientSqlite })

export const mysqlDB = mysqlDrizzle({ client: poolConnection })

const main = async (): Promise<void> => {
  if (DB_DIALECT === 'sqlite') {
    await sqliteDB.insert(usersSqliteTable).values(sqliteUsers)
  } else {
    await mysqlDB.insert(usersMysqlTable).values(mysqlUsers)
  }
}

main()
