# apps/api/Dockerfile
# 从根目录构建，以访问 packages/shared
FROM node:22-alpine

WORKDIR /app

# 复制 workspace 配置
COPY package.json pnpm-workspace.yaml ./

# 复制共享包
COPY packages/shared ./packages/shared

# 复制 API 应用
COPY apps/api ./apps/api

# 安装依赖
WORKDIR /app/apps/api
RUN npm install --production

# 链接共享包
WORKDIR /app
RUN cd packages/shared && npm link && cd /app/apps/api && npm link @monorepo/shared

WORKDIR /app/apps/api

ENV SERVICE_NAME=api

EXPOSE 8080

CMD ["npm", "start"]
