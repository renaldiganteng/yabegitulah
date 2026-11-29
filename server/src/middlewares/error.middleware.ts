import type { Request, Response, NextFunction } from 'express'

export function errorMiddleware(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  const message = err instanceof Error ? err.message : 'Internal server error'
  const status = message === 'Invalid email or password' || message === 'Unauthorized' ? 401 : 400

  if (message === 'Internal server error') {
    console.error(err)
    res.status(500).json({ message })
    return
  }

  res.status(status).json({ message })
}
