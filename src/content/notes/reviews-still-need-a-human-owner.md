---
title: "Reviews Still Need a Human Owner"
description: "Why pasting raw AI agent output onto PRs breaks code ownership, and why manual review plus filtered agent checks works better."
date: "2026-12-14"
displayDate: "DEC 14, 2026"
tag: "ENGINEERING"
readTime: "1 MIN READ"
keywords:
  - "AI code review"
  - "pull request review"
  - "coding agents"
  - "code ownership"
  - "false positives"
  - "Harbor"
---

## // THE PROBLEM WITH COPY-PASTE REVIEWS

Running an AI agent on someone's pull request and pasting its output straight into GitHub comments is not a code review.

For one, the author could have run the exact same prompt before opening the PR. Without the surrounding system context, raw agent output usually mixes a real catch with false positives and non-issues, pushing the cleanup work back onto the author.

The bigger problem is ownership. A review is supposed to leave a second engineer understanding what is about to ship. When someone forwards unedited agent output without reading the diff themselves, nobody on the reviewing side actually knows what changed if it breaks later.

## // MANUAL + AGENT REVIEW

Using an agent during reviews is still useful when it supports your own judgment instead of replacing it.

Read the diff yourself first so you understand what the change is doing, why it is shaped that way, and whether it fits the rest of the system. Then run an agent alongside that pass to look for edge cases or bugs you might have missed. Before commenting, verify what it found, drop the false positives and non-issues, and only post what you actually agree with.

Keeping that boundary between local exploration and public PR comments is also why I added a triage step in [Harbor](https://nikhilsahani.com/harbor/), so you can inspect findings next to the diff and filter out the noise before anything goes to GitHub.

An agent can help you check a diff faster, though putting your name on an approval still means owning what ships.
