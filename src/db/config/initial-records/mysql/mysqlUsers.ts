import { genSaltSync, hashSync } from 'bcryptjs'
import type { usersMysqlTable } from '../../../mysqlSchema'
import { SALT_ROUNDS } from '../../../../../config'

const salt = genSaltSync(Number(SALT_ROUNDS))

export const mysqlUsers: (typeof usersMysqlTable.$inferInsert)[] = [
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
