---
title: 'Faire tourner le parseur de minishell dans le navigateur'
description: 'Un shell ne peut pas tourner dans une page web. Son parseur, si : compiler du C en WebAssembly avec Emscripten, et ce qu’il a fallu laisser de côté.'
date: 2026-12-15
tags: [c, webassembly, unix]
---

[minishell](/lab/minishell/) est un petit shell en C, inspiré de bash, réalisé en binôme à 42. Pour ce site, je voulais une démo où l’on peut **taper soi-même**, sans que ce soit une imitation en JavaScript. Le problème : un navigateur ne peut pas faire tourner un shell.

## Ce que le navigateur ne sait pas faire

Exécuter `ls | wc -l`, c’est créer un tube (`pipe`), dupliquer des descripteurs de fichiers (`dup2`), créer deux processus (`fork`) et remplacer leur programme par `/bin/ls` et `/usr/bin/wc` (`execve`). Le navigateur n’a ni processus, ni binaires à lancer, ni système de fichiers réel. Et WebAssembly ne fournit aucun de ces appels système.

Mais avant d’exécuter quoi que ce soit, un shell **lit** la ligne : il la découpe en commandes séparées par des `|`, puis en mots, gère les quotes, remplace les `$VARIABLES` et repère les redirections. Cette partie-là n’est que de la manipulation de chaînes. Elle peut tourner n’importe où.

## Isoler le parsing

Dans minishell, la boucle principale enchaîne deux étapes :

```c
cmds = ft_parse_line(str);       // découpe sur les | (hors quotes)
if (cmds && ft_tokenise(cmds))   // mots, types, expansions, quotes
    g_exit_status = ft_execution(cmds);
```

L’idée était de compiler tout ce qui se trouve avant `ft_execution`, et rien d’autre. Concrètement, un script de build ne garde que les fichiers du dossier `parse/` (sans le heredoc, qui lit l’entrée standard), la gestion de l’environnement et la `libft`.

Deux détails ont suffi à le faire compiler :

- **readline** n’existe pas en WebAssembly. Le parsing ne l’appelle pas, mais les fichiers incluent `minishell.h`, qui inclut `<readline/readline.h>`. Deux en-têtes vides placés en tête du chemin d’inclusion règlent la question.
- **L’environnement** : le shell initialise ses variables à partir de `envp`. Le point d’entrée de la démo lui passe un environnement fictif (`USER=visiteur`, `HOME=/home/visiteur`…), pour que les expansions aient quelque chose à remplacer sans rien révéler de réel.

## Le point d’entrée

Un petit fichier C, propre à la démo, appelle les vraies fonctions du projet et sérialise le résultat en JSON :

```c
const char *demo_parse(const char *line)
{
    cmds = ft_parse_line(ft_strdup(line)); // le parseur libère sa chaîne
    ok = cmds && ft_tokenise(cmds);
    /* … pour chaque commande : tokens + type, puis argv … */
}
```

La compilation se fait avec [Emscripten](https://emscripten.org) :

```sh
emcc -O2 $SOURCES demo.c \
  -sMODULARIZE -sEXPORT_NAME=createMinishellParser \
  -sEXPORTED_FUNCTIONS=_demo_init,_demo_parse \
  -sEXPORTED_RUNTIME_METHODS=ccall
```

Résultat : un fichier `.wasm` de 30 Ko et une dizaine de Ko de JavaScript pour le charger. La page appelle `demo_parse` à chaque frappe et affiche les tokens et leur type : `ARG`, `FILE_OUT`, `HERE_DOC`, `LIMITOR`… Les messages d’erreur du parseur (une quote non fermée, un `|` sans commande) sont récupérés depuis la sortie standard et affichés tels quels.

## Ce que j’en retiens

- **Séparer la lecture de l’exécution** n’est pas qu’une affaire de propreté : c’est ce qui a permis de réutiliser le parseur tel quel, dans un environnement pour lequel il n’a jamais été prévu.
- Les fichiers compilés sont versionnés avec le site : la CI n’a pas besoin d’Emscripten, et la démo ne change que si le parsing du projet change.
- C’est aussi un outil de test pratique : voir instantanément les tokens d’une ligne compliquée en dit long sur les cas limites d’un parseur.

La démo est sur la [page du projet](/lab/minishell/), juste sous une vraie session enregistrée du shell.
