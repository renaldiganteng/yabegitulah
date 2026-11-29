import { Router } from 'express'
import { loginController, meController } from './auth.controller.js'
import { authMiddleware } from '../../middlewares/auth.middleware.js'

export const authRouter = Router()

authRouter.post('/login', loginController)
authRouter.get('/me', authMiddleware, meController)
