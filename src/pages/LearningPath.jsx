import React from 'react'
import './Page.css'

const LearningPath = () => {
  const phases = [
    {
      title: '第一阶段：基础认知 (1-2个月)',
      skills: [
        'AI 基础概念 (机器学习、深度学习、NLP、CV)',
        '常见 AI 模型类型 (GPT、BERT、Stable Diffusion)',
        '产品经理基础 (需求分析、原型设计、项目管理)',
        'AI 产品形态 (对话式、生成式、推荐系统)'
      ]
    },
    {
      title: '第二阶段：技术理解 (2-3个月)',
      skills: [
        '模型训练流程 (数据准备、训练、评估、部署)',
        'Prompt Engineering (提示词工程)',
        'RAG 架构 (检索增强生成)',
        'Agent 架构 (智能体设计)',
        '模型评测指标 (准确率、召回率、F1-Score)'
      ]
    },
    {
      title: '第三阶段：产品实战 (3-6个月)',
      skills: [
        'AI 产品需求分析 (用户场景、痛点挖掘)',
        'AI 产品设计 (交互设计、异常处理)',
        '数据标注与管理',
        '模型效果评估与优化',
        'AI 产品上线与迭代'
      ]
    },
    {
      title: '第四阶段：进阶提升 (持续)',
      skills: [
        '多模态 AI 产品 (文本+图像+语音)',
        'AI 安全与伦理',
        '成本优化 (Token 控制、模型选择)',
        '行业解决方案 (法律、医疗、金融)',
        'AI 产品商业化'
      ]
    }
  ]

  return (
    <div className="page">
      <div className="page-header">
        <h1>🎯 AI 产品经理学习路径</h1>
        <p>从零基础到资深 AI PM 的完整成长路线</p>
      </div>

      <div className="timeline">
        {phases.map((phase, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-marker">{index + 1}</div>
            <div className="timeline-content">
              <h3>{phase.title}</h3>
              <ul>
                {phase.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="tips">
        <h3>💡 学习建议</h3>
        <ul>
          <li>理论与实践结合：每学一个概念就动手试试</li>
          <li>关注行业动态：订阅 AI 相关资讯和论文</li>
          <li>参与开源项目：GitHub 上找 AI 项目贡献代码</li>
          <li>建立作品集：记录你的 AI 产品设计案例</li>
        </ul>
      </div>
    </div>
  )
}

export default LearningPath
