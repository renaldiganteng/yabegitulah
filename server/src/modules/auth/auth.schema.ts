import type { LoginInput } from './auth.types.js'

export function parseLoginInput(body: unknown): LoginInput {
  if (!body || typeof body !== 'object') {
    throw new Error('Invalid request body')
  }

  const { email, password } = body as Record<string, unknown>

  if (typeof email !== 'string' || !email.includes('@')) {
    throw new Error('Email is required')
  }

  if (typeof password !== 'string' || password.length < 6) {
    throw new Error('Password must be at least 6 characters')
  }

  return { email, password }
}
