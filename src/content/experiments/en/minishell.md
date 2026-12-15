---
title: 'minishell'
code: EXP-008
summary: 'A minimal Unix shell in C, modelled on bash: pipes, redirections, heredoc, environment variables, builtins and signals.'
status: stable
stack: [C, fork/execve, pipes, signals, readline]
category: systems
repo: https://github.com/yass-mhl/minishell
demo: cast
order: 6
teaser: |
  void	ft_signal(int sig)
  {
      g_exit_status += sig;
      if (sig == 2)
      {
          g_exit_status = 130;
          write(1, "\n", 1);
          rl_on_new_line();
          rl_replace_line("", 0);
          rl_redisplay();
      }
---

A command interpreter written in C that reproduces part of bash’s behaviour. A 42 project built in pair with [@iamgrg](https://github.com/iamgrg).

## What it handles

- **Execution** of commands by absolute or relative path or through `$PATH`, with history.
- **Pipes** `|` and **redirections** `<`, `>`, `>>`, plus **heredoc** `<<`.
- **Quotes**: `'` blocks every expansion, `"` all but `$`.
- **Environment variables**, `$VAR` and `$?`.
- **Builtins**: `echo -n`, `cd`, `pwd`, `export`, `unset`, `env`, `exit`.
- **Signals** as in bash: `Ctrl-C` shows a new prompt, `Ctrl-D` exits, `Ctrl-\` does nothing.

## The constraints

A single global variable allowed, reserved for signals, and no memory leaks. The `SIGINT` handler above is a good example: it updates the exit status (130, like bash) and redraws the prompt with readline.
