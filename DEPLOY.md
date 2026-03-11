# 部署到 Vercel 指南

## 方法一: 通过 Vercel 网站部署 (推荐)

1. **创建 GitHub 仓库**
   ```bash
   # 在 GitHub 创建新仓库 (例如: ai-pm-learning)
   # 然后推送代码
   cd ~/.openclaw/workspace/ai-pm-learning
   git remote add origin https://github.com/你的用户名/ai-pm-learning.git
   git branch -M main
   git push -u origin main
   ```

2. **导入到 Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 点击 "New Project"
   - 选择你的 GitHub 仓库
   - Vercel 会自动检测 Vite 项目配置
   - 点击 "Deploy"

3. **完成**
   - 部署完成后会得到一个 `.vercel.app` 域名
   - 每次推送到 GitHub 都会自动重新部署

---

## 方法二: 使用 Vercel CLI

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **部署**
   ```bash
   cd ~/.openclaw/workspace/ai-pm-learning
   vercel
   ```

4. **生产部署**
   ```bash
   vercel --prod
   ```

---

## 本地预览

```bash
# 开发模式
npm run dev
# 访问 http://localhost:5173

# 构建并预览生产版本
npm run build
npm run preview
```

---

## 自定义域名 (可选)

1. 在 Vercel 项目设置中添加自定义域名
2. 在域名提供商处添加 DNS 记录:
   - 类型: CNAME
   - 名称: www (或 @)
   - 值: cname.vercel-dns.com

---

## 环境变量 (如需要)

在 Vercel 项目设置 → Environment Variables 中添加:
- `VITE_API_KEY`: API 密钥
- `VITE_API_URL`: API 地址

---

## 故障排查

**构建失败**:
- 检查 `package.json` 中的依赖版本
- 确保 Node.js 版本 >= 18

**路由 404**:
- Vercel 会自动处理 SPA 路由,无需额外配置

**样式丢失**:
- 检查 `vite.config.js` 中的 `base` 配置

---

**部署成功后,你会得到一个类似这样的 URL**:
`https://ai-pm-learning.vercel.app`
