import { Pool } from 'pg'
import { env } from './env'

export const pool = env.db.connectionString ?
  new Pool({
    connectionString: env.db.connectionString,
    ssl: { rejectUnauthorized: false },
  })
  : new Pool({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    database: env.db.database
  })

pool.on('connect', () => {
  console.log('Connected to PostgreSQL')
})

pool.on('error', (err) => {
  console.error('PostgreSQL connection error:', err)
})