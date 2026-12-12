---
title: "Staying in the Zone with Coding Agents: From tmux to herdr"
description: "Why a keyboard-only terminal setup with Neovim, lazygit and a multiplexer is still the best way to stay focused, and why herdr feels like tmux's spiritual successor in the age of agentic engineering"
date: 2026-12-11
readTime: 6 min
tags:
  - Developer Experience
  - Agentic Engineering
  - Tooling
  - Terminal
  - Workflow
draft: false
---

## Introduction

Every time I reach for the mouse, I lose a little bit of focus.

A single click does not sound like much, but every switch between keyboard and mouse is a small interruption like a notification. Enough of them, and the flow is gone.

My setup is simple: **keyboard only. No mouse for code, text, version control, agents, the browser, the shell or anything else where possible.**

Since 2023, I have been working with Neovim and tmux, with lazygit joining them along the way. Together they have been the core of how I work every day. Now that coding agents are a big part of my daily work, the multiplexer in the middle has changed. I think herdr is the spiritual successor of tmux, and this article explains why.

## The classic setup keeps everything a keystroke away

tmux is the foundation. One terminal, many sessions and panes, all reachable with a few keystrokes. Sessions separate projects, panes keep the editor and a shell side by side, and the work keeps running when I close the terminal.

Inside that workspace, Neovim is the editor. I switched to it in 2023 because I was looking for a better developer experience: better ergonomics for writing code and faster loading times. I tried the Vim extension for IntelliJ first, but IDEs like JetBrains or VS Code always felt a bit clunky and bloated to me. I wanted a tool that does what I need and nothing more.

There was a second reason: I wanted to understand what an editor is built on. Language servers, syntax trees, parsers: the parts that make a code editor feel like black magic. So I wrote my own Neovim config instead of using a preconfigured distribution. Along the way, I learned a lot about how an editor actually works. I never looked back.

A handful of plugins keep me focused: Telescope to find files, Spectre for project-wide search and replace, Harpoon to jump between the few files I am actually working on, and the snacks.nvim explorer and oil for the file system.

lazygit and lazydocker are a shortcut away inside Neovim. Nowadays, agents do most of the git workflow, but I still want a tool at hand that lets me work with git efficiently when I need to.

What these tools have in common:

> **Everything is a keystroke away**, so my hands never have to leave the keyboard.

## tmux doesn't know what an agent is

Agentic coding changed the trajectory of software development. The work moved from pure creation to orchestration: I spend less time typing code and more time reviewing what agents produce, steering them in the right direction and coordinating several of them at once.

I am not interested in how many agents I can run or how many tokens I burn. I am accountable for what gets merged, so I read it, I understand it, and I decide.

My setup had to change with that. On the terminal side, it means running several coding agents at once, each in its own pane. tmux can run them, but it does not know what an agent is. It cannot tell me which one is working, which one is blocked and which one finished some time ago. So I end up cycling through panes to check on them: exactly the kind of context switch the setup was supposed to prevent.

I learned this the hard way. When I went all in on agentic engineering and started working in multiple repositories and git worktrees at the same time, the cognitive overload got so bad that I simply forgot about some sessions.

> An agent had been waiting for my input for about 15 minutes, and **I had no idea**.

Realizing that annoyed me a lot, because it meant my tooling had not kept up with the way I work.

## herdr knows which agent needs you

I have been following herdr since its first release in March 2026. In September 2026, I finally adapted my whole work environment around it.

herdr is a terminal multiplexer that runs in the terminal you already use. The difference from tmux: it understands agents.

### It feels like home

If you know tmux, herdr feels familiar right away. Panes, splits and keyboard navigation work the way you expect, and Neovim and lazygit run in herdr panes exactly as they did in tmux.

Like tmux, it keeps a server running in the background, so your terminals keep running when you close the client. For me, that is one of the most important features of any multiplexer: when I come back to work, the whole workspace is there in an instant.

### It knows what your agents are doing

herdr marks every agent pane as **working**, **blocked**, **done** or **idle**. When an agent stops and needs an answer, herdr tells you.

I do not need to cycle through panes anymore. I keep working in my editor, and herdr shows me which agent needs me. I can see what every session is doing and which agent is waiting for instructions, which is the orchestration cockpit that was missing from my workflow.

It works with almost any agent harness. herdr does not wrap or replace them; it owns their terminals.

### How I work with it

Every session has the same four panes in a grid:

- The main agent, working in the current git worktree
- Neovim, to read and review the code or make manual edits
- A dev server
- A second agent for work outside the current worktree, or for discussing an idea

I run this layout for multiple repositories at the same time. On a regular workday, that is around six projects in parallel and about 24 panes. Without a status for every pane, I could not keep track of that. When an agent is done, I get a notification and jump to its session. Then I provide context, delegate the next task, or check the output and the code in a Neovim split.

This is what I enjoy most about my setup: one workflow for every work stream and project, and one shortcut to switch between them.

### Plugins, remote access, and knowing when to stop

herdr can be extended with plugins, and I use a few for quality-of-life improvements.

It can also combine local work and saved SSH machines in one window, with one list of all agents. I have remote connect installed, but I deliberately do not use it much.

Intense multi-session workflows are taxing on the brain, and I try hard to get real rest after my workday. Checking on my agents over SSH in the evening would go against that decision.

> Staying in the zone during the day only works if I also **leave it at the end of the day** to recharge and unwind.

## herdr is tmux's spiritual successor

tmux solved the problem of its time: keeping many terminal processes organized, persistent and reachable from the keyboard.

Could I have built something similar in tmux? I am sure I could. But herdr keeps the same workflow and similar key bindings, and adds what the agentic workflow needs: awareness of agent state. That made the switch a no-brainer. I would only invest in a custom tmux setup if herdr felt off from a UX perspective, and it does not.

## Final thought

More and more of the actual work is offloaded to AI and agents. It is tempting to conclude that the developer's own setup matters less now. If the agent writes the code, who cares how fast you move through your editor?

I think the opposite is true.

My day no longer looks like one editor and one task. It looks like six projects and 24 panes, each agent needing a review, an answer or a nudge in the right direction at some point. That is the price of the multiplied output everyone is chasing.

That juggling consumes a lot of cognitive capacity. Keeping track of which agent works on what, in which repository, on which branch, is real mental work, and every bit of friction in the tooling comes on top of it.

> The less I have to think about my tools, the more capacity I have left for steering the agents.

In my experience, a fast terminal setup without any mouse contact keeps me focused for longer. I stay in the flow while switching between agents, worktrees and reviews, and over a day I get more done than I could otherwise.

**The work has changed, but staying in the zone matters as much as it ever did, maybe more.**

Happy coding 😎
