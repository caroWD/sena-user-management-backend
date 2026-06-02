import { SALT_ROUNDS } from '../../../../../config'
import type { usersSqliteTable } from '../../../sqliteSchema'
import { genSaltSync, hashSync } from 'bcryptjs'

const salt = genSaltSync(Number(SALT_ROUNDS))

export const sqliteUsers: (typeof usersSqliteTable.$inferInsert)[] = [
  {
    name: 'Juan Pérez',
    email: 'juan@ejemplo.com',
    password: hashSync('Juan123/*', salt),
  },
  {
    name: 'María García',
    email: 'maria@ejemplo.com',
    password: hashSync('Maria123/*', salt),
  },
]
