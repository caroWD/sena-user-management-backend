import { DrizzleError } from 'drizzle-orm'
import type { ErrorRequestHandler } from 'express'
import { ZodError } from 'zod'

export const errorsMiddleware: ErrorRequestHandler = (
  error,
  _req,
  res,
  next
) => {
  if (error instanceof ZodError)
    res.status(422).json({ message: JSON.parse(error.message), status: false })

  if (error instanceof DrizzleError || error instanceof Error)
    res.status(500).json({ message: error.message, status: false })

  res.status(500).json({ message: 'Something went wrong!', status: false })

  next(error)
}
