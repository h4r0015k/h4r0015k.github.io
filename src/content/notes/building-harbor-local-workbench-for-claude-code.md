---
title: "Building Harbor: A Local Workbench for Claude Code"
description: "Why I'm building Harbor, a local Go and web workbench to keep Claude Code sessions, plans, diff reviews, and GitHub PRs in one place."
date: "2026-12-01"
displayDate: "DEC 01, 2026"
updatedDate: "2026-12-26"
tag: "DEVTOOLS"
readTime: "2 MIN READ"
ogImage: "https://nikhilsahani.com/harbor/og-image.png"
ogImageAlt: "Harbor — Local Workbench for Claude Code showing sessions, terminal, and plan review diff"
keywords:
  - "Harbor"
  - "Claude Code"
  - "Claude Code workbench"
  - "Claude Code web UI"
  - "Claude Code sessions"
  - "MCP"
  - "Go PTY"
  - "local-first devtools"
  - "diff review"
  - "GitHub PR review"
about:
  name: "Harbor"
  url: "https://nikhilsahani.com/harbor/"
  codeRepository: "https://github.com/h4r0015k/harbor"
  applicationCategory: "DeveloperApplication"
---

## // WHY I STARTED BUILDING IT

When I run a few Claude Code sessions in parallel, it is easy to lose track of what is going on. Between terminal tabs, `git diff`, implementation plans, and open GitHub PRs, I was spending too much time just checking which session was waiting on input and which files had actually changed.

I wanted a single local place where everything stays visible while I work, so it is harder to drop context.

## // WHAT HARBOR DOES

[Harbor](https://nikhilsahani.com/harbor/) is a small tool I am building for that workflow. The goal is a single binary that serves a local web view for managing Claude Code sessions, plans, diff reviews, and pull requests side by side.

It does not replace the `claude` CLI or try to be an IDE. You still drive each session directly, just with the surrounding review context kept in the same window.

## // HOW IT WORKS UNDER THE HOOD

The backend is a small Go daemon on `127.0.0.1` built on `net/http` with only three external dependencies (`creack/pty`, `coder/websocket`, and `fsnotify`), paired with a SolidJS and `xterm.js` frontend:

- **Real PTY sessions:** Each session spawns the `claude` CLI in a Go PTY and streams I/O over WebSockets, keeping scrollback intact when switching between agents.
- **Hook-based status:** Instead of scraping terminal output, Claude hooks report session state back to the local server and push updates over SSE.
- **Structured plans and reviews:** Local MCP tools let Claude publish plans and code-review findings directly into a review pane, rather than dumping long markdown blocks into the terminal.
- **Live diffs and PRs:** File watching refreshes working and branch diffs as files change, and `gh` pulls in open PRs so inline notes can be sent straight back to the session.

## // WHERE IT STANDS

It started around my own daily workflow and is still evolving as I use it. Prebuilt single-binary releases (`v0.1.0`) are now available on GitHub Releases, while smoothing out edge cases is ongoing.

If you want to take a look, there is a hosted preview at [nikhilsahani.com/harbor](https://nikhilsahani.com/harbor/) and the source is on [GitHub](https://github.com/h4r0015k/harbor).
