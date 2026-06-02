import 'dotenv/config'

export const {
  NODE_ENV = 'development',
  PORT = '3000',
  ACCEPTED_ORIGINS = '4000',
  DB_FILE_NAME = 'local.db',
  DB_DIALECT = 'sqlite',
  DATABASE_URL = 'mysql://root:mypassword@localhost:3306/mysql',
} = process.env
