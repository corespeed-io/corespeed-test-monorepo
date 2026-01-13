// 共享工具函数
export function formatResponse(service, data) {
  return {
    service,
    data,
    timestamp: new Date().toISOString()
  }
}

export function healthCheck() {
  return { healthy: true, timestamp: new Date().toISOString() }
}
