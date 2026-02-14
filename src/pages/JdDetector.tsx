import { useState } from 'react'
import { analyzeJd } from '../services/jdDetector'
import type { JdAuditResult } from '../services/jdDetector'

const PLACEHOLDER = `粘贴或输入完整 JD 文本，例如：

【岗位】产品经理
【职责】
- 负责用户增长与留存策略，良好的沟通能力和团队协作精神；
- 抗压能力强，能吃苦耐劳，有责任心；
- 弹性工作，扁平化管理，有竞争力的薪酬和广阔的发展空间。
【要求】本科以上，3年经验，学习能力强……`

export default function JdDetector() {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<JdAuditResult | null>(null)

  async function handleAnalyze() {
    if (!input.trim()) return
    setLoading(true)
    setResult(null)
    try {
      const data = await analyzeJd(input)
      setResult(data)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <header className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-orbit-text">JD 废话粉碎机</h1>
        <p className="text-orbit-dim mt-2">去伪存真：剔除套话、高亮潜台词、提炼核心交付</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-orbit-dim mb-2">职位描述 (JD)</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={PLACEHOLDER}
            className="w-full h-72 px-4 py-3 bg-orbit-surface border border-orbit-border rounded-xl text-orbit-text placeholder-orbit-muted resize-none focus:outline-none focus:ring-2 focus:ring-orbit-accent/50 focus:border-orbit-accent"
            disabled={loading}
          />
          <button
            onClick={handleAnalyze}
            disabled={loading || !input.trim()}
            className="mt-4 w-full py-3 rounded-xl bg-orbit-accent text-orbit-bg font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
          >
            {loading ? '分析中…' : '开始粉碎'}
          </button>
        </div>

        <div className="space-y-6">
          {loading && (
            <div className="flex items-center gap-3 text-orbit-muted">
              <div className="w-5 h-5 border-2 border-orbit-accent border-t-transparent rounded-full animate-spin" />
              <span>正在识别套话与潜台词…</span>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-orbit-surface border border-orbit-border rounded-xl p-4">
                <h3 className="text-sm font-medium text-orbit-accent mb-2">📌 审计摘要</h3>
                <p className="text-orbit-text text-sm leading-relaxed">{result.summary}</p>
              </div>

              {result.coreDeliverables.length > 0 && (
                <div className="bg-orbit-surface border border-orbit-border rounded-xl p-4">
                  <h3 className="text-sm font-medium text-orbit-text mb-3">核心交付物</h3>
                  <ul className="space-y-2">
                    {result.coreDeliverables.map((item, i) => (
                      <li key={i} className="text-orbit-dim text-sm flex gap-2">
                        <span className="text-orbit-accent">·</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.redFlags.length > 0 && (
                <div className="bg-orbit-surface border border-orbit-warn/30 rounded-xl p-4">
                  <h3 className="text-sm font-medium text-orbit-warn mb-3">⚠️ 潜台词警示</h3>
                  <ul className="space-y-2">
                    {result.redFlags.map((f, i) => (
                      <li key={i} className="text-orbit-dim text-sm">
                        <span className="text-orbit-warn">{f.text}</span> → {f.meaning}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.removedFluff.length > 0 && (
                <div className="bg-orbit-surface border border-orbit-border rounded-xl p-4">
                  <h3 className="text-sm font-medium text-orbit-dim mb-3">已剔除的套话</h3>
                  <div className="flex flex-wrap gap-2">
                    {result.removedFluff.map((f, i) => (
                      <span key={i} className="px-2 py-1 bg-orbit-bg rounded text-orbit-muted text-xs">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {!result && !loading && (
            <div className="text-orbit-muted text-sm rounded-xl border border-orbit-border border-dashed p-8 text-center">
              输入 JD 并点击「开始粉碎」后，将在此展示审计结果
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
