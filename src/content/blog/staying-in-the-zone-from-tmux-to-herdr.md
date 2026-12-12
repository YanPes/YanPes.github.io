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

Since 2023, I have been working with Neovim and tmux, with lazygit joining them along the way. Together they have been the core of how I work every day. With coding agents now a big part of my daily work, the multiplexer in the middle has changed. I think herdr is the spiritual successor of tmux, and this article explains why.

## The classic: tmux, Neovim and lazygit

### tmux holds everything together

tmux is the foundation. One terminal, many sessions, windows and panes, all reachable with a prefix key and a few keystrokes.

- **Sessions** separate projects. Switching from one codebase to another is a key press, not a search through open windows.
- **Panes** keep the editor, a shell and a test runner side by side.
- **Detach and reattach** means the work keeps running. Close the terminal, come back later, and everything is where you left it, even over SSH.

The terminal stops being a single window and becomes a workspace.

### Neovim is where the code happens

I switched to Neovim in 2023 because I was looking for a better developer experience, more coding speed and faster loading times. I tried the Vim extension for IntelliJ first. But IDEs like JetBrains or VS Code always felt a bit clunky and bloated to me. I wanted a tool that does what I need. Not more, not less.

I never looked back.

Inside that workspace, Neovim is the editor. Motions, text objects and macros turn editing into a language: you describe what you want to change instead of clicking and dragging until the selection looks right.

Once it is in your muscle memory, you stop thinking about the editor. You think about the code.

My setup is built around a handful of tools that keep me focused and in the zone:

- **Telescope** to find files and search the codebase
- **Spectre** for search and replace across the project
- **Harpoon** to jump between the few files I am actually working on
- **Neo-tree** and **oil** to navigate and edit the file system
- **lazygit** and **lazydocker** for git and containers, each a shortcut away without leaving the editor

### lazygit makes git fast

lazygit fills the last gap. Staging single hunks, committing, rebasing, resolving conflicts: all in a fast terminal UI, all with the keyboard. I open it with a shortcut right from Neovim, and it disappears again when I am done.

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

I felt this the hard way. When I went all in on agentic engineering and started working in multiple repositories and git worktrees at the same time, the cognitive overload got so bad that I simply forgot about some sessions. An agent had been waiting for my input for a long time, and I had no idea. Realizing that annoyed me a lot.

## herdr: a multiplexer for the agentic age

I have been following herdr since its first release in March 2026. In September 2026, I finally adapted my whole work environment around it.

herdr calls itself "the runtime your coding agents live on." It is a terminal multiplexer, written in Rust as a single binary, that runs in the terminal you already use. And it understands agents.

### It feels like home

If you know tmux, herdr feels familiar. It uses tmux-style prefix keys, panes and splits. `ctrl+b q` detaches, `herdr` reattaches. Like tmux, a background server keeps your terminals running when you close the client or lose the SSH connection.

The keyboard workflow does not change. Neovim and lazygit run in herdr panes exactly as they did in tmux. herdr also supports the mouse, but nothing forces you to use it.

### It knows what your agents are doing

This is the real difference. herdr marks every pane as **working**, **blocked** or **idle**. When an agent stops and needs an answer, herdr tells you.

I do not need to cycle through panes anymore. I keep working in my editor, and herdr shows me which agent needs me. **Full transparency about what every session is doing and which agent is waiting for instructions.** For me, that is an incredible game changer.

It works with the agents you already use, such as Claude Code, Codex, Cursor and OpenCode. herdr does not wrap or replace them. It owns their terminals.

### Agents can use it too

herdr is agent-native. Agents can drive it through its CLI and socket API: spawn panes, prompt each other and wait until another agent is actually blocked. The multiplexer stops being only my tool and becomes shared infrastructure for me and the agents.

### Plugins, remote access, and knowing when to stop

herdr can be extended with plugins, and I use a few for quality-of-life improvements. After a restart, it restores the saved layout and can resume supported agent sessions.

It can also combine local work and saved SSH machines in one window, with one list of all agents. I have remote connect installed, but I deliberately do not use it much. Intense multi-session workflows are taxing on the brain, and I try hard to get real rest after my workday. Checking on my agents over SSH in the evening would go against that intentional decision.

> Staying in the zone during the day only works if you also leave it at the end of the day.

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
