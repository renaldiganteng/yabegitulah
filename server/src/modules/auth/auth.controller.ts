import type { Request, Response, NextFunction } from 'express'
import { parseLoginInput } from './auth.schema.js'
import { login } from './auth.service.js'
import { findUserById } from './auth.repository.js'
import type { AuthenticatedRequest } from '../../middlewares/auth.middleware.js'

export async function loginController(req: Request, res: Response, next: NextFunction) {
  try {
    const input = parseLoginInput(req.body)
    const result = await login(input)
    res.json(result)
  } catch (err) {
    next(err)
  }
}

export async function meController(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' })
      return
    }

    const user = await findUserById(req.user.sub)
    if (!user) {
      res.status(401).json({ message: 'Unauthorized' })
      return
    }

    res.json({ user })
  } catch (err) {
    next(err)
  }
}
