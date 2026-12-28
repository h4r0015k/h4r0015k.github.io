---
title: "Running Parallel Claude Code Sessions with a Local Web UI"
description: "How Harbor uses a single Go binary (PTY, hooks, fsnotify, MCP) and SolidJS to run parallel Claude Code sessions with live diffs, versioned plans, and GitHub PR reviews in one browser window."
date: "2026-12-01"
displayDate: "DEC 01, 2026"
updatedDate: "2026-12-28"
tag: "DEVTOOLS"
readTime: "4 MIN READ"
ogImage: "https://nikhilsahani.com/harbor/og-image.png"
ogImageAlt: "Harbor — Local Web UI for Parallel Claude Code Sessions showing terminal, plan diff, and file review"
keywords:
  - "Claude Code web UI"
  - "Claude Code parallel sessions"
  - "Claude Code GUI"
  - "Claude Code dashboard"
  - "Claude Code diff viewer"
  - "Harbor"
  - "Claude Code"
  - "MCP"
  - "Go PTY"
  - "GitHub PR review"
about:
  name: "Harbor"
  url: "https://nikhilsahani.com/harbor/"
  codeRepository: "https://github.com/h4r0015k/harbor"
  applicationCategory: "DeveloperApplication"
---

## // THE PROBLEM WITH PARALLEL CLAUDE CODE SESSIONS

Running one `claude` CLI session in a terminal is straightforward. Running three or four in parallel across git worktrees or repositories gets noisy fast: one agent is blocked waiting for tool approval, another touched a file outside its original plan, and the diff or PR context is scattered across separate tmux panes and browser tabs.

That is what pushed me to build [Harbor](https://nikhilsahani.com/harbor/)—not a cloud agent sandbox or a prompt-testing playground, just a single Go binary that serves a local web UI on `127.0.0.1:7777` to keep parallel `claude` sessions, plans, file diffs, and pull requests side by side.

## // REAL GO PTY + HOOKS INSTEAD OF AN SDK WRAPPER

Many Claude Code UIs re-implement a chat loop on top of the SDK or wrap headless CLI output. The moment you do that, custom slash commands, `CLAUDE.md` rules, permission prompts, MCP configs, or `--resume` start behaving differently from the real CLI.

Harbor takes the simpler route:

- **Direct PTY attachment:** Each session spawns the actual `claude` binary inside a Go PTY (`creack/pty`), streams raw I/O over WebSockets (`coder/websocket`), and renders the terminal in `xterm.js`. Scrollback and TUI shortcuts stay intact when switching sessions or opening split panes.
- **Hook-driven session status:** Instead of brittle ANSI regex scraping to guess whether an agent is working or waiting on input, Claude's `PreToolUse`, `PostToolUse`, and lifecycle hooks report state straight back to the daemon over HTTP and push updates to the browser via SSE.
- **Worktree and parent/child scoping:** Each session tracks attached repos or git worktrees cleanly, with optional parent/child links for coordinating related branches side by side.

## // PLANS, LIVE DIFFS, AND PR REVIEWS IN ONE VIEW

Dumping long implementation plans and code-review notes into terminal scrollback makes them easy to skim past. Harbor splits execution from review using the right pane:

- **Versioned plan diffs (`v1 -> v2`):** Through local MCP tools (`harbor_submit_plan`, `harbor_update_plan_step`), Claude publishes structured steps, touched files, open questions, and risks into a review pane. Revising a plan highlights added, edited, and removed steps before execution resumes.
- **Live `fsnotify` diffs & off-plan guards:** File watching refreshes working (`HEAD` + untracked) and branch diffs as files change. Content-hashed tracking flips previously viewed files back to `changed` if another edit lands, and flags files modified outside the approved plan's file list.
- **Findings, PR threads & deploy gates:** Findings from `harbor_raise_issues` group by severity so you can batch inline notes back to the session PTY, while `gh` syncs open PR checks and review threads. Across GitHub Actions and Jenkins, deploy tabs surface environment approval gates and let you feed failed run logs back to the session.

## // RUNNING IT LOCALLY ON MACOS OR LINUX

The backend uses `net/http` with minimal dependencies (`creack/pty`, `coder/websocket`, and `fsnotify`), saves session state locally in `~/.harbor/state.json`, and keeps optional MCP dev/staging credentials AES-256-GCM encrypted in `~/.harbor/secrets.enc`. No database or cloud sync sits in the loop.

Prebuilt `v0.1.0` single binaries for macOS and Linux are on GitHub Releases, an interactive preview runs at [nikhilsahani.com/harbor](https://nikhilsahani.com/harbor/), and the full source is on [GitHub](https://github.com/h4r0015k/harbor).
