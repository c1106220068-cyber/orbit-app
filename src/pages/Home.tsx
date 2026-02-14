import { Link } from 'react-router-dom'

const features = [
  {
    title: 'JD 废话粉碎机',
    desc: '剔除 JD 中的套话与噪音，高亮潜台词，提炼核心交付物。3 秒看透一家公司。',
    to: '/jd',
    icon: '🔍',
  },
  {
    title: 'O-P-D 简历编译器',
    desc: '把跨界经历编译成企业能看懂的商业语言，让非标人才在标准系统里发光。',
    to: '/opd',
    icon: '📄',
  },
  {
    title: '双盲胜率模拟',
    desc: '投递前用简历「攻击」JD，得到预审报告与通过率预估，不做无效投递。',
    to: '/simulate',
    icon: '🎯',
  },
]

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <section className="text-center mb-20 animate-fade-in">
        <p className="text-orbit-accent font-mono text-sm tracking-wider uppercase mb-4">Career Signal Optimizer</p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-orbit-text mb-6">
          Orbit
          <span className="block text-orbit-dim text-2xl sm:text-3xl mt-2">职场降噪系统</span>
        </h1>
        <p className="text-orbit-dim text-lg max-w-2xl mx-auto leading-relaxed">
          招聘市场的「AI 真相层」。不生产职位，不生产简历——我们站在求职者与企业之间，
          <span className="text-orbit-text">双向清洗欺骗性信息，双向翻译非标需求</span>，让每一次投递基于真实。
        </p>
      </section>

      <section className="mb-16">
        <h2 className="text-orbit-muted text-sm font-medium uppercase tracking-wider mb-6">为谁而做</h2>
        <div className="bg-orbit-surface border border-orbit-border rounded-xl p-6 text-orbit-text">
          <p className="font-medium text-orbit-accent mb-2">非标复合型人才 · The Hybrid Talent</p>
          <p className="text-orbit-dim leading-relaxed">
            跨界者：懂代码的设计师、懂心理学的产品、文科转码的工程师。在「关键词匹配」下常被误杀；
            我们帮你把隐性能力翻译成企业能看懂的语言，并先帮你看透 JD 里的真相。
          </p>
        </div>
      </section>

      <section className="mb-4">
        <h2 className="text-orbit-muted text-sm font-medium uppercase tracking-wider mb-6">三大核心能力</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((f) => (
            <Link
              key={f.to}
              to={f.to}
              className="block bg-orbit-surface border border-orbit-border rounded-xl p-6 hover:border-orbit-accent/50 hover:bg-orbit-surface/80 transition-all duration-200 group"
            >
              <span className="text-2xl mb-3 block">{f.icon}</span>
              <h3 className="font-semibold text-orbit-text mb-2 group-hover:text-orbit-accent transition-colors">{f.title}</h3>
              <p className="text-orbit-dim text-sm leading-relaxed">{f.desc}</p>
              <span className="inline-block mt-4 text-orbit-accent text-sm font-medium">去使用 →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16 pt-12 border-t border-orbit-border text-center">
        <p className="text-orbit-muted text-sm italic max-w-xl mx-auto">
          「当下的招聘市场是一个柠檬市场，充斥着虚假的 JD 和注水的简历。Orbit 是招聘市场的降噪耳机。」
        </p>
      </section>
    </div>
  )
}
