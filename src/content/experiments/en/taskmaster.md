---
title: 'Taskmaster'
code: EXP-003
summary: 'A process supervisor: configuration, signals, automatic restarts and a control shell.'
status: wip
stack: [processes, signals, Unix]
demo: cast
category: systems
order: 8
teaser: |
  config ──▶ spawn ──▶ RUNNING
                ▲            │
                │  restart   │ SIGCHLD
                └────────────┘ exit ≠ 0
---

Taskmaster starts programs described in a configuration file, watches them and restarts them when they die. A control shell lets you start, stop or restart them by hand.

## What it handles

- **Configuration**: which programs to run, how many instances, restart policy.
- **Signals**: clean shutdown of supervised processes.
- **Restarts**: automatic restart according to the chosen policy.
- **Control shell**: interactive commands to drive the processes.

<!-- To be completed: architecture, edge cases (zombies, config reload…), lessons learned. -->
