export interface LoginCredentials {
  email: string
  password: string
  rememberMe: boolean
}

export interface AuthUser {
  email: string
}

export interface LoginResult {
  user: AuthUser
}
