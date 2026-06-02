import { DrizzleError } from 'drizzle-orm'
import type { ErrorRequestHandler } from 'express'

export const errorsMiddleware: ErrorRequestHandler = (
  error,
  _req,
  res,
  next
) => {
  if (error instanceof DrizzleError || error instanceof Error)
    res.status(500).json({ message: error.message, status: false })

  res.status(500).json({ message: 'Something went wrong!', state: false })

  next(error)
}
