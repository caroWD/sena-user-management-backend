import express from 'express'
import { corsMiddleware } from './middlewares/corsMiddleware'
import cookieParser from 'cookie-parser'
import { errorsMiddleware } from './middlewares/errorsMiddleware'

export const app = express()

app.use(express.json())
app.use(corsMiddleware())
app.use(cookieParser())

app.get('/', (_, res) => res.send('Hello world!'))

app.use(errorsMiddleware)
