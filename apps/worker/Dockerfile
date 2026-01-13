# apps/worker/Dockerfile
# 从根目录构建，以访问 packages/shared
FROM node:22-alpine

WORKDIR /app

# 复制 workspace 配置
COPY package.json pnpm-workspace.yaml ./

# 复制共享包
COPY packages/shared ./packages/shared

# 复制 Worker 应用
COPY apps/worker ./apps/worker

# 链接共享包
RUN cd packages/shared && npm link && cd /app/apps/worker && npm link @monorepo/shared

WORKDIR /app/apps/worker

ENV SERVICE_NAME=worker

EXPOSE 8080

CMD ["npm", "start"]
