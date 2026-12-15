---
title: 'B → i386'
code: EXP-001
summary: 'A compiler for the B language, written in C with lex and yacc, that emits i386 assembly.'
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

B is the direct ancestor of C: a typeless language where every value is a machine word. This project implements a compiler for it, from lexical analysis down to i386 assembly.

## Pipeline

1. **Lexing**: `lex` splits the source into tokens.
2. **Parsing**: `yacc` recognises the grammar and builds the program representation.
3. **Code generation**: the compiler emits the matching i386 assembly.

<!-- To be completed: design choices, a B snippet with its generated assembly, lessons learned. -->
