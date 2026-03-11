# AI 产品经理学习平台

一个交互式的 AI 产品经理学习网站,帮助你系统化学习 AI PM 所需的技能和知识。

## 功能特性

- 📚 **学习路径**: 从零基础到资深 AI PM 的完整成长路线
- 🎯 **技能清单**: 全面的能力模型,涵盖技术、产品、工具、行业认知
- 🛠️ **工具推荐**: 精选 AI 开发、产品设计、数据分析等工具
- 💼 **案例分析**: 真实 AI 产品案例拆解,学习产品设计思路
- 📖 **资源导航**: 学习网站、视频课程、书籍、开源项目等资源聚合

## 技术栈

- React 18
- React Router 6
- Vite
- Lucide React (图标)

## 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 部署到 Vercel

1. 将项目推送到 GitHub
2. 在 Vercel 导入项目
3. 自动部署完成

或使用 Vercel CLI:

```bash
npm install -g vercel
vercel
```

## 目录结构

```
ai-pm-learning/
├── src/
│   ├── pages/          # 页面组件
│   │   ├── LearningPath.jsx
│   │   ├── Skills.jsx
│   │   ├── Tools.jsx
│   │   ├── Cases.jsx
│   │   ├── Resources.jsx
│   │   └── Page.css
│   ├── App.jsx         # 主应用组件
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

## License

MIT

---

**Made with ❤️ for AI Product Managers**
