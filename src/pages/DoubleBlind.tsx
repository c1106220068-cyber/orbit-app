import { useState } from 'react'
import { runSimulation } from '../services/doubleBlind'
import type { SimulationReport } from '../services/doubleBlind'

export default function DoubleBlind() {
  const [jdText, setJdText] = useState('')
  const [resumeText, setResumeText] = useState('')
  const [loading, setLoading] = useState(false)
  const [report, setReport] = useState<SimulationReport | null>(null)

  async function handleRun() {
    if (!jdText.trim() || !resumeText.trim()) return
    setLoading(true)
    setReport(null)
    try {
      const data = await runSimulation(jdText, resumeText)
      setReport(data)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <header className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-orbit-text">双盲胜率模拟</h1>
        <p className="text-orbit-dim mt-2">投递前用简历「攻击」JD，得到预审报告与通过率预估</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2 mb-8">
        <div>
          <label className="block text-sm font-medium text-orbit-dim mb-2">职位描述 (JD)</label>
          <textarea
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            placeholder="粘贴目标岗位的完整 JD…"
            className="w-full h-48 px-4 py-3 bg-orbit-surface border border-orbit-border rounded-xl text-orbit-text placeholder-orbit-muted resize-none focus:outline-none focus:ring-2 focus:ring-orbit-accent/50 focus:border-orbit-accent"
            disabled={loading}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-orbit-dim mb-2">你的简历 / 经历摘要</label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="粘贴简历核心内容或经历描述…"
            className="w-full h-48 px-4 py-3 bg-orbit-surface border border-orbit-border rounded-xl text-orbit-text placeholder-orbit-muted resize-none focus:outline-none focus:ring-2 focus:ring-orbit-accent/50 focus:border-orbit-accent"
            disabled={loading}
          />
        </div>
      </div>

      <button
        onClick={handleRun}
        disabled={loading || !jdText.trim() || !resumeText.trim()}
        className="w-full py-3 rounded-xl bg-orbit-accent text-orbit-bg font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity mb-10"
      >
        {loading ? '模拟预审中…' : '运行双盲模拟'}
      </button>

      {loading && (
        <div className="flex items-center gap-3 text-orbit-muted py-4">
          <div className="w-5 h-5 border-2 border-orbit-accent border-t-transparent rounded-full animate-spin" />
          <span>正在用你的简历「攻击」JD 要求…</span>
        </div>
      )}

      {report && !loading && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-orbit-surface border border-orbit-border rounded-xl p-4">
            <h3 className="text-sm font-medium text-orbit-accent mb-2">预审摘要</h3>
            <p className="text-orbit-text leading-relaxed">{report.summary}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="bg-orbit-surface border border-orbit-border rounded-xl p-4 text-center">
              <p className="text-orbit-muted text-sm mb-1">硬技能匹配度</p>
              <p className="text-2xl font-bold text-orbit-accent">{report.hardSkillMatch}%</p>
            </div>
            <div className="bg-orbit-surface border border-orbit-border rounded-xl p-4 text-center">
              <p className="text-orbit-muted text-sm mb-1">软性信号匹配</p>
              <p className="text-2xl font-bold text-orbit-accent">{report.softSignalMatch}%</p>
            </div>
            <div className="bg-orbit-surface border border-orbit-border rounded-xl p-4 text-center">
              <p className="text-orbit-muted text-sm mb-1">预估初筛通过率</p>
              <p className={`text-2xl font-bold ${report.estimatedPassRate >= 60 ? 'text-orbit-accent' : report.estimatedPassRate >= 40 ? 'text-orbit-warn' : 'text-orbit-danger'}`}>
                {report.estimatedPassRate}%
              </p>
            </div>
          </div>

          {report.conflicts.length > 0 && (
            <div className="bg-orbit-surface border border-orbit-warn/30 rounded-xl p-4">
              <h3 className="text-sm font-medium text-orbit-warn mb-3">冲突与风险</h3>
              <ul className="space-y-2">
                {report.conflicts.map((c, i) => (
                  <li key={i} className="text-orbit-dim text-sm flex gap-2">
                    <span className="text-orbit-warn">·</span> {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {report.suggestions.length > 0 && (
            <div className="bg-orbit-surface border border-orbit-border rounded-xl p-4">
              <h3 className="text-sm font-medium text-orbit-text mb-3">建议</h3>
              <ul className="space-y-2">
                {report.suggestions.map((s, i) => (
                  <li key={i} className="text-orbit-dim text-sm flex gap-2">
                    <span className="text-orbit-accent">→</span> {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {!report && !loading && (
        <div className="text-orbit-muted text-sm rounded-xl border border-orbit-border border-dashed p-8 text-center">
          填写 JD 与简历内容并点击「运行双盲模拟」后，将在此展示预审报告
        </div>
      )}
    </div>
  )
}
