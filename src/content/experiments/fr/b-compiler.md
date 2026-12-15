---
title: 'B → i386'
code: EXP-001
summary: 'Un compilateur du langage B, écrit en C avec lex et yacc, qui génère de l’assembleur i386.'
status: wip
stack: [C, lex, yacc, asm i386]
demo: wasm
category: systems
order: 5
featured: true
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

B est l’ancêtre direct du C : un langage sans types, où toute valeur est un mot machine. Ce projet en implémente un compilateur, de l’analyse lexicale jusqu’à l’assembleur i386.

## Pipeline

1. **Analyse lexicale** : `lex` découpe la source en tokens.
2. **Analyse syntaxique** : `yacc` reconnaît la grammaire et construit la représentation du programme.
3. **Génération de code** : le compilateur émet l’assembleur i386 correspondant.

<!--
  À compléter :
  - choix de conception (représentation intermédiaire, gestion de la pile, conventions d'appel)
  - un exemple de code B et l'assembleur produit
  - ce que le projet t'a appris
-->
