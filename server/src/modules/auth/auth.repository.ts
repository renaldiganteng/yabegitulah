import type { RowDataPacket } from 'mysql2/promise'
import { pool } from '../../db/pool.js'
import type { AuthUser, UserRecord } from './auth.types.js'

type UserRow = RowDataPacket & UserRecord

export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  const [rows] = await pool.query<UserRow[]>('SELECT id, email, password_hash FROM users WHERE email = ? LIMIT 1', [email])
  return rows[0] ?? null
}

export async function findUserById(id: number): Promise<AuthUser | null> {
  const [rows] = await pool.query<(RowDataPacket & AuthUser)[]>(
    'SELECT id, email FROM users WHERE id = ? LIMIT 1',
    [id],
  )
  return rows[0] ?? null
}
