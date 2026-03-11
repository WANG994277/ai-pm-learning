import React from 'react'
import './Page.css'

const Resources = () => {
  const resources = [
    {
      category: '📖 学习网站',
      items: [
        { name: 'Hugging Face Learn', url: 'https://huggingface.co/learn', desc: 'NLP/CV 官方教程' },
        { name: 'Fast.ai', url: 'https://www.fast.ai', desc: '深度学习实战课程' },
        { name: 'DeepLearning.AI', url: 'https://www.deeplearning.ai', desc: 'Andrew Ng 的 AI 课程' },
        { name: 'LangChain 文档', url: 'https://python.langchain.com', desc: 'LLM 应用开发' },
        { name: 'Prompt Engineering Guide', url: 'https://www.promptingguide.ai', desc: '提示词工程指南' }
      ]
    },
    {
      category: '📰 资讯订阅',
      items: [
        { name: 'AI 科技评论', url: 'https://www.leiphone.com/category/ai', desc: '雷锋网 AI 频道' },
        { name: '机器之心', url: 'https://www.jiqizhixin.com', desc: 'AI 前沿资讯' },
        { name: 'Papers with Code', url: 'https://paperswithcode.com', desc: '最新论文+代码' },
        { name: 'Hacker News', url: 'https://news.ycombinator.com', desc: '技术社区讨论' },
        { name: 'Product Hunt', url: 'https://www.producthunt.com', desc: '新产品发现' }
      ]
    },
    {
      category: '🎥 视频课程',
      items: [
        { name: 'Coursera - AI for Everyone', url: 'https://www.coursera.org/learn/ai-for-everyone', desc: 'Andrew Ng 的 AI 入门' },
        { name: 'B站 - 李宏毅机器学习', url: 'https://space.bilibili.com/1567748478', desc: '台大教授中文课程' },
        { name: 'YouTube - Andrej Karpathy', url: 'https://www.youtube.com/@AndrejKarpathy', desc: 'Tesla AI 总监讲解' },
        { name: '极客时间 - AI 产品经理', url: 'https://time.geekbang.org', desc: '实战课程' },
        { name: '得到 - AI 通识课', url: 'https://www.dedao.cn', desc: '商业视角理解 AI' }
      ]
    },
    {
      category: '📚 推荐书籍',
      items: [
        { name: '《深度学习》', url: 'https://www.deeplearningbook.org', desc: 'Ian Goodfellow 经典教材' },
        { name: '《动手学深度学习》', url: 'https://zh.d2l.ai', desc: '李沐团队中文教材' },
        { name: '《AI 产品经理》', url: '#', desc: '张竞宇著，实战指南' },
        { name: '《人工智能产品经理》', url: '#', desc: '张海军著，案例丰富' },
        { name: '《Prompt Engineering》', url: '#', desc: '提示词工程实战' }
      ]
    },
    {
      category: '🧑‍💻 开源项目',
      items: [
        { name: 'LangChain', url: 'https://github.com/langchain-ai/langchain', desc: 'LLM 应用框架' },
        { name: 'Dify', url: 'https://github.com/langgenius/dify', desc: 'AI 应用搭建平台' },
        { name: 'Ollama', url: 'https://github.com/ollama/ollama', desc: '本地运行大模型' },
        { name: 'ChatGPT-Next-Web', url: 'https://github.com/ChatGPTNextWeb/ChatGPT-Next-Web', desc: '开源 ChatGPT 界面' },
        { name: 'Awesome AI', url: 'https://github.com/topics/awesome-ai', desc: 'AI 资源大全' }
      ]
    },
    {
      category: '👥 社区论坛',
      items: [
        { name: 'GitHub Discussions', url: 'https://github.com', desc: '开源项目讨论' },
        { name: 'Reddit - r/MachineLearning', url: 'https://www.reddit.com/r/MachineLearning', desc: 'ML 社区' },
        { name: '知乎 - AI 话题', url: 'https://www.zhihu.com/topic/19551275', desc: '中文 AI 讨论' },
        { name: 'Discord - AI 服务器', url: 'https://discord.com', desc: '实时交流' },
        { name: 'Twitter - AI 圈', url: 'https://twitter.com', desc: '关注 AI 大佬' }
      ]
    }
  ]

  return (
    <div className="page">
      <div className="page-header">
        <h1>📚 资源导航</h1>
        <p>精选学习资源，持续更新</p>
      </div>

      <div className="resources-container">
        {resources.map((cat, index) => (
          <div key={index} className="resource-category">
            <h3>{cat.category}</h3>
            <div className="resource-list">
              {cat.items.map((item, i) => (
                <a 
                  key={i} 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="resource-item"
                >
                  <div className="resource-info">
                    <h4>{item.name}</h4>
                    <p>{item.desc}</p>
                  </div>
                  <span className="resource-arrow">→</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="tips">
        <h3>💡 学习资源使用建议</h3>
        <ul>
          <li>建立知识库：用 Notion/Obsidian 整理学习笔记</li>
          <li>定期复习：每周回顾一次学过的内容</li>
          <li>输出倒逼输入：写博客、做分享</li>
          <li>加入社群：找到志同道合的学习伙伴</li>
        </ul>
      </div>
    </div>
  )
}

export default Resources
