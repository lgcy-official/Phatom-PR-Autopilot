import { GitHubClient, GitHubContext } from './github';

export class ContextBuilder {
  constructor(private client: GitHubClient) {}

  async buildContext(ctx: GitHubContext, diff: string): Promise<string> {
    const fileTree = await this.client.getFileTree(ctx);
    
    // Find files changed in the diff to prioritize their surroundings
    const changedFiles = this.extractFilesFromDiff(diff);
    
    const keyFiles = ['README.md', 'CONTRIBUTING.md', 'package.json'];
    const recentFiles = await this.client.getRecentFiles(ctx, 5);
    const contextMap: Record<string, string> = {};

    // Fetch key architectural files
    for (const file of keyFiles) {
      if (fileTree.includes(file)) {
        contextMap[file] = await this.client.getFileContent(ctx, file);
      }
    }

    // Fetch recently modified files for conventions
    for (const file of recentFiles) {
      if (!contextMap[file]) {
        contextMap[file] = await this.client.getFileContent(ctx, file);
      }
    }

    // Fetch surroundings for the first couple of changed files
    for (const file of changedFiles.slice(0, 3)) {
      if (!contextMap[file]) {
        contextMap[file] = await this.client.getFileContent(ctx, file);
      }
    }

    let contextString = '## Repo File Tree\n' + fileTree.join('\n') + '\n\n';
    contextString += '## Key Files & Context\n';
    
    for (const [path, content] of Object.entries(contextMap)) {
      contextString += `--- File: ${path} ---\n${content.slice(0, 1000)}\n\n`;
    }

    return contextString;
  }

  private extractFilesFromDiff(diff: string): string[] {
    const lines = diff.split('\n');
    const files = new Set<string>();
    for (const line of lines) {
      if (line.startsWith('+++ b/')) {
        files.add(line.slice(6));
      }
    }
    return Array.from(files);
  }
}
