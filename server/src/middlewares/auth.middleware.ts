import type { Request, Response, NextFunction } from 'express'
import { verifyAuthToken, type AuthTokenPayload } from '../lib/jwt.js'

export interface AuthenticatedRequest extends Request {
  user?: AuthTokenPayload
}

export function authMiddleware(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Unauthorized' })
    return
  }

  try {
    const token = header.slice('Bearer '.length)
    req.user = verifyAuthToken(token)
    next()
  } catch {
    res.status(401).json({ message: 'Invalid token' })
  }
}
