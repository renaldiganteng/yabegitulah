import { pool } from './pool.js'
import { hashPassword } from '../lib/password.js'

async function seed() {
  const email = 'admin@example.com'
  const password = await hashPassword('password123')

  await pool.execute(
    `INSERT INTO users (email, password_hash)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE email = email`,
    [email, password],
  )

  console.log(`Seeded user: ${email} / password123`)
  await pool.end()
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
