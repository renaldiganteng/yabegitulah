import type { LoginCredentials, LoginResult } from '../types/auth'

export interface AuthService {
  login(credentials: LoginCredentials): Promise<LoginResult>
}

export const authService: AuthService = {
  async login(credentials: LoginCredentials): Promise<LoginResult> {
    // UI-only placeholder: replace with real API call later.
    return {
      user: {
        email: credentials.email,
      },
    }
  },
}
