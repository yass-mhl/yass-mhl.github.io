---
title: 'dr-quine'
code: EXP-002
summary: 'Quines: programs that print their own source code without ever reading their file.'
status: wip
stack: [C, self-reference]
demo: quine
category: systems
order: 9
teaser: |
  $ ./quine > out.c
  $ diff quine.c out.c && echo identical
  identical
---

A quine is a program whose output is exactly its own source code. Opening the file is cheating: the program has to carry a description of itself and rebuild itself from it.

## The idea

The program is split in two: **data** (a string describing the code) and **code** that prints this data twice, once as code and once as a string, handling the escaping of quotes and newlines.

<!-- To be completed: the variants built, what made each one hard, an annotated excerpt. -->
