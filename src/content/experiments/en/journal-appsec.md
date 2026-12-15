---
title: 'AppSec log'
code: EXP-011
summary: 'My progress in application security, documented as I go: web exploitation labs, scripts and notes, from penetration testing to code review.'
status: wip
stack: [Burp Suite, PortSwigger, OWASP Top 10, Python]
category: security
demo: none
order: 4
teaser: |
  phase 1  offensive web security     ← in progress
  phase 2  code review & APIs
  phase 3  DevSecOps
  phase 4  threat modeling & crypto
---

I have been building web applications for years; I am now learning to break them, then to secure them. This log follows that progression, step by step.

## The plan

1. **Offensive web security**: the OWASP Top 10 exploited by hand with Burp Suite, on the PortSwigger Web Security Academy labs.
2. **Secure code review and API security**: REST, GraphQL, authentication, authorization, JWT.
3. **DevSecOps**: Semgrep, ZAP, Trivy and Gitleaks in a CI pipeline, cloud security basics.
4. **Threat modeling and applied cryptography**: STRIDE, data flows, trust boundaries.

## Method

Every lab is redone a second time from scratch, without the solution, before it counts as learned. When an attack needs too many requests to be done by hand, like a blind SQL injection, I write the script that automates it.

Write-ups will be published on the [blog](/en/blog/) along the way.
