---
title: 'libasm'
code: EXP-009
summary: 'Des fonctions de la libc réécrites en assembleur x86-64 : appels système, gestion de errno et allocation mémoire.'
status: stable
stack: [asm x86-64, NASM, syscalls Linux]
category: systems
repo: https://github.com/yass-mhl/libasm
demo: none
order: 7
teaser: |
  _ft_write:
      mov rax, 1          ; sys_write syscall number
      syscall
      cmp rax, 0
      jge .success
      neg rax             ; -errno → errno
      mov rdi, rax
      call __errno_location
      mov [rax], edi
      mov rax, -1
      ret
---

Six fonctions de la bibliothèque C standard réécrites en assembleur x86-64 (syntaxe NASM, format ELF 64 bits), appelables depuis du C comme les originales.

## Les fonctions

- `ft_strlen`, `ft_strcpy`, `ft_strcmp` : manipulation de chaînes, octet par octet.
- `ft_write`, `ft_read` : appels système directs.
- `ft_strdup` : calcul de la longueur, appel à `malloc`, puis copie.

## errno, à la main

Sous Linux, un appel système qui échoue ne renvoie pas -1 : il renvoie l’opposé du code d’erreur dans `rax`. `ft_write` (ci-dessus) récupère ce code, obtient l’adresse de `errno` via `__errno_location`, l’y écrit, puis renvoie -1 comme la vraie fonction. C’est exactement le travail que la libc fait d’habitude sans qu’on le voie.

```sh
make && make test && ./test
```
