---
title: 'libasm'
code: EXP-009
summary: 'C standard library functions rewritten in x86-64 assembly: system calls, errno handling and memory allocation.'
status: stable
stack: [x86-64 asm, NASM, Linux syscalls]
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

Six functions of the C standard library rewritten in x86-64 assembly (NASM syntax, 64-bit ELF), callable from C like the originals.

## The functions

- `ft_strlen`, `ft_strcpy`, `ft_strcmp`: string handling, byte by byte.
- `ft_write`, `ft_read`: direct system calls.
- `ft_strdup`: length computation, a call to `malloc`, then a copy.

## errno, by hand

On Linux, a failing system call does not return -1: it returns the negated error code in `rax`. `ft_write` (above) takes that code, gets the address of `errno` through `__errno_location`, stores it there, then returns -1 like the real function. That is exactly the work the libc usually does out of sight.

```sh
make && make test && ./test
```
