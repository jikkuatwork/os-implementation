# Autonomous Agent Guidelines

This document outlines critical strategies for autonomous agents (LLMs) to execute development tasks without getting stuck on interactive command-line prompts.

## 1. Non-Interactive Command Strategies

### Next.js Initialization
To avoid the interactive questionnaire when creating a Next.js app:

```bash
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --use-npm \
  --yes
```
*Note: Ensure the target directory is empty or use a fresh directory.*

### shadcn/ui Initialization
To avoid style and color selection prompts:

```bash
# Initialize with New York style and Slate color (project standard)
npx shadcn@latest init --style new-york --base-color slate -y
```

### Installing Components
To avoid confirmation prompts when adding components:

```bash
npx shadcn@latest add button card input -y
```

## 2. Package Management

- **npm init**: Use `npm init -y` to generate a default `package.json`.
- **npm install**: Most `npm install` commands are non-interactive by default, but ensuring `package-lock.json` is respected via `npm ci` (in CI/CD contexts) or using defaults is good practice.

## 3. General Shell Safety

- **Directory Creation**: Use `mkdir -p` to avoid errors if the directory exists.
- **File Overwrites**: Be cautious with commands that might prompt before overwriting. Use `-f` or `--force` only when sure.
- **Background Processes**: When starting servers (e.g., `npm run dev`), run in background `&` or use a specific timeout strategy, as agents cannot "press Ctrl+C" interactively in the same session easily without tool support.

## 4. Troubleshooting
If a command hangs:
1.  Check if it's waiting for input (stdin).
2.  Cancel and retry with `--help` to find non-interactive flags.
3.  Check `CLAUDE.md` or `koder/start.md` for project-specific safe commands.

```