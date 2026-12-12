---
title: "Staying in the Zone: From tmux to herdr"
description: "Why a keyboard-only terminal setup with Neovim, lazygit and a multiplexer is still the best way to stay focused, and why herdr feels like tmux's spiritual successor in the age of agentic engineering"
date: 2026-12-11
readTime: 7 min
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

tmux is the foundation. One terminal, many sessions and panes, all reachable with a few keystrokes. Sessions separate projects, panes keep the editor and a shell side by side, and the work keeps running when I close the terminal. The terminal stops being a single window and becomes a workspace.

Inside that workspace, Neovim is the editor. I switched to it in 2023 because I was looking for a better developer experience, more coding speed and faster loading times. I tried the Vim extension for IntelliJ first, but IDEs like JetBrains or VS Code always felt a bit clunky and bloated to me. I wanted a tool that does what I need. Not more, not less. I never looked back.

A handful of plugins keep me focused: **Telescope** to find files, **Spectre** for project-wide search and replace, **Harpoon** to jump between the few files I am actually working on, and **Neo-tree** and **oil** for the file system.

**lazygit** and **lazydocker** are a shortcut away inside Neovim. Nowadays, agents do most of the git workflow. But it is still important to have a tool at hand that lets me work with git efficiently when I need to.

None of these tools is special on its own. Together, they share one idea: **everything is a keystroke away, and nothing asks you to leave the keyboard.**

## Then the agents arrived

Agentic coding changed the trajectory of software development. The work moved from pure creation to **revision, guidance and orchestration**. I spend less time typing code and more time reviewing what agents produce, steering them in the right direction and coordinating several of them at once.

I am not interested in how many agents I can run or how many tokens I burn. I am accountable for what gets merged, so I read it, I understand it, and I decide.

> A new way of working needs a setup that evolves alongside it.

On the terminal side, this means running several coding agents at once, each in its own pane, each working on a different task. tmux can run them. They are just processes in panes. But tmux does not know what an agent is. It cannot tell me:

- Which agent is still working
- Which one is blocked and waiting for my answer
- Which one finished ten minutes ago while I was looking at something else

So I end up cycling through panes to check on them. That is exactly the kind of context switch the setup was supposed to prevent.

I felt this the hard way. When I went all in on agentic engineering and started working in multiple repositories and git worktrees at the same time, the cognitive overload got so bad that I simply forgot about some sessions.

> **An agent had been waiting for my input for a long time, and I had no idea.**

Realizing that annoyed me a lot. And it made one thing clear: my tooling had not kept up with the way I work.

## herdr: a multiplexer for the agentic age

I have been following herdr since its first release in March 2026. In September 2026, I finally adapted my whole work environment around it.

herdr is a terminal multiplexer that runs in the terminal you already use. The difference to tmux: it understands agents.

### It feels like home

If you know tmux, herdr feels familiar right away. Panes, splits and keyboard navigation work the way you expect, and Neovim and lazygit run in herdr panes exactly as they did in tmux.

Like tmux, it keeps a server running in the background, so your terminals keep running when you close the client. For me, this is one of the most valuable features of any multiplexer: coming back to work resumes the whole workspace in an instant.

### It knows what your agents are doing

herdr marks every pane as **working**, **blocked** or **idle**. When an agent stops and needs an answer, herdr tells you.

I do not need to cycle through panes anymore. I keep working in my editor, and herdr shows me which agent needs me. **Full transparency about what every session is doing and which agent is waiting for instructions.** It is the orchestration cockpit that was missing from my workflow.

It works with almost any agent harness. herdr does not wrap or replace them. It owns their terminals.

### How I work with it

Every session has the same four panes in a grid:

- **The main agent**, working in the current git worktree
- **Neovim**, to read and review the code
- **A dev server**
- **A second agent** for work outside the current worktree, or for discussing an idea

I run this layout for multiple repositories at the same time. On a regular workday, that is around six projects in parallel and about 24 panes. Without a status for every pane, I could not keep track of that. When an agent is done, I get a notification and jump to its session. Then I provide context, delegate the next task, or check the output and the code in a Neovim split.

One workflow for every work stream and project, and one shortcut to switch between them.

### Plugins, remote access, and knowing when to stop

herdr can be extended with plugins, and I use a few for quality-of-life improvements.

It can also combine local work and saved SSH machines in one window, with one list of all agents. I have remote connect installed, but I deliberately do not use it much.

**Intense multi-session workflows are taxing on the brain, and I try hard to get real rest after my workday.** Checking on my agents over SSH in the evening would go against that intentional decision. Staying in the zone during the day only works if you also leave it at the end of the day.

## Why I call it the spiritual successor

tmux solved the problem of its time: keeping many terminal processes organized, persistent and reachable from the keyboard.

The problem has changed. The processes in my panes are no longer only shells and dev servers. They are agents doing real work, and they need my attention at unpredictable moments.

Could I have built something similar in tmux? I am sure I could. But herdr keeps the same workflow and similar key bindings, and adds what the agentic workflow needs: awareness of agent state. That made the switch a no-brainer. I would only invest in a custom tmux setup if herdr felt off from a UX perspective. It does not.

## Final thought

More and more of the actual work is offloaded to AI and agents. It is tempting to conclude that the developer's own setup matters less now. If the agent writes the code, who cares how fast you move through your editor?

I think the opposite is true.

My day no longer looks like one editor and one task. It looks like several sessions at once: multiple agents in multiple repositories, each on its own git worktree, each needing a review, an answer or a nudge in the right direction at some point. That is the price of the multiplied output everyone is chasing.

**That juggling consumes a lot of cognitive capacity.** Keeping track of which agent works on what, in which repository, on which branch, is real mental work. Every bit of friction in the tooling comes on top of it.

> The less I have to think about my tools, the more capacity I have left for steering the agents.

In my experience, a fast terminal setup without any mouse contact keeps me focused for longer sessions. I stay in the flow while switching between agents, worktrees and reviews. Over a day, I get more done than I could otherwise.

**Efficiency, focus and flow still matter, maybe more than ever. The work has changed. The need to stay in the zone has not.**

Happy coding 😎
