import { Activity, Shield, AlertTriangle, CheckCircle, ShieldAlert } from "lucide-react"
import { runCommand } from "@/lib/sys"

export const dynamic = "force-dynamic";

export default async function SecurityCenterPage() {
  let auditOutput = "";
  let auditData = null;
  
  try {
    auditOutput = await runCommand("npm audit --json");
    auditData = JSON.parse(auditOutput);
  } catch (e) {
    console.error("Failed to parse npm audit");
  }

  const vulns = auditData?.metadata?.vulnerabilities || { info: 0, low: 0, moderate: 0, high: 0, critical: 0 };
  const totalIssues = Object.values(vulns).reduce((a: any, b: any) => a + b, 0) as number;
  const threatScore = totalIssues === 0 ? 100 : Math.max(0, 100 - (vulns.critical * 10 + vulns.high * 5 + vulns.moderate * 2));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Security Center</h1>
        <p className="text-muted-foreground">Real-time vulnerability and threat scanning for AETHER-OS.</p>
      </div>

      {/* Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-6 border border-border flex flex-col justify-center items-center text-center relative overflow-hidden">
          <div className={`absolute top-0 w-full h-1 ${threatScore > 90 ? 'bg-emerald-500' : threatScore > 70 ? 'bg-amber-500' : 'bg-red-500'}`} />
          <Shield className={`w-12 h-12 mb-4 ${threatScore > 90 ? 'text-emerald-400' : threatScore > 70 ? 'text-amber-400' : 'text-red-400'}`} />
          <span className="text-5xl font-bold">{threatScore}</span>
          <span className="text-sm text-muted-foreground mt-2">Threat Score</span>
        </div>

        <div className="md:col-span-2 glass rounded-xl border border-border p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-brand-400" />
            Live Vulnerability Scan
          </h3>
          <div className="grid grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-red-500/10 rounded-lg border border-red-500/20">
              <span className="block text-2xl font-bold text-red-400">{vulns.critical}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Critical</span>
            </div>
            <div className="p-4 bg-orange-500/10 rounded-lg border border-orange-500/20">
              <span className="block text-2xl font-bold text-orange-400">{vulns.high}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">High</span>
            </div>
            <div className="p-4 bg-amber-500/10 rounded-lg border border-amber-500/20">
              <span className="block text-2xl font-bold text-amber-400">{vulns.moderate}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Moderate</span>
            </div>
            <div className="p-4 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
              <span className="block text-2xl font-bold text-emerald-400">{vulns.low}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Low</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Issues List */}
      <div className="glass rounded-xl border border-border p-6">
        <h3 className="font-semibold mb-4">Detected Threats</h3>
        {totalIssues === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <CheckCircle className="w-12 h-12 text-emerald-400 mb-4" />
            <h4 className="text-lg font-medium text-emerald-400">System Secure</h4>
            <p className="text-muted-foreground">No known vulnerabilities found in your dependency tree.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {Object.entries(auditData?.advisories || {}).map(([id, adv]: any) => (
              <div key={id} className="p-4 rounded-lg bg-accent/50 border border-border flex items-start gap-4">
                <div className={`p-2 rounded-lg shrink-0 ${adv.severity === 'critical' || adv.severity === 'high' ? 'bg-red-500/10 text-red-400' : 'bg-amber-500/10 text-amber-400'}`}>
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-foreground">{adv.title}</h4>
                    <span className="text-xs font-medium px-2 py-1 rounded bg-background border border-border capitalize">{adv.severity}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">Module: <span className="font-medium text-foreground">{adv.module_name}</span></p>
                  <div className="flex items-center gap-4 text-xs text-brand-400">
                    <button className="hover:underline">View AI Analysis</button>
                    <button className="hover:underline">Auto-Fix with Security Agent</button>
                  </div>
                </div>
              </div>
            ))}
            
            {/* If there are issues but no advisories listed (sometimes audit v2 format differs), show a generic alert */}
            {(!auditData?.advisories || Object.keys(auditData.advisories).length === 0) && totalIssues > 0 && (
               <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-start gap-4">
               <div className="p-2 rounded-lg shrink-0 bg-amber-500/20 text-amber-400">
                 <AlertTriangle className="w-5 h-5" />
               </div>
               <div>
                 <h4 className="font-semibold text-amber-400">Vulnerabilities Detected</h4>
                 <p className="text-sm text-amber-400/80 mt-1">Please run `npm audit fix` to resolve {totalIssues} issues across your dependency graph.</p>
               </div>
             </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
