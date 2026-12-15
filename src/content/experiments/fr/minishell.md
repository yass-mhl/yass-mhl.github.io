---
title: 'minishell'
code: EXP-008
summary: 'Un shell Unix minimal en C, inspiré de bash : pipes, redirections, heredoc, variables d’environnement, builtins et signaux.'
status: stable
stack: [C, fork/execve, pipes, signaux, readline]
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

Un interpréteur de commandes écrit en C, qui reproduit une partie du comportement de bash. Projet de 42 réalisé en binôme avec [@iamgrg](https://github.com/iamgrg).

## Ce qu’il gère

- **Exécution** de commandes par chemin absolu, relatif ou via `$PATH`, avec historique.
- **Pipes** `|` et **redirections** `<`, `>`, `>>`, ainsi que le **heredoc** `<<`.
- **Quotes** : `'` bloque toute expansion, `"` toutes sauf `$`.
- **Variables d’environnement**, `$VAR` et `$?`.
- **Builtins** : `echo -n`, `cd`, `pwd`, `export`, `unset`, `env`, `exit`.
- **Signaux** comme dans bash : `Ctrl-C` affiche un nouveau prompt, `Ctrl-D` quitte, `Ctrl-\` ne fait rien.

## Les contraintes

Une seule variable globale autorisée, réservée aux signaux, et aucune fuite mémoire. Le gestionnaire de `SIGINT` ci-dessus en est un bon exemple : il met à jour le code de sortie (130, comme bash) et redessine le prompt avec readline.
