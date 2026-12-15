---
title: 'Sweep'
code: EXP-005
summary: 'A native SwiftUI Mac app to clean up, monitor memory and check the security of your Mac. Nothing is deleted without going through the Trash.'
status: stable
stack: [Swift, SwiftUI, macOS, Core Animation]
category: product
demo: none
order: 1
featured: true
og: og/sweep.jpg
cover:
  src: demos/sweep/memoire-cpu.webp
  alt: 'Sweep’s Memory & CPU module: memory in use, live CPU and idle open apps.'
---

Sweep is a Mac cleaner I wrote for my own use: a native app in Swift and SwiftUI that shows what clutters the disk and memory, then lets you decide. About 8,600 lines of Swift, seven modules. (The interface is in French.)

## What it does

- **Forgotten files**: every file in Downloads and on the Desktop gets a score from clues (installer of an app already installed, archive already extracted, duplicate detected by SHA-256, never opened according to Spotlight…). A quick-sort mode shows one card per file: ← keep, → trash, ⌘Z to undo.
- **System and dev tools**: caches, logs, DerivedData, simulators, npm/Yarn/Homebrew/Cargo caches, `node_modules` of inactive projects.
- **Uninstaller**: the real size of each app, leftovers in `~/Library` included, and traces of apps already deleted.
- **Memory & CPU**: live memory and CPU, apps grouped with their helper processes, idle open apps and broken background agents.
- **Explorer**: a sunburst map of the home folder to find what takes up space.
- **Docker**: stopped containers, dangling images, unused volumes and build cache.

## The security module

![Sweep’s security module: overview of macOS protections](/demos/sweep/securite.webp)

It reviews macOS protections (Gatekeeper, System Integrity Protection, FileVault, firewall, security updates, XProtect, management profiles), checks every app’s signature locally, lists browser and system extensions, and flags suspicious background tasks and known adware.

It is deliberately not an antivirus: XProtect already does that job. Sweep makes visible what macOS checks, and what deserves a second look.

## Careful by design

- **Everything goes to the Trash.** The only permanent deletions are Docker’s, which has no trash, and “Empty Trash”: both ask for confirmation.
- **System processes are locked**: you cannot quit something macOS needs by mistake.
- **A command-line mode** shows what the algorithm finds, with no UI and without deleting anything:

```sh
swift run Sweep --report ~/Downloads   # forgotten files and their score
swift run Sweep --apps                 # apps, their leftovers, orphaned leftovers
swift run Sweep --docker               # what Docker can free
```

- **A snapshot mode** captures every screen as PNG to check the rendering headlessly: the images on this page come from it.

The source code is private for now.
