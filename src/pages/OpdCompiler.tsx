import { useState } from 'react'
import { compileToOpd } from '../services/opdCompiler'
import type { OpdOutput } from '../services/opdCompiler'

const EXAMPLE = '在字幕组当过组长，负责排期和校对'

export default function OpdCompiler() {
  const [lines, setLines] = useState([''])
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<OpdOutput[] | null>(null)

  function addLine() {
    setLines((prev) => [...prev, ''])
  }

  function updateLine(i: number, v: string) {
    setLines((prev) => {
      const next = [...prev]
      next[i] = v
      return next
    })
  }

  function removeLine(i: number) {
    setLines((prev) => prev.filter((_, idx) => idx !== i))
  }

  async function handleCompile() {
    const list = lines.map((s) => s.trim()).filter(Boolean)
    if (!list.length) return
    setLoading(true)
    setResults(null)
    try {
      const data = await compileToOpd(list)
      setResults(data)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <header className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-orbit-text">O-P-D 简历编译器</h1>
        <p className="text-orbit-dim mt-2">把生活经历/跨界经验编译成企业能看懂的商业语言</p>
      </header>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-orbit-dim">你的经历（一条一行，可多条）</label>
          <button
            type="button"
            onClick={addLine}
            className="text-sm text-orbit-accent hover:underline"
          >
            + 添加一条
          </button>
        </div>
        <div className="space-y-2">
          {lines.map((line, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={line}
                onChange={(e) => updateLine(i, e.target.value)}
                placeholder={i === 0 ? `例如：${EXAMPLE}` : '另一条经历…'}
                className="flex-1 px-4 py-3 bg-orbit-surface border border-orbit-border rounded-lg text-orbit-text placeholder-orbit-muted focus:outline-none focus:ring-2 focus:ring-orbit-accent/50 focus:border-orbit-accent"
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => removeLine(i)}
                className="px-3 text-orbit-muted hover:text-orbit-danger transition-colors"
                title="删除"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={handleCompile}
          disabled={loading || !lines.some((s) => s.trim())}
          className="mt-4 w-full py-3 rounded-xl bg-orbit-accent text-orbit-bg font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
        >
          {loading ? '编译中…' : '编译为 O-P-D 表述'}
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-3 text-orbit-muted py-4">
          <div className="w-5 h-5 border-2 border-orbit-accent border-t-transparent rounded-full animate-spin" />
          <span>正在将经历翻译为企业语言…</span>
        </div>
      )}

      {results && results.length > 0 && !loading && (
        <div className="space-y-4 animate-fade-in">
          <h3 className="text-sm font-medium text-orbit-accent">编译结果 · 可直接用于简历</h3>
          {results.map((r, i) => (
            <div key={i} className="bg-orbit-surface border border-orbit-border rounded-xl p-4">
              <p className="text-orbit-dim text-sm mb-2">原文：{r.original}</p>
              <p className="text-orbit-text font-medium">{r.compiled}</p>
              {r.keywords.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {r.keywords.map((k, j) => (
                    <span key={j} className="px-2 py-0.5 bg-orbit-accent/20 text-orbit-accent rounded text-xs">
                      {k}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
