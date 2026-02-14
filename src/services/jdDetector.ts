/**
 * JD 废话粉碎机 - 模拟 AI 分析结果
 * 实际接入时替换为调用 LLM API，传入 JD 文本，返回结构化结果
 */

export interface JdAuditResult {
  coreDeliverables: string[]
  redFlags: { text: string; meaning: string }[]
  removedFluff: string[]
  summary: string
}

const FLUFF_PATTERNS = [
  '良好的沟通能力',
  '团队协作精神',
  '抗压能力',
  '吃苦耐劳',
  '责任心强',
  '学习能力强',
  '有上进心',
  '具备良好的职业素养',
  '弹性工作',
  '扁平化管理',
  '有竞争力的薪酬',
  '广阔的发展空间',
]

function extractFromText(jd: string): JdAuditResult {
  const lines = jd.split(/\n/).map((s) => s.trim()).filter(Boolean)
  const removedFluff: string[] = []
  const redFlags: { text: string; meaning: string }[] = []
  const coreDeliverables: string[] = []

  for (const line of lines) {
    for (const fluff of FLUFF_PATTERNS) {
      if (line.includes(fluff)) {
        removedFluff.push(fluff)
        if (fluff === '弹性工作') redFlags.push({ text: '弹性工作', meaning: '⚠️ 可能无明确加班费，需面试时确认' })
        if (fluff === '扁平化管理') redFlags.push({ text: '扁平化管理', meaning: '⚠️ 可能权责不清、一人多岗' })
        if (fluff === '有竞争力的薪酬') redFlags.push({ text: '有竞争力的薪酬', meaning: '⚠️ 未写具体范围，建议主动问薪' })
        break
      }
    }
    if (line.length > 15 && !FLUFF_PATTERNS.some((f) => line.includes(f)) && /[0-9%]|交付|完成|负责|目标|指标/.test(line)) {
      coreDeliverables.push(line.slice(0, 80) + (line.length > 80 ? '…' : ''))
    }
  }

  if (coreDeliverables.length === 0) {
    coreDeliverables.push('前 3 个月核心目标：根据业务需求完成关键指标（建议面试时追问具体 KPI）')
  }

  const summary =
    removedFluff.length > 0
      ? `已剔除 ${removedFluff.length} 处常见套话；${redFlags.length > 0 ? `发现 ${redFlags.length} 条潜台词需警惕。` : ''} 核心交付已提炼，建议面试前重点准备。`
      : '该 JD 相对克制，套话较少；已提炼核心交付，可结合潜台词判断是否投递。'

  return {
    coreDeliverables: coreDeliverables.slice(0, 5),
    redFlags: redFlags.slice(0, 6),
    removedFluff: [...new Set(removedFluff)].slice(0, 10),
    summary,
  }
}

export async function analyzeJd(input: string): Promise<JdAuditResult> {
  await new Promise((r) => setTimeout(r, 1200))
  return extractFromText(input)
}
