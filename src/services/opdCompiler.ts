/**
 * O-P-D 简历编译器 - 将非标经历编译为企业语言
 * 实际接入时由 LLM 根据用户输入生成 O-P-D 结构化描述
 */

export interface OpdOutput {
  original: string
  compiled: string
  keywords: string[]
}

const MOCK_TRANSLATIONS: [string, string][] = [
  ['字幕组组长', '具备跨文化语境下的远程协作与团队管理能力 (Remote Team Management)'],
  ['社团/学生会策划', '具备活动策划与多方协调能力，可对应项目管理 (Project Coordination)'],
  ['个人博客/公众号', '具备内容策划与用户增长实践 (Content & Growth)'],
  ['兼职/实习杂活', '具备多任务统筹与交付落地经验 (Execution & Prioritization)'],
  ['帮老师做项目', '具备需求理解与交付跟进能力 (Stakeholder Management)'],
  ['自学转行', '具备快速学习与迁移能力 (Learning Agility)'],
]

function compileOne(original: string): OpdOutput {
  const lower = original.trim().toLowerCase()
  let compiled = original
  const keywords: string[] = []

  for (const [from, to] of MOCK_TRANSLATIONS) {
    if (lower.includes(from) || original.includes(from)) {
      compiled = to
      if (to.includes('(')) keywords.push(to.match(/\([^)]+\)/)![0].replace(/[()]/g, ''))
      break
    }
  }

  if (compiled === original && original.length > 4) {
    compiled = `具备与「${original}」相关的可迁移能力，建议在简历中补充量化结果或成果 (Transferable Skills)`
    keywords.push('Transferable Skills')
  }

  return { original, compiled, keywords }
}

export async function compileToOpd(experiences: string[]): Promise<OpdOutput[]> {
  await new Promise((r) => setTimeout(r, 1000))
  return experiences.filter((s) => s.trim()).map(compileOne)
}
