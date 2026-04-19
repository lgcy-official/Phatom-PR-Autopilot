# PR Autopilot 🤖

Architecture-aware PR reviews powered by Codex Turbo.

## Overview
PR Autopilot is a CLI tool and GitHub Action that reads your PR diff, understands your codebase context, and provides a "Senior Engineer" level review directly on GitHub.

### Features
- 🔴 **Risk Scoring**: High, Medium, or Low risk assessment based on blast radius and security.
- 📝 **Smart Summaries**: Plain-English explanations of what the PR actually does.
- 💬 **Inline Comments**: Line-level technical feedback posted directly to the diff.
- 🧪 **Test Gap Analysis**: Identifies missing test scenarios.

## Installation

```bash
cd pr-autopilot
npm install
npm run build
```

## Usage

### CLI

```bash
# Set your environment variables
export CODEX_API_KEY=your_codex_api_key
export GITHUB_TOKEN=your_github_token

# Run a review
node dist/index.js review <GITHUB_PR_URL>

# Dry run (print to console only)
node dist/index.js review <GITHUB_PR_URL> --dry-run
```

### GitHub Action

Add `.github/workflows/pr-autopilot.yml` to your repository:

```yaml
name: PR Autopilot
on:
  pull_request:
    types: [opened, synchronize]
jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Autopilot
        uses: ./pr-autopilot
        env:
          CODEX_API_KEY: ${{ secrets.CODEX_API_KEY }}
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

## Tech Stack
- **AI**: Codex Turbo (Advanced AI Model)
- **Runtime**: Node.js (TypeScript)
- **API**: Octokit (@octokit/rest)
- **Validation**: Zod
