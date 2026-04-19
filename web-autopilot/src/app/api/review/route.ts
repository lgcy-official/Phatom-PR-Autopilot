import { NextResponse } from 'next/server';
import { parsePRUrl, GitHubClient } from '@/lib/github';
import { ContextBuilder } from '@/lib/context';
import { CodexClient } from '@/lib/gemini';

export async function POST(req: Request) {
  try {
    const { prUrl } = await req.json();
    if (!prUrl) {
      return NextResponse.json({ error: 'PR URL is required' }, { status: 400 });
    }

    const githubToken = process.env.GITHUB_TOKEN;
    const codexApiKey = process.env.CODEX_API_KEY;

    if (!codexApiKey) {
      throw new Error('CODEX_API_KEY not configured');
    }

    const github = new GitHubClient(githubToken);
    const prCtx = parsePRUrl(prUrl);
    const diff = await github.getDiff(prCtx);
    
    const contextBuilder = new ContextBuilder(github);
    const context = await contextBuilder.buildContext(prCtx, diff);

    const codex = new CodexClient(codexApiKey);
    const review = await codex.analyzePR(diff, context);

    return NextResponse.json(review);
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
