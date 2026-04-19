import { Octokit } from '@octokit/rest';

export interface GitHubContext {
  owner: string;
  repo: string;
  pull_number: number;
}

export function parsePRUrl(url: string): GitHubContext {
  const match = url.match(/github\.com\/([^/]+)\/([^/]+)\/pull\/(\d+)/);
  if (!match) {
    throw new Error('Invalid GitHub PR URL');
  }
  return {
    owner: match[1],
    repo: match[2],
    pull_number: parseInt(match[3], 10),
  };
}

export class GitHubClient {
  private octokit: Octokit;

  constructor(token?: string) {
    this.octokit = new Octokit({ auth: token });
  }

  async getDiff(ctx: GitHubContext): Promise<string> {
    const { data } = await this.octokit.pulls.get({
      owner: ctx.owner,
      repo: ctx.repo,
      pull_number: ctx.pull_number,
      mediaType: { format: 'diff' },
    });
    return data as unknown as string;
  }

  async getFileTree(ctx: GitHubContext): Promise<string[]> {
    const { data } = await this.octokit.git.getTree({
      owner: ctx.owner,
      repo: ctx.repo,
      tree_sha: 'HEAD',
      recursive: 'true',
    });
    return data.tree.map((f) => f.path || '');
  }

  async getFileContent(ctx: GitHubContext, path: string): Promise<string> {
    try {
      const { data } = await this.octokit.repos.getContent({
        owner: ctx.owner,
        repo: ctx.repo,
        path,
      });
      if ('content' in data && typeof data.content === 'string') {
        return Buffer.from(data.content, 'base64').toString();
      }
      return '';
    } catch (e) {
      console.error(`Failed to fetch file: ${path}`);
      return '';
    }
  }

  async getRecentFiles(ctx: GitHubContext, limit: number = 5): Promise<string[]> {
    const { data } = await this.octokit.repos.listCommits({
      owner: ctx.owner,
      repo: ctx.repo,
      per_page: 5,
    });
    
    const files = new Set<string>();
    for (const commit of data) {
      const { data: commitData } = await this.octokit.repos.getCommit({
        owner: ctx.owner,
        repo: ctx.repo,
        ref: commit.sha,
      });
      commitData.files?.forEach(f => {
        if (f.filename) files.add(f.filename);
      });
      if (files.size >= limit) break;
    }
    return Array.from(files).slice(0, limit);
  }
}
