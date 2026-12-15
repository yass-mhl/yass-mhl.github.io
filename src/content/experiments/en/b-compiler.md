---
title: 'B → i386'
code: EXP-001
summary: 'A one-pass compiler for B — the ancestor of C — written in C with lex and yacc: it reads B and emits i386 assembly, with no syntax tree.'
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

B is the typeless language Ken Thompson and Dennis Ritchie built at Bell Labs in 1969: the direct ancestor of C. This project — the "B" assignment from the 42 curriculum, with **every bonus** — implements a full compiler for it. It reads B on standard input and writes **i386** assembly (GNU, Intel syntax) on standard output.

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

## One pass, no AST

The heart of the project is **syntax-directed translation**: there is no intermediate syntax tree. `yacc` emits the assembly **as it reads** the program, while it recognises the grammar. It is fast and compact, but it demands real discipline — everything happens in a single sweep, so forward and backward references (labels, `goto`, functions) have to be handled without ever backtracking.

1. **`lex`** splits the source into tokens.
2. **`yacc`** recognises the grammar, with B's exact precedence.
3. **Code generation** emits the matching i386 for each reduced rule.

## What trips you up coming from C

- **No types.** Every value is a 32-bit word — an integer, a pointer, a function or a label, depending on how you use it.
- **Compound assignment is written backwards:** `x =+ 1`, `x =<< 2`. So `x=-1` means `x = x - 1`.
- Variables are declared with `auto` (local) or `extrn` (global).
- A number starting with `0` is octal.

## What the compiler covers

**Mandatory part** (Thompson's _Users' Reference to B_, 1972): every operator with B's precedence (`?:`, `|`, `&`, comparisons, shifts, arithmetic, unary `- ! * &`, `++`/`--`, the 16 assignment operators, indexing, calls); `if`/`else`, `while`, `return`, blocks, `auto` (vectors included), `extrn`; global definitions (`n 42;`, `v[10];`, `t[] 1, 2, "str";`); character constants, escaped strings, octal; `argc`/`argv` on `main`; errors reported with a line number, **never a crash**.

**Bonus (all done):**

- **labels and `goto`** where labels are values: `p = here; goto p;`;
- **`switch` / `case`** with fall-through;
- **floating point** in the Thinkage B style (`#+ #- #* #/`, comparisons `#==`…, `#x` / `##x` to convert, literals `1.5`, `1e3`);
- **the standard library**: 29 functions from the manual (`printf`, `open`, `read`, `write`, `fork`, `execl`, `wait`, `ctime`…), **written in B**;
- **`for`**, **`break`**, **`continue`** and **`default`**.

## What it taught me

The full pipeline of a compiler — source, tokens, grammar, code generation — and what the "one pass" choice really costs. On the machine side: the i386 calling conventions, the stack, `enter`/`leave`, and producing assembly that actually assembles. On the method side: reading a historical specification and implementing it faithfully, down to the language's obscure corners.
