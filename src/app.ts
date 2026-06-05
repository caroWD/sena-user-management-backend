import express from 'express'
import { corsMiddleware } from './middlewares/corsMiddleware'
import cookieParser from 'cookie-parser'
import { errorsMiddleware } from './middlewares/errorsMiddleware'
import { userRouter } from './modules/auth/users/infrastructure/userRouter'
import { jwtVerify } from 'jose'
import { JWT_SECRET } from '../config'
import session from 'express-session'

const basePath = '/api/v01'

export const app = express()

app.use(express.json())
app.use(corsMiddleware())
app.use(cookieParser())
app.use(
  session({
    secret: new TextEncoder().encode(JWT_SECRET),
    resave: false,
    saveUninitialized: true,
  })
)
app.use(async (req, _, next) => {
  const token = req.cookies.access_token as string

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(JWT_SECRET)
    )

    req.session.user = payload
  } catch {
    req.session.user = null
  }

  next()
})

app.use(`${basePath}/user`, userRouter)

app.use(errorsMiddleware)
