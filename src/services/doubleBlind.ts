/**
 * 双盲胜率模拟 - 简历 vs JD 预审报告
 * 实际接入时由 LLM 对比 JD 与简历，输出匹配度与建议
 */

export interface SimulationReport {
  hardSkillMatch: number
  softSignalMatch: number
  estimatedPassRate: number
  conflicts: string[]
  suggestions: string[]
  summary: string
}

export async function runSimulation(jdText: string, resumeText: string): Promise<SimulationReport> {
  await new Promise((r) => setTimeout(r, 1800))

  const jdLen = jdText.length
  const resumeLen = resumeText.length
  const hasKeyword = (text: string, words: string[]) => words.some((w) => text.includes(w))
  const jdWords = ['负责', '要求', '经验', '能力', '优先', '熟悉', '掌握']
  const resumeWords = ['负责', '参与', '完成', '实现', '协作', '管理', '设计']

  const jdScore = jdWords.filter((w) => jdText.includes(w)).length
  const resumeScore = resumeWords.filter((w) => resumeText.includes(w)).length
  const hardSkillMatch = Math.min(98, 40 + jdScore * 6 + Math.min(resumeLen / 100, 30))
  const softSignalMatch = Math.min(95, 50 + resumeScore * 5 + (jdLen > 200 ? 15 : 0))
  const estimatedPassRate = Math.round((hardSkillMatch * 0.5 + softSignalMatch * 0.5) * 0.85)

  const conflicts: string[] = []
  if (jdText.includes('抗压') && !resumeText.includes('项目') && !resumeText.includes('交付')) {
    conflicts.push('JD 强调抗压与交付，简历中项目/交付成果不够突出，建议补充 1～2 个有截止时间的项目')
  }
  if (resumeText.length < 200) {
    conflicts.push('简历内容偏少，系统难以充分匹配；建议先用 O-P-D 编译器扩充经历描述')
  }
  if (conflicts.length === 0) {
    conflicts.push('未发现明显冲突；若 JD 有明确「作品集/案例」要求，请确保已准备对应材料')
  }

  const suggestions: string[] = []
  if (estimatedPassRate < 50) suggestions.push('建议优先投递匹配度更高的岗位，或根据上述冲突项优化简历后再投')
  if (estimatedPassRate >= 70) suggestions.push('初筛通过概率较高，可重点准备行为面试与业务问题')
  suggestions.push('面试前用「JD 废话粉碎机」再过一遍该岗位核心交付，准备 1～2 个相关案例')

  const summary = `硬技能匹配度约 ${Math.round(hardSkillMatch)}%，软性信号约 ${Math.round(softSignalMatch)}%。综合预估初筛通过率约 ${estimatedPassRate}%。${conflicts[0]}`

  return {
    hardSkillMatch: Math.round(hardSkillMatch),
    softSignalMatch: Math.round(softSignalMatch),
    estimatedPassRate,
    conflicts,
    suggestions,
    summary,
  }
}
