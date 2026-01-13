import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { formatResponse, healthCheck } from '@monorepo/shared'

const app = new Hono()

app.get('/', (c) => {
  return c.json(formatResponse('api', { status: 'ok', test: 'monorepo' }))
})

app.get('/health', (c) => {
  return c.json(healthCheck())
})

const port = process.env.PORT || 8080
console.log(`API Server starting on port ${port}`)
serve({ fetch: app.fetch, port })
