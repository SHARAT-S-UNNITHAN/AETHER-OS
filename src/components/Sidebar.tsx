import { LayoutDashboard, Terminal, GitBranch, Shield, Activity, Users, Settings, LogOut, ChevronRight, Search, Bell } from "lucide-react"
import Link from "next/link"

const NAVIGATION = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Repositories", href: "/dashboard/repositories", icon: GitBranch },
  { name: "AI Terminal", href: "/dashboard/terminal", icon: Terminal },
  { name: "Security Center", href: "/dashboard/security", icon: Shield },
  { name: "Monitoring", href: "/dashboard/monitoring", icon: Activity },
  { name: "Team", href: "/dashboard/team", icon: Users },
]

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col h-full">
      {/* Brand */}
      <div className="h-16 flex items-center px-6 border-b border-border">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-wide">AETHER OS</span>
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 px-4">
        <div className="space-y-1">
          {NAVIGATION.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors group"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 group-hover:text-brand-400 transition-colors" />
                <span className="font-medium text-sm">{item.name}</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </div>
      </div>

      {/* User / Settings Footer */}
      <div className="p-4 border-t border-border space-y-1">
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors group"
        >
          <Settings className="w-5 h-5 group-hover:text-brand-400 transition-colors" />
          <span className="font-medium text-sm">Settings</span>
        </Link>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-colors group">
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Sign Out</span>
        </button>
      </div>
    </aside>
  )
}
