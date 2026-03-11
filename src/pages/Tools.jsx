import React from 'react'
import './Page.css'

const Tools = () => {
  const toolCategories = [
    {
      category: 'AI 模型平台',
      tools: [
        { name: 'OpenAI (GPT-4)', url: 'https://platform.openai.com', desc: '最强大的通用大模型' },
        { name: 'Anthropic (Claude)', url: 'https://www.anthropic.com', desc: '长上下文、安全性强' },
        { name: '智谱 AI (GLM)', url: 'https://open.bigmodel.cn', desc: '国产大模型，性价比高' },
        { name: 'DeepSeek', url: 'https://www.deepseek.com', desc: '开源友好，推理能力强' },
        { name: 'Ollama', url: 'https://ollama.com', desc: '本地运行开源模型' }
      ]
    },
    {
      category: 'AI 开发框架',
      tools: [
        { name: 'LangChain', url: 'https://www.langchain.com', desc: 'LLM 应用开发框架' },
        { name: 'LlamaIndex', url: 'https://www.llamaindex.ai', desc: 'RAG 应用构建' },
        { name: 'Dify', url: 'https://dify.ai', desc: '可视化 AI 应用搭建' },
        { name: 'Flowise', url: 'https://flowiseai.com', desc: '低代码 LLM 应用' },
        { name: 'OpenClaw', url: 'https://openclaw.ai', desc: 'AI Agent 开发平台' }
      ]
    },
    {
      category: '产品设计工具',
      tools: [
        { name: 'Figma', url: 'https://www.figma.com', desc: '原型设计、UI 设计' },
        { name: 'Miro', url: 'https://miro.com', desc: '白板协作、流程图' },
        { name: 'Notion', url: 'https://www.notion.so', desc: '文档管理、知识库' },
        { name: 'Feishu', url: 'https://www.feishu.cn', desc: '飞书文档、项目管理' },
        { name: 'ProcessOn', url: 'https://www.processon.com', desc: '流程图、思维导图' }
      ]
    },
    {
      category: '开发辅助工具',
      tools: [
        { name: 'Cursor', url: 'https://cursor.sh', desc: 'AI 辅助编程 IDE' },
        { name: 'GitHub Copilot', url: 'https://github.com/features/copilot', desc: 'AI 代码补全' },
        { name: 'Postman', url: 'https://www.postman.com', desc: 'API 测试工具' },
        { name: 'VS Code', url: 'https://code.visualstudio.com', desc: '轻量级代码编辑器' },
        { name: 'Docker Desktop', url: 'https://www.docker.com', desc: '容器化部署' }
      ]
    },
    {
      category: '数据分析工具',
      tools: [
        { name: 'Jupyter Notebook', url: 'https://jupyter.org', desc: 'Python 数据分析' },
        { name: 'Google Colab', url: 'https://colab.research.google.com', desc: '免费 GPU 环境' },
        { name: 'Tableau', url: 'https://www.tableau.com', desc: '数据可视化' },
        { name: 'Metabase', url: 'https://www.metabase.com', desc: '开源 BI 工具' },
        { name: 'SQL Workbench', url: 'https://www.sql-workbench.eu', desc: 'SQL 查询工具' }
      ]
    },
    {
      category: '学习资源平台',
      tools: [
        { name: 'Hugging Face', url: 'https://huggingface.co', desc: '模型库、数据集' },
        { name: 'Papers with Code', url: 'https://paperswithcode.com', desc: 'AI 论文+代码' },
        { name: 'GitHub', url: 'https://github.com', desc: '开源项目、代码学习' },
        { name: 'Kaggle', url: 'https://www.kaggle.com', desc: '数据竞赛、学习' },
        { name: 'Coursera', url: 'https://www.coursera.org', desc: 'AI 课程学习' }
      ]
    }
  ]

  return (
    <div className="page">
      <div className="page-header">
        <h1>🛠️ AI PM 工具推荐</h1>
        <p>精选工具箱，提升工作效率</p>
      </div>

      <div className="tools-container">
        {toolCategories.map((cat, index) => (
          <div key={index} className="tool-category">
            <h3>{cat.category}</h3>
            <div className="tools-grid">
              {cat.tools.map((tool, i) => (
                <a 
                  key={i} 
                  href={tool.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="tool-card"
                >
                  <h4>{tool.name}</h4>
                  <p>{tool.desc}</p>
                  <span className="tool-link">访问 →</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="tips">
        <h3>💡 工具使用建议</h3>
        <ul>
          <li>不要贪多：先精通 2-3 个核心工具</li>
          <li>关注更新：AI 工具迭代快，定期体验新功能</li>
          <li>组合使用：不同工具配合使用效率更高</li>
          <li>记录心得：建立自己的工具使用手册</li>
        </ul>
      </div>
    </div>
  )
}

export default Tools
