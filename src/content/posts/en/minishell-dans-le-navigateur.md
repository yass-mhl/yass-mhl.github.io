---
title: 'Running the minishell parser in the browser'
description: 'A shell cannot run in a web page. Its parser can: compiling C to WebAssembly with Emscripten, and what had to be left out.'
date: 2026-12-15
tags: [c, webassembly, unix]
---

[minishell](/en/lab/minishell/) is a small shell written in C, modelled on bash, built as a pair at 42. For this site, I wanted a demo where visitors can **type themselves**, without it being a JavaScript imitation. The catch: a browser cannot run a shell.

## What the browser cannot do

Running `ls | wc -l` means creating a pipe (`pipe`), duplicating file descriptors (`dup2`), creating two processes (`fork`) and replacing their program with `/bin/ls` and `/usr/bin/wc` (`execve`). The browser has no processes, no binaries to launch, no real file system. And WebAssembly provides none of these system calls.

But before running anything, a shell **reads** the line: it splits it into commands separated by `|`, then into words, handles quotes, replaces `$VARIABLES` and spots redirections. That part is nothing but string manipulation. It can run anywhere.

## Isolating the parser

In minishell, the main loop chains two stages:

```c
cmds = ft_parse_line(str);       // split on | (outside quotes)
if (cmds && ft_tokenise(cmds))   // words, types, expansions, quotes
    g_exit_status = ft_execution(cmds);
```

The idea was to compile everything that comes before `ft_execution`, and nothing else. In practice, a build script keeps only the files from the `parse/` folder (without the heredoc, which reads standard input), the environment handling and `libft`.

Two details were enough to get it compiling:

- **readline** does not exist in WebAssembly. The parser never calls it, but the files include `minishell.h`, which includes `<readline/readline.h>`. Two empty headers placed first on the include path settle it.
- **The environment**: the shell initialises its variables from `envp`. The demo’s entry point passes it a fake environment (`USER=visiteur`, `HOME=/home/visiteur`…), so expansions have something to substitute without revealing anything real.

## The entry point

A small C file, specific to the demo, calls the project’s real functions and serialises the result as JSON:

```c
const char *demo_parse(const char *line)
{
    cmds = ft_parse_line(ft_strdup(line)); // the parser frees its string
    ok = cmds && ft_tokenise(cmds);
    /* … for each command: tokens + type, then argv … */
}
```

Compilation is done with [Emscripten](https://emscripten.org):

```sh
emcc -O2 $SOURCES demo.c \
  -sMODULARIZE -sEXPORT_NAME=createMinishellParser \
  -sEXPORTED_FUNCTIONS=_demo_init,_demo_parse \
  -sEXPORTED_RUNTIME_METHODS=ccall
```

The result: a 30 KB `.wasm` file and about ten KB of JavaScript to load it. The page calls `demo_parse` on every keystroke and shows the tokens and their type: `ARG`, `FILE_OUT`, `HERE_DOC`, `LIMITOR`… The parser’s error messages (an unclosed quote, a `|` with no command) are captured from standard output and displayed as they are.

## What I take from it

- **Separating reading from execution** is not just about tidiness: it is what made it possible to reuse the parser as-is, in an environment it was never designed for.
- The compiled files are versioned with the site: CI does not need Emscripten, and the demo only changes if the project’s parsing changes.
- It is also a handy testing tool: seeing the tokens of a tricky line instantly says a lot about a parser’s edge cases.

The demo is on the [project page](/en/lab/minishell/), right under a real recorded session of the shell.
