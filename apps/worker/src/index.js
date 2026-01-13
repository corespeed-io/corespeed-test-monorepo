import { formatResponse, healthCheck } from '@monorepo/shared'

console.log('Worker starting...')
console.log(formatResponse('worker', { status: 'running' }))

// 简单的 worker 循环
let counter = 0
setInterval(() => {
  counter++
  console.log(`Worker tick ${counter}`, formatResponse('worker', { tick: counter }))
}, 5000)

// 健康检查端口 (可选)
import http from 'http'
const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(healthCheck()))
  } else {
    res.writeHead(404)
    res.end('Not Found')
  }
})

const port = process.env.PORT || 8080
server.listen(port, () => {
  console.log(`Worker health check on port ${port}`)
})
