import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

export interface AuthTokenPayload {
  sub: number
  email: string
}

export function signAuthToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, env.jwt.secret, { expiresIn: env.jwt.expiresIn })
}

export function verifyAuthToken(token: string): AuthTokenPayload {
  return jwt.verify(token, env.jwt.secret) as AuthTokenPayload
}
