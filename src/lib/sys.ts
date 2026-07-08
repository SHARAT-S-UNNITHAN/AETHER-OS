import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export async function runCommand(command: string, cwd?: string): Promise<string> {
  try {
    const { stdout } = await execAsync(command, { cwd });
    return stdout.trim();
  } catch (error: any) {
    // Return stdout even if the command failed (like npm audit returning non-zero code)
    if (error.stdout) return error.stdout.trim();
    throw error;
  }
}
