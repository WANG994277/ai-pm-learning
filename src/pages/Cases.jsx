import React from 'react'
import './Page.css'

const Cases = () => {
  const cases = [
    {
      title: '智能客服系统',
      company: '某电商平台',
      challenge: '客服人力成本高，响应速度慢，重复问题多',
      solution: [
        '构建 RAG 知识库 (FAQ + 历史工单)',
        '多轮对话管理 (订单查询、退换货)',
        '人工兜底机制 (复杂问题转人工)',
        '持续优化 (用户反馈 + 模型微调)'
      ],
      result: '客服成本降低 60%，首次解决率提升至 85%',
      skills: ['RAG', '对话管理', '数据标注', '效果评估']
    },
    {
      title: '法律文书生成助手',
      company: '某法律科技公司',
      challenge: '律师撰写合同、起诉状耗时长，格式不统一',
      solution: [
        '模板库 + 变量填充 (结构化生成)',
        'Few-shot Learning (案例参考)',
        '合规检查 (法条引用、风险提示)',
        '版本管理 (修改历史、对比)'
      ],
      result: '文书生成效率提升 10 倍，错误率降低 90%',
      skills: ['Prompt Engineering', '结构化输出', '合规管理']
    },
    {
      title: 'AI 代码审查工具',
      company: '某开发者工具公司',
      challenge: '代码审查依赖人工，效率低，标准不统一',
      solution: [
        '代码理解模型 (CodeBERT/CodeLlama)',
        '规则引擎 (安全漏洞、性能问题)',
        '自动修复建议 (Diff 生成)',
        '团队规范学习 (历史 PR 训练)'
      ],
      result: '审查覆盖率 100%，发现漏洞数提升 3 倍',
      skills: ['代码理解', 'Agent 设计', '规则引擎']
    },
    {
      title: '智能招聘助手',
      company: '某 HR SaaS 平台',
      challenge: '简历筛选耗时，候选人匹配度低',
      solution: [
        '简历解析 (NER 提取技能、经验)',
        '语义匹配 (JD vs 简历)',
        '候选人排序 (多维度评分)',
        '面试问题生成 (个性化提问)'
      ],
      result: '筛选效率提升 5 倍，匹配准确率 90%+',
      skills: ['NLP', '信息抽取', '推荐系统']
    },
    {
      title: '医疗影像辅助诊断',
      company: '某医疗 AI 公司',
      challenge: '医生阅片压力大，漏诊误诊风险高',
      solution: [
        'CV 模型训练 (病灶检测、分割)',
        '多模态融合 (影像 + 病历)',
        '可解释性 (热力图、诊断依据)',
        '医生审核流程 (AI 辅助，人工决策)'
      ],
      result: '病灶检出率提升 15%，诊断时间缩短 40%',
      skills: ['计算机视觉', '多模态', 'AI 伦理']
    },
    {
      title: '智能内容审核',
      company: '某社交平台',
      challenge: '违规内容多，人工审核成本高',
      solution: [
        '多模态检测 (文本 + 图像 + 视频)',
        '实时审核 (毫秒级响应)',
        '分级处理 (自动删除 vs 人工复审)',
        '对抗样本防御 (持续对抗训练)'
      ],
      result: '审核效率提升 100 倍，准确率 98%+',
      skills: ['多模态', '实时系统', '对抗攻击']
    }
  ]

  return (
    <div className="page">
      <div className="page-header">
        <h1>💼 AI 产品案例分析</h1>
        <p>真实案例拆解，学习产品设计思路</p>
      </div>

      <div className="cases-container">
        {cases.map((c, index) => (
          <div key={index} className="case-card">
            <div className="case-header">
              <h3>{c.title}</h3>
              <span className="company">{c.company}</span>
            </div>
            
            <div className="case-section">
              <h4>🎯 挑战</h4>
              <p>{c.challenge}</p>
            </div>

            <div className="case-section">
              <h4>💡 解决方案</h4>
              <ul>
                {c.solution.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="case-section">
              <h4>📊 成果</h4>
              <p className="result">{c.result}</p>
            </div>

            <div className="case-skills">
              <h4>🔑 关键技能</h4>
              <div className="skills-tags">
                {c.skills.map((skill, i) => (
                  <span key={i} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="tips">
        <h3>💡 案例学习方法</h3>
        <ul>
          <li>拆解产品逻辑：从用户需求到技术实现</li>
          <li>关注权衡决策：为什么选这个方案而不是那个</li>
          <li>思考可迁移性：能否应用到其他场景</li>
          <li>动手复现：尝试用开源工具实现类似功能</li>
        </ul>
      </div>
    </div>
  )
}

export default Cases
