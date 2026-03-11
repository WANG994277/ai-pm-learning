import React from 'react'
import './Page.css'

const Skills = () => {
  const skillCategories = [
    {
      category: '技术能力',
      level: '必备',
      skills: [
        { name: 'AI 基础理论', desc: '机器学习、深度学习、NLP、CV 基本概念' },
        { name: 'Prompt Engineering', desc: '提示词设计、优化技巧' },
        { name: 'RAG 架构', desc: '检索增强生成原理与应用' },
        { name: 'Agent 设计', desc: '智能体架构、工具调用、多智能体协同' },
        { name: '模型评测', desc: '准确率、召回率、F1-Score、BLEU、ROUGE' }
      ]
    },
    {
      category: '产品能力',
      level: '核心',
      skills: [
        { name: '需求分析', desc: '用户调研、场景挖掘、需求优先级' },
        { name: '原型设计', desc: 'Figma/Sketch、交互设计、用户体验' },
        { name: '项目管理', desc: '敏捷开发、Scrum、里程碑管理' },
        { name: '数据分析', desc: 'SQL、Python、数据可视化' },
        { name: '文档撰写', desc: 'PRD、技术方案、产品规划' }
      ]
    },
    {
      category: '工具技能',
      level: '加分项',
      skills: [
        { name: 'Python 基础', desc: '能看懂代码、简单脚本编写' },
        { name: 'API 调用', desc: 'OpenAI API、Claude API、本地模型' },
        { name: 'Git/GitHub', desc: '版本管理、协作开发' },
        { name: 'Cursor/Copilot', desc: 'AI 辅助编程工具' },
        { name: 'Docker', desc: '容器化部署基础' }
      ]
    },
    {
      category: '行业认知',
      level: '进阶',
      skills: [
        { name: 'AI 安全', desc: '数据隐私、模型安全、对抗攻击' },
        { name: 'AI 伦理', desc: '偏见、公平性、可解释性' },
        { name: '成本优化', desc: 'Token 控制、模型选择、缓存策略' },
        { name: '法律合规', desc: 'GDPR、数据保护、知识产权' },
        { name: '商业模式', desc: 'SaaS、API、私有化部署' }
      ]
    }
  ]

  return (
    <div className="page">
      <div className="page-header">
        <h1>📚 AI PM 技能清单</h1>
        <p>全面的能力模型，助你成为 T 型人才</p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((cat, index) => (
          <div key={index} className="skill-category">
            <div className="category-header">
              <h3>{cat.category}</h3>
              <span className={`level ${cat.level}`}>{cat.level}</span>
            </div>
            <div className="skills-list">
              {cat.skills.map((skill, i) => (
                <div key={i} className="skill-item">
                  <h4>{skill.name}</h4>
                  <p>{skill.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="progress-tracker">
        <h3>📊 自我评估</h3>
        <p>建议为每个技能打分 (1-5 分)，定期回顾进步</p>
        <div className="assessment-tips">
          <div>1 分：完全不了解</div>
          <div>2 分：听说过概念</div>
          <div>3 分：能简单应用</div>
          <div>4 分：熟练掌握</div>
          <div>5 分：能指导他人</div>
        </div>
      </div>
    </div>
  )
}

export default Skills
