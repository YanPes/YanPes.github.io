---
title: "Secpi: Building a Zero Trust Harness for Coding Agents"
description: "How I built Secpi, a sandboxed agent harness on top of pi, to bring coding agents into a zero trust environment for safety-critical electric automation products"
date: 2026-12-18
readTime: x min
tags:
  - Agentic Engineering
  - Security
  - Zero Trust
  - Tooling
draft: true
---

## Introduction

Coding agents are only as safe as the environment they run in.

For most projects, a careful look at what the agent does is good enough. For safety-critical and high-value projects, it is not. At [TODO: Yannik — company name, or how you want to refer to it], we build electric automation products, and some of them [TODO: Yannik — one sentence on what is at stake, e.g. where the products run and what a failure means]. For that kind of work, we need a high security standard for how we operate, and our company runs a zero trust security environment to enforce it.

Agents did not fit into that picture out of the box. So I built a harness that does: **Secpi**, a sandboxed wrapper around the pi harness.

This article explains why we needed it, why I built it on pi, and how its guardrails work.

> [TODO: Yannik — I do not have access to the Secpi repo right now. Implementation details, configuration examples and concrete numbers still need to be added in the marked sections below.]

## Why agents and zero trust collide

Zero trust means nothing is trusted by default: [TODO: Yannik — one or two sentences on how zero trust is applied at your company, in your words].

A coding agent is the opposite of that by design. It reads files, runs commands, installs packages and talks to the network, and it decides on its own what to do next. That is exactly what makes it useful, and exactly what a zero trust environment does not allow without control.

[TODO: Yannik — what was the trigger? Was there a concrete situation, a security review or a policy that made it clear the off-the-shelf harnesses would not work for you?]

For the safety and high-value projects, the question was not whether agents are allowed. It was:

> **How do we give agents enough freedom to be useful, without ever trusting them?**

## Why I built Secpi on pi

I did not want to build a harness from scratch. I wanted a foundation I could shape to our needs, and pi turned out to be the best fit for four reasons.

### High customizability

Every company has its own rules, and ours are stricter than most. pi lets me adapt the harness to those rules instead of working around them.

[TODO: Yannik — an example of something you could customize in pi that you could not in other harnesses]

### Barebone by design

pi reduces bloat. It gives the agent access to tools and keeps everything else quite barebone.

For a security-focused setup, that matters a lot: every feature I do not need is a feature I do not have to audit. A small core is easier to reason about, and easier to lock down.

### Low-level extensions and plugins

This is the main reason. pi offers low-level possibilities to create extensions and plugins, and that let me build the harness that fits our special company needs best, instead of the one that fits everyone a little.

[TODO: Yannik — which pi extension points does Secpi use, e.g. tool hooks, custom tools, lifecycle events?]

### A great company and a strong open source community

[TODO: Yannik — name of the company behind pi] is an amazing company to build on, and pi has a strong open source community around it. For a tool that sits at the center of our security setup, I want to know that it is actively maintained and that I can read and understand every line of it.

[TODO: Yannik — anything specific about the community or the company that convinced you, e.g. responsiveness, contributions you made]

## How Secpi keeps agents in check

Secpi wraps pi with four layers of guardrails. Each layer covers what the others cannot, so no single layer has to be perfect.

### Behavioral guardrails

The first layer shapes what the agent tries to do in the first place: [TODO: Yannik — how the behavioral guardrails work, e.g. rules, policies, approval flows, blocked actions].

Behavioral guardrails are important, but they are not enough on their own. An agent can misunderstand a rule or be steered by a malicious input, so they always need a hard boundary behind them.

### File system guardrails

The second layer controls what the agent can read and write: [TODO: Yannik — how file system access is scoped, e.g. which paths are allowed, read-only vs. writable, how secrets are kept out].

### Network guardrails

The third layer controls where the agent can connect: [TODO: Yannik — how network access is restricted, e.g. allowlists, internal registries, no outbound access by default].

### Hard OS restrictions

The last layer is a hard cut at the operating system level: [TODO: Yannik — which OS mechanisms Secpi uses and what they enforce].

This is the layer that matters most when everything else fails. Whatever the agent decides, and whatever the harness gets wrong, the operating system does not let it cross the line.

> **Every layer assumes the one above it has already failed.**

## Working with Secpi day to day

[TODO: Yannik — how the developer experience looks: how a developer starts a session, what they notice of the guardrails, what happens when an agent hits a restriction]

[TODO: Yannik — who uses Secpi today and on which kinds of projects]

[TODO: Yannik — results or lessons learned, only if you have real ones to share]

## Final thought

Zero trust and coding agents look like a contradiction at first. One trusts nothing, the other needs a lot of freedom to be useful.

Secpi is my answer to that contradiction. Instead of choosing between security and productivity, it gives agents a safe environment to work in, with guardrails tailored to how our company operates.

**For safety-critical work, the harness is not a detail. It is part of the product's security.**

Happy coding 😎
