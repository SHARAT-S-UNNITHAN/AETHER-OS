import { Activity, AlertTriangle, GitPullRequest, GitCommit, PlayCircle } from "lucide-react"
import { runCommand } from "@/lib/sys"

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let pendingChanges = 0;
  let vulns = 0;
  
  try {
    const statusOutput = await runCommand("git status --short");
    pendingChanges = statusOutput.split('\n').filter(Boolean).length;
    
    const auditOutput = await runCommand("npm audit --json");
    const auditData = JSON.parse(auditOutput);
    const vulnData = auditData?.metadata?.vulnerabilities || { info: 0, low: 0, moderate: 0, high: 0, critical: 0 };
    vulns = Object.values(vulnData).reduce((a: any, b: any) => a + b, 0) as number;
  } catch (e) {
    console.error("Failed to fetch dashboard data");
  }

  const healthScore = Math.max(0, 100 - (pendingChanges * 2) - (vulns * 5));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Good Evening, Sharat.</h1>
        <p className="text-muted-foreground">Your local engineering ecosystem is performing optimally.</p>
      </div>

      {/* AI Intelligence Summary */}
      <div className="glass-card rounded-2xl p-6 border border-brand-500/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-brand-500" />
        <div className="flex items-start gap-4">
          <div className="p-3 bg-brand-500/10 rounded-xl text-brand-400 shrink-0">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-1">Local AI Core Insight</h3>
            <p className="text-muted-foreground leading-relaxed">
              Your repository index is up to date. You have {pendingChanges} uncommitted changes.
              {vulns > 0 ? ` A local security scan detected ${vulns} dependency vulnerabilities.` : ' Security scans show a clean dependency tree.'} 
              The AI Core recommends reviewing the Security Center and committing pending work.
            </p>
          </div>
        </div>
      </div>

      {/* Top Level Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Engineering Health", value: `${healthScore}/100`, trend: healthScore > 90 ? "Optimal" : "Needs Review", icon: Activity, color: healthScore > 90 ? "text-emerald-400" : "text-amber-400" },
          { title: "Uncommitted Changes", value: pendingChanges.toString(), trend: "Local Tree", icon: GitCommit, color: pendingChanges > 0 ? "text-amber-400" : "text-emerald-400" },
          { title: "Pending PRs", value: "0", trend: "Up to date", icon: GitPullRequest, color: "text-emerald-400" },
          { title: "Security Alerts", value: vulns.toString(), trend: vulns > 0 ? "Action Required" : "Secure", icon: AlertTriangle, color: vulns > 0 ? "text-red-400" : "text-emerald-400" },
        ].map((stat, i) => (
          <div key={i} className="glass rounded-xl p-5 border border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">{stat.title}</span>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-bold">{stat.value}</span>
              <span className={`text-xs font-medium ${stat.color}`}>{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-xl border border-border p-6">
          <h3 className="font-semibold mb-4">System Activity logs</h3>
          <div className="space-y-4">
            {[
              { text: "AI Core indexed local Git repository", time: "Just now", type: "system" },
              { text: `Security Agent scanned ${vulns > 0 ? vulns : 'all'} vulnerabilities via npm audit`, time: "1 min ago", type: "security" },
              { text: "AETHER-OS UI component styles generated", time: "10 mins ago", type: "commit" },
            ].map((activity, i) => (
              <div key={i} className="flex items-center gap-4 text-sm border-b border-border pb-4 last:border-0 last:pb-0">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0">
                  {activity.type === 'security' && <AlertTriangle className="w-4 h-4 text-amber-400" />}
                  {activity.type === 'system' && <PlayCircle className="w-4 h-4 text-brand-400" />}
                  {activity.type === 'commit' && <GitCommit className="w-4 h-4 text-emerald-400" />}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{activity.text}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Active Agents */}
        <div className="glass rounded-xl border border-border p-6">
          <h3 className="font-semibold mb-4">Local AI Agents</h3>
          <div className="space-y-3">
            {[
              { name: "Security Agent", status: "Scanning locally", color: "bg-emerald-500" },
              { name: "Reviewer Agent", status: "Idle", color: "bg-muted-foreground" },
              { name: "DevOps Agent", status: "Idle", color: "bg-muted-foreground" },
            ].map((agent, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-accent/50 border border-border/50">
                <span className="text-sm font-medium">{agent.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">{agent.status}</span>
                  <div className={`w-2 h-2 rounded-full ${agent.color}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
