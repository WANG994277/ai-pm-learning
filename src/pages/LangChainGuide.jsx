import React from 'react'
import './Page.css'

const LangChainGuide = () => {
  return (
    <div className="page">
      <div className="page-header">
        <h1>🔗 LangChain & LangGraph 完全指南</h1>
        <p>构建 AI Agent 的核心框架</p>
      </div>

      {/* 框架对比 */}
      <div className="framework-comparison">
        <h2>🎯 三大框架对比</h2>
        <div className="comparison-grid">
          <div className="framework-card langchain">
            <h3>LangChain</h3>
            <p className="tagline">快速构建 Agent</p>
            <ul>
              <li>✅ 10 行代码创建 Agent</li>
              <li>✅ 预置 Agent 架构</li>
              <li>✅ 标准化模型接口</li>
              <li>✅ 丰富的集成生态</li>
            </ul>
            <div className="use-case">
              <strong>适用场景:</strong> 快速原型、简单 Agent、标准化需求
            </div>
          </div>

          <div className="framework-card langgraph">
            <h3>LangGraph</h3>
            <p className="tagline">低级编排框架</p>
            <ul>
              <li>✅ 图状态机编排</li>
              <li>✅ 持久化执行</li>
              <li>✅ Human-in-the-loop</li>
              <li>✅ 高度可定制</li>
            </ul>
            <div className="use-case">
              <strong>适用场景:</strong> 复杂工作流、确定性+智能体混合、重度定制
            </div>
          </div>

          <div className="framework-card deepagents">
            <h3>Deep Agents</h3>
            <p className="tagline">开箱即用方案</p>
            <ul>
              <li>✅ 自动上下文压缩</li>
              <li>✅ 虚拟文件系统</li>
              <li>✅ 子 Agent 生成</li>
              <li>✅ 电池全包</li>
            </ul>
            <div className="use-case">
              <strong>适用场景:</strong> 长对话、复杂任务、生产级应用
            </div>
          </div>
        </div>
      </div>

      {/* LangChain 核心概念 */}
      <div className="concept-section">
        <h2>📚 LangChain 核心概念</h2>
        
        <div className="concept-grid">
          <div className="concept-card">
            <h3>1. Models (模型)</h3>
            <p>统一的模型接口,支持 OpenAI、Anthropic、Google 等</p>
            <pre><code>{`from langchain.agents import create_agent

agent = create_agent(
    model="claude-sonnet-4-6",
    tools=[get_weather],
    system_prompt="You are a helpful assistant"
)`}</code></pre>
          </div>

          <div className="concept-card">
            <h3>2. Tools (工具)</h3>
            <p>Agent 可调用的函数,扩展 LLM 能力</p>
            <pre><code>{`def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's sunny in {city}!"

# 自动转换为 Tool
agent = create_agent(tools=[get_weather])`}</code></pre>
          </div>

          <div className="concept-card">
            <h3>3. Messages (消息)</h3>
            <p>标准化的消息格式 (System/Human/AI)</p>
            <pre><code>{`agent.invoke({
    "messages": [
        {"role": "user", "content": "天气如何?"}
    ]
})`}</code></pre>
          </div>

          <div className="concept-card">
            <h3>4. Memory (记忆)</h3>
            <p>短期记忆 (对话历史) + 长期记忆 (向量存储)</p>
            <pre><code>{`# 短期记忆自动管理
# 长期记忆需配置向量数据库
from langchain.vectorstores import Chroma`}</code></pre>
          </div>

          <div className="concept-card">
            <h3>5. Agents (智能体)</h3>
            <p>自主决策、工具调用、多轮推理</p>
            <pre><code>{`# Agent 自动决定:
# 1. 是否需要调用工具
# 2. 调用哪个工具
# 3. 如何组合结果`}</code></pre>
          </div>

          <div className="concept-card">
            <h3>6. Chains (链)</h3>
            <p>组合多个步骤的工作流</p>
            <pre><code>{`# 简单链: Prompt → LLM → Parser
# 复杂链: RAG、多步推理`}</code></pre>
          </div>
        </div>
      </div>

      {/* LangGraph 核心概念 */}
      <div className="concept-section langgraph-section">
        <h2>🕸️ LangGraph 核心概念</h2>
        
        <div className="langgraph-features">
          <div className="feature-card">
            <h3>图状态机 (Graph State Machine)</h3>
            <p>用节点 (Node) 和边 (Edge) 定义工作流</p>
            <ul>
              <li><strong>Node</strong>: 执行单元 (函数)</li>
              <li><strong>Edge</strong>: 流转逻辑 (条件/无条件)</li>
              <li><strong>State</strong>: 全局状态对象</li>
            </ul>
          </div>

          <div className="feature-card">
            <h3>持久化 (Persistence)</h3>
            <p>执行状态自动保存,支持中断恢复</p>
            <ul>
              <li>Checkpoint 机制</li>
              <li>支持 SQLite/Postgres</li>
              <li>时间旅行调试</li>
            </ul>
          </div>

          <div className="feature-card">
            <h3>Human-in-the-loop</h3>
            <p>在关键节点暂停,等待人工审核</p>
            <ul>
              <li>Interrupt 节点</li>
              <li>人工确认后继续</li>
              <li>适合高风险操作</li>
            </ul>
          </div>

          <div className="feature-card">
            <h3>流式输出 (Streaming)</h3>
            <p>实时返回中间结果</p>
            <ul>
              <li>Token 级流式</li>
              <li>节点级流式</li>
              <li>状态更新流式</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 快速上手 */}
      <div className="quickstart-section">
        <h2>🚀 快速上手</h2>
        
        <div className="quickstart-tabs">
          <div className="tab-content">
            <h3>LangChain 快速开始</h3>
            <pre><code>{`# 1. 安装
pip install langchain "langchain[anthropic]"

# 2. 创建 Agent
from langchain.agents import create_agent

def search_web(query: str) -> str:
    """搜索网络"""
    return f"搜索结果: {query}"

agent = create_agent(
    model="claude-sonnet-4-6",
    tools=[search_web],
    system_prompt="你是一个有用的助手"
)

# 3. 运行
result = agent.invoke({
    "messages": [{"role": "user", "content": "今天天气如何?"}]
})
print(result)`}</code></pre>
          </div>

          <div className="tab-content">
            <h3>LangGraph 快速开始</h3>
            <pre><code>{`# 1. 安装
pip install langgraph

# 2. 定义状态和节点
from langgraph.graph import StateGraph

class State(TypedDict):
    messages: list

def call_model(state: State):
    # 调用 LLM
    return {"messages": state["messages"] + [response]}

# 3. 构建图
graph = StateGraph(State)
graph.add_node("agent", call_model)
graph.set_entry_point("agent")
graph.set_finish_point("agent")

# 4. 编译并运行
app = graph.compile()
result = app.invoke({"messages": [{"role": "user", "content": "你好"}]})`}</code></pre>
          </div>
        </div>
      </div>

      {/* 实战案例 */}
      <div className="use-cases-section">
        <h2>💼 实战案例</h2>
        
        <div className="cases-grid">
          <div className="case-item">
            <h3>案例 1: RAG 问答系统</h3>
            <p><strong>技术栈:</strong> LangChain + Chroma + OpenAI</p>
            <ul>
              <li>文档加载与切分</li>
              <li>向量化存储</li>
              <li>语义检索</li>
              <li>上下文增强生成</li>
            </ul>
          </div>

          <div className="case-item">
            <h3>案例 2: 多步推理 Agent</h3>
            <p><strong>技术栈:</strong> LangGraph + Tools</p>
            <ul>
              <li>任务分解</li>
              <li>工具调用</li>
              <li>结果聚合</li>
              <li>错误重试</li>
            </ul>
          </div>

          <div className="case-item">
            <h3>案例 3: 人工审核工作流</h3>
            <p><strong>技术栈:</strong> LangGraph + Persistence</p>
            <ul>
              <li>自动生成草稿</li>
              <li>暂停等待审核</li>
              <li>人工修改</li>
              <li>继续执行</li>
            </ul>
          </div>

          <div className="case-item">
            <h3>案例 4: 多 Agent 协作</h3>
            <p><strong>技术栈:</strong> LangGraph + Supervisor</p>
            <ul>
              <li>Supervisor 分配任务</li>
              <li>Worker Agent 执行</li>
              <li>结果汇总</li>
              <li>冲突解决</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 最佳实践 */}
      <div className="best-practices">
        <h2>✨ 最佳实践</h2>
        
        <div className="practices-grid">
          <div className="practice-card">
            <h3>1. 选择合适的框架</h3>
            <ul>
              <li>简单任务 → LangChain</li>
              <li>复杂工作流 → LangGraph</li>
              <li>生产级应用 → Deep Agents</li>
            </ul>
          </div>

          <div className="practice-card">
            <h3>2. Prompt Engineering</h3>
            <ul>
              <li>清晰的 System Prompt</li>
              <li>Few-shot Examples</li>
              <li>结构化输出</li>
              <li>错误处理提示</li>
            </ul>
          </div>

          <div className="practice-card">
            <h3>3. 成本优化</h3>
            <ul>
              <li>缓存重复请求</li>
              <li>选择合适模型</li>
              <li>控制上下文长度</li>
              <li>批量处理</li>
            </ul>
          </div>

          <div className="practice-card">
            <h3>4. 可观测性</h3>
            <ul>
              <li>使用 LangSmith 追踪</li>
              <li>记录关键指标</li>
              <li>错误监控</li>
              <li>性能分析</li>
            </ul>
          </div>

          <div className="practice-card">
            <h3>5. 测试策略</h3>
            <ul>
              <li>单元测试 (工具函数)</li>
              <li>集成测试 (端到端)</li>
              <li>评估数据集</li>
              <li>A/B 测试</li>
            </ul>
          </div>

          <div className="practice-card">
            <h3>6. 安全考虑</h3>
            <ul>
              <li>输入验证</li>
              <li>输出过滤</li>
              <li>权限控制</li>
              <li>敏感信息脱敏</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 学习资源 */}
      <div className="resources-section">
        <h2>📖 学习资源</h2>
        
        <div className="resource-links">
          <div className="resource-category">
            <h3>官方文档</h3>
            <ul>
              <li><a href="https://python.langchain.com" target="_blank" rel="noopener noreferrer">LangChain 文档</a></li>
              <li><a href="https://python.langchain.com/oss/python/langgraph/overview" target="_blank" rel="noopener noreferrer">LangGraph 文档</a></li>
              <li><a href="https://smith.langchain.com" target="_blank" rel="noopener noreferrer">LangSmith 平台</a></li>
            </ul>
          </div>

          <div className="resource-category">
            <h3>视频教程</h3>
            <ul>
              <li><a href="https://academy.langchain.com" target="_blank" rel="noopener noreferrer">LangChain Academy</a></li>
              <li><a href="https://www.youtube.com/@LangChain" target="_blank" rel="noopener noreferrer">YouTube 频道</a></li>
            </ul>
          </div>

          <div className="resource-category">
            <h3>开源项目</h3>
            <ul>
              <li><a href="https://github.com/langchain-ai/langchain" target="_blank" rel="noopener noreferrer">LangChain GitHub</a></li>
              <li><a href="https://github.com/langchain-ai/langgraph" target="_blank" rel="noopener noreferrer">LangGraph GitHub</a></li>
            </ul>
          </div>

          <div className="resource-category">
            <h3>社区</h3>
            <ul>
              <li><a href="https://forum.langchain.com" target="_blank" rel="noopener noreferrer">官方论坛</a></li>
              <li><a href="https://discord.gg/langchain" target="_blank" rel="noopener noreferrer">Discord 社区</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* 常见问题 */}
      <div className="faq-section">
        <h2>❓ 常见问题</h2>
        
        <div className="faq-list">
          <div className="faq-item">
            <h4>Q: LangChain 和 LangGraph 有什么区别?</h4>
            <p>A: LangChain 是高级框架,提供预置 Agent 架构,适合快速开发。LangGraph 是低级编排框架,提供图状态机,适合复杂工作流和重度定制。LangChain 的 Agent 底层基于 LangGraph 实现。</p>
          </div>

          <div className="faq-item">
            <h4>Q: 如何选择模型?</h4>
            <p>A: 根据任务复杂度选择: 简单任务用 GPT-3.5/Claude Haiku (便宜快速),复杂推理用 GPT-4/Claude Opus (能力强),中文任务考虑国产模型 (GLM/DeepSeek)。</p>
          </div>

          <div className="faq-item">
            <h4>Q: 如何降低成本?</h4>
            <p>A: 1) 缓存重复请求 2) 精简 Prompt 3) 选择性价比高的模型 4) 批量处理 5) 控制上下文长度 6) 使用本地模型 (Ollama)。</p>
          </div>

          <div className="faq-item">
            <h4>Q: 如何调试 Agent?</h4>
            <p>A: 使用 LangSmith 追踪执行过程,查看每一步的输入输出、工具调用、耗时等。设置 LANGSMITH_TRACING=true 即可启用。</p>
          </div>

          <div className="faq-item">
            <h4>Q: 如何处理长文本?</h4>
            <p>A: 1) 使用支持长上下文的模型 (Claude 200K) 2) 文档切分 + RAG 3) Map-Reduce 策略 4) 摘要压缩。</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LangChainGuide
