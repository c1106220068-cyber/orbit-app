import { Link, useLocation } from 'react-router-dom'

const nav = [
  { to: '/', label: '首页' },
  { to: '/jd', label: 'JD 废话粉碎机' },
  { to: '/opd', label: 'O-P-D 简历编译器' },
  { to: '/simulate', label: '双盲胜率模拟' },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-orbit-border bg-orbit-bg/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Link to="/" className="flex items-center gap-2 text-orbit-text hover:text-orbit-accent transition-colors">
            <img src="/orbit.svg" alt="Orbit" className="w-8 h-8" />
            <span className="font-semibold text-lg tracking-tight">Orbit</span>
            <span className="text-orbit-muted text-sm hidden sm:inline">职场降噪系统</span>
          </Link>
          <nav className="flex items-center gap-1 flex-wrap justify-end">
            {nav.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === to
                    ? 'bg-orbit-surface text-orbit-accent'
                    : 'text-orbit-dim hover:text-orbit-text hover:bg-orbit-surface/50'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-orbit-border py-6 text-center text-orbit-muted text-sm">
        <p>Orbit — 招聘市场的 AI 真相层 · 让每一次投递基于真实</p>
      </footer>
    </div>
  )
}
