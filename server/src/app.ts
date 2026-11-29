import express from 'express'
import cors from 'cors'
import { env } from './config/env.js'
import { authRouter } from './modules/auth/auth.routes.js'
import { errorMiddleware } from './middlewares/error.middleware.js'

export const app = express()

app.use(cors({ origin: env.corsOrigin }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.use('/api/auth', authRouter)
app.use(errorMiddleware)
