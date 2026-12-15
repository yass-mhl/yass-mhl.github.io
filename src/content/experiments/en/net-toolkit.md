---
title: 'Low-level network toolkit'
code: EXP-004
summary: 'ft_ping, ft_traceroute and ft_nmap: network tools rewritten close to the packets, with raw sockets and ICMP.'
status: wip
stack: [C, raw sockets, ICMP, TCP/IP]
demo: cast
category: systems
order: 10
teaser: |
  0        8        16                31
  ┌────────┬────────┬─────────────────┐
  │ type 8 │ code 0 │    checksum     │
  ├────────┴────────┼─────────────────┤
  │   identifier    │    sequence     │
  ├─────────────────┴─────────────────┤
  │            payload …              │
  └───────────────────────────────────┘
---

Three classic network tools, rewritten in C on top of raw sockets: you build and parse the packets yourself instead of letting the OS do it.

## The tools

- **ft_ping**: sends ICMP Echo requests and measures round-trip times.
- **ft_traceroute**: discovers the path to a host by playing with packet TTLs.
- **ft_nmap**: scans the ports of a host.

> The demos on this page are recorded sessions replayed in the browser: no network traffic is sent from your machine. Scans were only run against hosts I was authorised to scan.

<!-- To be completed: IP/ICMP header layout, timeout handling, scan types, lessons learned. -->
