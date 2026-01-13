import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { formatResponse, healthCheck } from '@monorepo/shared'

const app = new Hono()

app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html>
    <head><title>Monorepo Web</title></head>
    <body>
      <h1>Monorepo Web Service</h1>
      <p>Status: OK</p>
    </body>
    </html>
  `)
})

app.get('/api/status', (c) => {
  return c.json(formatResponse('web', { status: 'ok' }))
})

app.get('/health', (c) => {
  return c.json(healthCheck())
})

const port = process.env.PORT || 8080
console.log(`Web Server starting on port ${port}`)
serve({ fetch: app.fetch, port })
