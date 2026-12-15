---
title: 'Journal AppSec'
code: EXP-011
summary: 'Ma progression en sécurité applicative, documentée au fil de l’eau : labs d’exploitation web, scripts et notes, du test d’intrusion à la revue de code.'
status: wip
stack: [Burp Suite, PortSwigger, OWASP Top 10, Python]
category: security
demo: none
order: 4
teaser: |
  phase 1  sécurité web offensive     ← en cours
  phase 2  revue de code & API
  phase 3  DevSecOps
  phase 4  threat modeling & crypto
---

Je construis des applications web depuis des années ; j’apprends maintenant à les casser, puis à les sécuriser. Ce journal suit cette progression, étape par étape.

## Le plan

1. **Sécurité web offensive** : l’OWASP Top 10 exploité à la main avec Burp Suite, sur les labs de la PortSwigger Web Security Academy.
2. **Revue de code sécurité et sécurité des API** : REST, GraphQL, authentification, autorisation, JWT.
3. **DevSecOps** : Semgrep, ZAP, Trivy et Gitleaks dans un pipeline de CI, bases de la sécurité cloud.
4. **Threat modeling et cryptographie appliquée** : STRIDE, flux de données, frontières de confiance.

## Méthode

Chaque lab est refait une seconde fois à froid, sans la solution, avant d’être considéré comme acquis. Quand une attaque demande trop de requêtes pour être menée à la main, comme une injection SQL en aveugle, j’écris le script qui l’automatise.

Les comptes rendus seront publiés sur le [blog](/blog/) au fil des étapes.
