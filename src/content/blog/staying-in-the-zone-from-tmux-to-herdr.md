---
title: "Staying in the Zone: From tmux to herdr"
description: "Why a keyboard-only terminal setup with Neovim, lazygit and a multiplexer is still the best way to stay focused, and why herdr feels like tmux's spiritual successor in the age of agentic engineering"
date: 2026-12-11
readTime: 6 min
tags:
  - Developer Experience
  - Agentic Engineering
  - Tooling
  - Terminal
draft: true
---

## Introduction

Every time my hand leaves the keyboard, I lose a little bit of focus.

Reaching for the mouse to click into a file tree, a git GUI or a browser tab with an agent chat does not sound like much. But it adds up. Each switch is a small interruption, and enough small interruptions break the flow.

My setup is simple: **keyboard only. No mouse for code, git, agents, the shell or anything else.**

I have been using Neovim and tmux for many years now, with lazygit joining them along the way. Together they have been the core of how I work every day. With coding agents now a big part of my daily work, the multiplexer in the middle has changed. I think herdr is the spiritual successor of tmux, and this article explains why.

## The classic: tmux, Neovim and lazygit

### tmux holds everything together

tmux is the foundation. One terminal, many sessions, windows and panes, all reachable with a prefix key and a few keystrokes.

- **Sessions** separate projects. Switching from one codebase to another is a key press, not a search through open windows.
- **Panes** keep the editor, a shell and a test runner side by side.
- **Detach and reattach** means the work keeps running. Close the terminal, come back later, and everything is where you left it, even over SSH.

The terminal stops being a single window and becomes a workspace.

### Neovim is where the code happens

Inside that workspace, Neovim is the editor. Motions, text objects and macros turn editing into a language: you describe what you want to change instead of clicking and dragging until the selection looks right.

Once it is in your muscle memory, you stop thinking about the editor. You think about the code.

[TODO: Yannik — your Neovim setup or favourite plugins, if you want to mention them]

### lazygit makes git fast

lazygit fills the last gap. Staging single hunks, committing, rebasing, resolving conflicts: all in a fast terminal UI, all with the keyboard. It runs in a tmux pane or a popup and disappears again when you are done.

### Why this combination works

None of these tools is special on its own. Together, they share one idea: **everything is a keystroke away, and nothing asks you to leave the keyboard.**

Editor, git, shell and running processes live in the same place and follow the same habits. That is what keeps you in the zone.

## Then the agents arrived

Agentic coding changed what a terminal session looks like.

Today, I am not only editing code. I run coding agents such as Claude Code or Codex next to my editor, often several at once, each working on a different task.

tmux can run them. They are just processes in panes. But tmux does not know what an agent is. It cannot tell me:

- Which agent is still working
- Which one is blocked and waiting for my answer
- Which one finished ten minutes ago while I was looking at something else

So I end up cycling through panes to check on them. That is exactly the kind of context switch the setup was supposed to prevent.

[TODO: Yannik — a concrete moment where this hurt, if you have one]

## herdr: a multiplexer for the agentic age

herdr calls itself "the runtime your coding agents live on." It is a terminal multiplexer, written in Rust as a single binary, that runs in the terminal you already use. And it understands agents.

### It feels like home

If you know tmux, herdr feels familiar. It uses tmux-style prefix keys, panes and splits. `ctrl+b q` detaches, `herdr` reattaches. Like tmux, a background server keeps your terminals running when you close the client or lose the SSH connection.

The keyboard workflow does not change. Neovim and lazygit run in herdr panes exactly as they did in tmux. herdr also supports the mouse, but nothing forces you to use it.

### It knows what your agents are doing

This is the real difference. herdr marks every pane as **working**, **blocked** or **idle**. When an agent stops and needs an answer, herdr tells you.

I do not need to cycle through panes anymore. I keep working in my editor, and herdr shows me which agent needs me.

It works with the agents you already use, such as Claude Code, Codex, Cursor and OpenCode. herdr does not wrap or replace them. It owns their terminals.

### Agents can use it too

herdr is agent-native. Agents can drive it through its CLI and socket API: spawn panes, prompt each other and wait until another agent is actually blocked. The multiplexer stops being only my tool and becomes shared infrastructure for me and the agents.

### More machines, one window

herdr can combine local work and saved SSH machines in one window, with one list of all agents. After a restart, it restores the saved layout and can resume supported agent sessions.

[TODO: Yannik — do you use the remote or plugin features? Worth one or two sentences if yes]

## Why I call it the spiritual successor

tmux solved the problem of its time: keeping many terminal processes organized, persistent and reachable from the keyboard.

The problem has changed. The processes in my panes are no longer only shells and dev servers. They are agents doing real work, and they need my attention at unpredictable moments.

herdr keeps everything that made tmux great: prefix keys, panes, detach and reattach, a fast terminal-native tool. It then adds what the agentic workflow needs: awareness of agent state.

> The goal stays the same as it always was: stay in the zone, keep your hands on the keyboard, and let the tools tell you when something needs you.

## Final thought

More and more of the actual work is offloaded to AI and agents. It is tempting to conclude that the developer's own setup matters less now. If the agent writes the code, who cares how fast you move through your editor?

I think the opposite is true.

My day no longer looks like one editor and one task. It looks like several sessions at once: multiple agents in multiple repositories, each on its own git worktree, each needing a review, an answer or a nudge in the right direction at some point.

**That juggling consumes a lot of cognitive capacity.** Keeping track of which agent works on what, in which repository, on which branch, is real mental work. Every bit of friction in the tooling comes on top of it.

> The less I have to think about my tools, the more capacity I have left for steering the agents.

In my experience, a blazingly fast terminal setup without any mouse contact keeps me focused for longer sessions. I stay in the flow while switching between agents, worktrees and reviews. Over a day, that adds up to better performance and more outcome than I could generate otherwise.

Efficiency, focus and flow still matter, maybe more than ever. The work has changed. The need to stay in the zone has not.

Neovim for code, lazygit for git, and herdr to hold it all together and keep an eye on the agents.

Happy coding 😎
