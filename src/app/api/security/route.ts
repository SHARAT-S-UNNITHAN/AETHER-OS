import { NextResponse } from "next/server";
import { runCommand } from "@/lib/sys";

export async function GET() {
  try {
    // Run npm audit in json format
    const auditOutput = await runCommand("npm audit --json");
    let auditData;
    
    try {
      auditData = JSON.parse(auditOutput);
    } catch (e) {
      return NextResponse.json({ error: "Failed to parse npm audit JSON" }, { status: 500 });
    }

    return NextResponse.json(auditData);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
