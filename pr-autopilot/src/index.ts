#!/usr/bin/env node

import { Command } from 'commander';
import { parsePRUrl, GitHubClient } from './github';
import { ContextBuilder } from './context';
import { GeminiClient } from './gemini';
import { MarkdownFormatter } from './formatter';
import * as dotenv from 'dotenv';

dotenv.config();

const program = new Command();

program
  .name('pr-autopilot')
  .description('AI-powered PR Code Reviewer')
  .version('1.0.0');

program
  .command('review')
  .description('Review a GitHub PR')
  .argument('<url>', 'GitHub PR URL')
  .option('--dry-run', 'Print the review output without posting to GitHub')
  .action(async (url, options) => {
    try {
      const githubToken = process.env.GITHUB_TOKEN;
      const googleApiKey = process.env.GOOGLE_API_KEY;

      if (!googleApiKey) {
        throw new Error('GOOGLE_API_KEY environment variable is required');
      }

      console.log(`🔍 Ingesting PR: ${url}...`);

      const github = new GitHubClient(githubToken);
      const prCtx = parsePRUrl(url);
      const diff = await github.getDiff(prCtx);
      
      console.log('📦 Building codebase context...');
      const contextBuilder = new ContextBuilder(github);
      const context = await contextBuilder.buildContext(prCtx, diff);

      console.log('🤖 Analyzing with Gemini 3 Flash...');
      const gemini = new GeminiClient(googleApiKey);
      const review = await gemini.analyzePR(diff, context);

      const summaryMarkdown = MarkdownFormatter.formatTopComment(review);

      if (options.dryRun) {
        console.log('\n--- DRY RUN SUMMARY ---\n');
        console.log(summaryMarkdown);
        console.log('\n--- INLINE COMMENTS ---\n');
        console.log(JSON.stringify(review.inline_comments, null, 2));
        return;
      }

      console.log('✍️ Posting review comments to GitHub...');
      
      const comments = review.inline_comments.map(c => ({
        path: c.file,
        line: c.line,
        body: c.comment
      }));

      const event = review.ship_recommendation === 'approve' ? 'APPROVE' : 
                   review.ship_recommendation === 'request_changes' ? 'REQUEST_CHANGES' : 'COMMENT';

      await github.postReview(prCtx, summaryMarkdown, comments, event);
      
      console.log(`🏷️ Labeling with risk level: risk:${review.risk_level}`);
      await github.addLabel(prCtx, `risk:${review.risk_level}`);

      console.log('\n🎉 Review successfully posted!');
    } catch (error: any) {
      console.error(`\n❌ Error: ${error.message}`);
      process.exit(1);
    }
  });

program.parse();
