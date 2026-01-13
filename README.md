# corespeed-test-monorepo

测试 Monorepo 结构下的多服务构建。

## 目录结构

```
.
├── packages/
│   └── shared/           # 共享库
│       ├── package.json
│       └── src/
│           └── index.js
├── apps/
│   ├── api/              # API 服务
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── src/
│   │       └── index.js
│   ├── web/              # Web 前端
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── src/
│   │       └── index.js
│   └── worker/           # 后台 Worker
│       ├── Dockerfile
│       ├── package.json
│       └── src/
│           └── index.js
├── package.json          # 根 package.json (workspace)
└── pnpm-workspace.yaml
```

## 测试用例

### Case 1: 构建 API 服务
| 参数 | 值 |
|------|-----|
| `docker_file_path` | `apps/api/Dockerfile` |
| `context_path` | `` (根目录，需要访问 packages/) |

### Case 2: 构建 Web 服务
| 参数 | 值 |
|------|-----|
| `docker_file_path` | `apps/web/Dockerfile` |
| `context_path` | `` |

### Case 3: 构建 Worker 服务
| 参数 | 值 |
|------|-----|
| `docker_file_path` | `apps/worker/Dockerfile` |
| `context_path` | `` |

## 特点

- 所有服务都依赖 `@monorepo/shared` 共享包
- Dockerfile 需要从根目录构建以访问 packages/
- 验证 monorepo 场景下的构建能力

## 本地测试

```bash
# 构建 API 服务
docker build -t test-mono-api -f apps/api/Dockerfile .

# 构建 Web 服务
docker build -t test-mono-web -f apps/web/Dockerfile .

# 构建 Worker 服务
docker build -t test-mono-worker -f apps/worker/Dockerfile .
```
