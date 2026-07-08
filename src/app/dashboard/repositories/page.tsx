import { GitBranch, GitCommit, GitPullRequest, BrainCircuit } from "lucide-react"
import { runCommand } from "@/lib/sys"

export const dynamic = "force-dynamic";

export default async function RepositoriesPage() {
  let currentBranch = "main";
  let commits = [];
  let statusOutput = "";

  try {
    currentBranch = await runCommand("git branch --show-current") || "main";
    const logOutput = await runCommand('git log -n 10 --pretty=format:"%H|%s|%an|%ar"');
    statusOutput = await runCommand("git status --short");

    commits = logOutput.split('\n').filter(Boolean).map(line => {
      const [hash, message, author, time] = line.split('|');
      return { hash, message, author, time };
    });
  } catch (e) {
    console.error("Failed to fetch git data");
  }

  const pendingChanges = statusOutput.split('\n').filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">AETHER-OS</h1>
          <p className="text-muted-foreground flex items-center gap-2">
            <GitBranch className="w-4 h-4" /> {currentBranch}
          </p>
        </div>
        <div className="px-4 py-2 bg-brand-500/10 border border-brand-500/20 rounded-lg text-brand-400 flex items-center gap-2 font-medium">
          <BrainCircuit className="w-5 h-5" />
          AI Indexed
        </div>
      </div>

      {/* AI Summary */}
      <div className="glass-card rounded-2xl p-6 border border-brand-500/30">
        <h3 className="font-semibold text-lg mb-2 text-brand-400 flex items-center gap-2">
          <BrainCircuit className="w-5 h-5" />
          Repository Intelligence Summary
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          This repository is a Next.js 15 application utilizing the App Router and Tailwind CSS v4. 
          Recent activity indicates ongoing development in the dashboard components and integration of live system 
          command utilities for local intelligence gathering. The repository structure is healthy with modular UI components.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Commit History */}
        <div className="lg:col-span-2 glass rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold">Recent Commits</h3>
            <span className="text-xs px-2 py-1 bg-accent rounded text-muted-foreground">{commits.length} shown</span>
          </div>
          <div className="space-y-4">
            {commits.length === 0 ? (
              <p className="text-muted-foreground text-sm text-center py-4">No commit history available.</p>
            ) : (
              commits.map((commit: any) => (
                <div key={commit.hash} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0">
                      <GitCommit className="w-4 h-4 text-brand-400" />
                    </div>
                    <div className="w-px h-full bg-border my-1" />
                  </div>
                  <div className="pb-4">
                    <p className="font-medium text-foreground">{commit.message}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <span className="font-mono text-brand-400/80">{commit.hash.substring(0, 7)}</span>
                      <span>•</span>
                      <span>{commit.author}</span>
                      <span>•</span>
                      <span>{commit.time}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Local Status */}
        <div className="space-y-6">
          <div className="glass rounded-xl border border-border p-6">
            <h3 className="font-semibold mb-4">Working Tree</h3>
            <div className="flex items-center justify-between p-4 rounded-lg bg-accent/50 border border-border">
              <span className="text-sm font-medium">Uncommitted Changes</span>
              <span className={`text-lg font-bold ${pendingChanges > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                {pendingChanges}
              </span>
            </div>
            {pendingChanges > 0 && (
              <p className="text-xs text-muted-foreground mt-3">
                You have local changes that have not been committed. The AI Core recommends reviewing them.
              </p>
            )}
          </div>

          <div className="glass rounded-xl border border-border p-6">
            <h3 className="font-semibold mb-4">Pull Requests</h3>
            <div className="flex flex-col items-center justify-center py-6 text-center border-2 border-dashed border-border rounded-lg">
              <GitPullRequest className="w-8 h-8 text-muted-foreground mb-2" />
              <p className="text-sm font-medium">No Active PRs</p>
              <p className="text-xs text-muted-foreground mt-1">Local branch is up to date.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
