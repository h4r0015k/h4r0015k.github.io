---
title: "Building LGTM?: AI Code Review Browser Game"
description: "How Vice City got me into code, and building LGTM? with Gemini Neon: a Three.js browser game for spotting bugs in AI-generated TS, Go, and Python PRs."
date: "2026-12-26"
displayDate: "DEC 26, 2026"
tag: "APPLIED AI"
readTime: "1 MIN READ"
ogImage: "https://nikhilsahani.com/lgtm/og-image.png"
ogImageAlt: "LGTM? — AI code review browser game built with Three.js and SolidJS for TypeScript, Go, and Python diffs"
keywords:
  - "LGTM?"
  - "AI code review game"
  - "code review practice"
  - "AI generated pull requests"
  - "spot the bug game"
  - "browser coding game"
  - "PR review simulator"
  - "Gemini Neon"
  - "Three.js browser game"
  - "SolidJS"
  - "Web Audio"
  - "TypeScript code review"
  - "Go code review"
  - "Python code review"
about:
  name: "LGTM?"
  url: "https://nikhilsahani.com/lgtm/"
  codeRepository: "https://github.com/h4r0015k/lgtm"
  applicationCategory: "GameApplication"
---

## // HOW IT STARTED

Games are actually what got me into programming. I remember playing GTA Vice City and messing around with the game for infinite money and health. I even tried building a few simple games with a game engine back then, though I never fully got into game development.

Recently I wanted to build something fun while trying out Gemini's newest model (Neon), so I put together [LGTM?](https://nikhilsahani.com/lgtm/).

## // WHAT LGTM? IS

It is a browser game built with Three.js, SolidJS, and Web Audio where you review AI-generated pull requests before a release. The diffs look reasonable at first glance with passing checks, and you have to spot the buggy line or approve the clean ones. If you request changes, the agent pushes a follow-up commit that might fix the bug or slip in a fake fix.

It has TypeScript, Go, and Python queues across a 6-PR Release Week and an Endless mode.

Play it at [nikhilsahani.com/lgtm](https://nikhilsahani.com/lgtm/) or view the source on [GitHub](https://github.com/h4r0015k/lgtm).
