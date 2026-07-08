import { NextResponse } from "next/server";
import { runCommand } from "@/lib/sys";

export async function GET() {
  try {
    const branch = await runCommand("git branch --show-current");
    const logOutput = await runCommand('git log -n 5 --pretty=format:"%H|%s|%an|%ar"');
    const statusOutput = await runCommand("git status --short");

    const commits = logOutput.split('\n').filter(Boolean).map(line => {
      const [hash, message, author, time] = line.split('|');
      return { hash, message, author, time };
    });

    return NextResponse.json({
      repository: "AETHER-OS",
      currentBranch: branch || "main",
      uncommittedChanges: statusOutput.split('\n').filter(Boolean).length,
      recentCommits: commits,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
