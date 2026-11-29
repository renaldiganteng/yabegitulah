export interface UserRecord {
  id: number
  email: string
  password_hash: string
}

export interface AuthUser {
  id: number
  email: string
}

export interface LoginInput {
  email: string
  password: string
}

export interface LoginResult {
  token: string
  user: AuthUser
}
