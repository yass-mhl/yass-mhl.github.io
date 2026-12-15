---
title: 'B → i386'
code: EXP-001
summary: 'Un compilateur une passe du langage B — l’ancêtre du C — écrit en C avec lex et yacc : il lit du B et écrit de l’assembleur i386, sans arbre syntaxique.'
status: stable
stack: [C, lex, yacc, asm i386]
repo: https://github.com/yass-mhl/b-compiler
demo: none
category: systems
order: 5
teaser: |
  main() {
    auto i;
    i = 0;
    while (i < 10)
      i = i + 1;
    return (i);
  }
          │ lex → yacc → codegen
          ▼
  main.s  (i386)
---

B est le langage typeless que Ken Thompson et Dennis Ritchie ont écrit aux Bell Labs en 1969 : l’ancêtre direct du C. Ce projet — le sujet « B » du cursus 42, avec **tous les bonus** — en implémente un compilateur complet. Il lit du B sur l’entrée standard et écrit de l’assembleur **i386** (GNU, syntaxe Intel) sur la sortie.

```sh
$ echo 'main() { return (42); }' | ./B
.intel_syntax noprefix
.text
.globl "main"
"main":
    enter 0, 0
    mov eax, 42
    leave
    ret
```

## Une passe, sans AST

Le cœur du projet est une **traduction dirigée par la syntaxe** : il n’y a pas d’arbre syntaxique intermédiaire. `yacc` émet l’assembleur **au fil de la lecture** du programme, à mesure qu’il reconnaît la grammaire. C’est rapide et compact, mais ça impose une vraie discipline — tout se joue en un seul parcours, donc il faut gérer les références avant/arrière (labels, `goto`, fonctions) sans jamais revenir en arrière.

1. **`lex`** découpe la source en tokens.
2. **`yacc`** reconnaît la grammaire, avec la précédence exacte de B.
3. La **génération de code** émet l’i386 correspondant à chaque règle réduite.

## B, ce qui déroute quand on vient du C

- **Pas de types.** Toute valeur est un mot de 32 bits — entier, pointeur, fonction ou label selon l’usage qu’on en fait.
- **Les affectations composées s’écrivent à l’envers :** `x =+ 1`, `x =<< 2`. Donc `x=-1` veut dire `x = x - 1`.
- Les variables se déclarent avec `auto` (locale) ou `extrn` (globale).
- Un nombre qui commence par `0` est en octal.

## Ce que le compilateur couvre

**Partie obligatoire** (le mémo de Thompson, _Users’ Reference to B_, 1972) : tous les opérateurs avec la précédence de B (`?:`, `|`, `&`, comparaisons, décalages, arithmétique, unaires `- ! * &`, `++`/`--`, les 16 opérateurs d’affectation, indexation, appels) ; `if`/`else`, `while`, `return`, blocs, `auto` (vecteurs compris), `extrn` ; définitions globales (`n 42;`, `v[10];`, `t[] 1, 2, "str";`) ; constantes caractères, chaînes échappées, octal ; `argc`/`argv` sur `main` ; erreurs reportées avec un numéro de ligne, **jamais de crash**.

**Bonus (tous faits) :**

- **labels et `goto`** où les labels sont des valeurs : `p = ici; goto p;` ;
- **`switch` / `case`** avec fall-through ;
- **virgule flottante** façon Thinkage B (`#+ #- #* #/`, comparaisons `#==`…, `#x` / `##x` pour convertir, littéraux `1.5`, `1e3`) ;
- **la bibliothèque standard** : 29 fonctions du manuel (`printf`, `open`, `read`, `write`, `fork`, `execl`, `wait`, `ctime`…), **écrites en B** ;
- **`for`**, **`break`**, **`continue`** et **`default`**.

## Ce que ça m’a appris

La chaîne complète d’un compilateur — source, tokens, grammaire, génération de code — et ce que coûte vraiment le choix « une passe ». Côté machine : les conventions d’appel i386, la pile, `enter`/`leave`, et produire un assembleur correct et assemblable. Côté méthode : lire une spécification historique et l’implémenter fidèlement, jusqu’aux coins obscurs du langage.
