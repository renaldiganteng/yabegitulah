import { signAuthToken } from '../../lib/jwt.js'
import { verifyPassword } from '../../lib/password.js'
import { findUserByEmail } from './auth.repository.js'
import type { LoginInput, LoginResult } from './auth.types.js'

export async function login(input: LoginInput): Promise<LoginResult> {
  const user = await findUserByEmail(input.email)
  if (!user) {
    throw new Error('Invalid email or password')
  }

  const ok = await verifyPassword(input.password, user.password_hash)
  if (!ok) {
    throw new Error('Invalid email or password')
  }

  const token = signAuthToken({ sub: user.id, email: user.email })
  return {
    token,
    user: { id: user.id, email: user.email },
  }
}
