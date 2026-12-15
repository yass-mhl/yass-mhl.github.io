---
title: 'Blind SQL injection : un extracteur par dichotomie en Python'
description: 'Une injection SQL blind ne renvoie aucune donnée visible. L’oracle booléen, l’extraction par dichotomie en Python, et le défaut de robustesse caché dans mon script.'
date: 2026-12-15
tags: [securite, sql-injection, python]
---

## L’injection qui ne montre rien

Le lab vient de la PortSwigger Web Security Academy. Un environnement d’entraînement, légal, prévu pour ça. L’application pose un cookie `TrackingId`. Ce cookie part dans une requête SQL côté serveur. La page ne renvoie jamais le résultat de cette requête. Elle affiche seulement un message, `Welcome back!`, quand la requête réussit.

C’est une injection SQL dite blind (« à l’aveugle »). Je n’ai aucune donnée à l’écran. J’ai un signal binaire : le message est là, ou il ne l’est pas. Tout le jeu consiste à transformer ce signal en canal d’extraction.

## Poser l’oracle avant de chasser

Un oracle, ici, c’est une question fermée que je pose à la base via l’injection. La réponse me revient sous forme de présence ou d’absence du message.

Avant d’extraire quoi que ce soit, je vérifie que l’oracle répond correctement dans les deux sens.

```python
def check(condition):
    payload = f"{TRACKING_ID}' AND ({condition})--"
    response = session.get(URL, cookies={"TrackingId": payload}, timeout=15)
    response.raise_for_status()
    return "Welcome back!" in response.text
```

```python
if not check("1=1") or check("1=2"):
    raise RuntimeError("Oracle invalide : verifie l'URL et le TrackingId.")
```

`1=1` doit renvoyer vrai. `1=2` doit renvoyer faux. Si les deux renvoient la même chose, mon oracle est cassé et chaque caractère extrait ensuite serait faux. Ce contrôle écarte le faux négatif silencieux : une requête qui ramène zéro ligne répond « faux » quelle que soit la vraie valeur du caractère.

## Extraire par dichotomie

Je cherche le mot de passe de l’utilisateur `administrator`, caractère par caractère. Pour chaque position, une recherche par dichotomie sur l’alphabet trié.

```python
def find_character(position):
    low, high = 0, len(CHARSET) - 1
    while low < high:
        mid = (low + high) // 2
        char = CHARSET[mid]
        condition = (
            f"SUBSTRING((SELECT password FROM users "
            f"WHERE username='{USERNAME}'),{position},1) > '{char}'"
        )
        if check(condition):
            low = mid + 1
        else:
            high = mid
    char = CHARSET[low]
    condition = (
        f"SUBSTRING((SELECT password FROM users "
        f"WHERE username='{USERNAME}'),{position},1) = '{char}'"
    )
    return char if check(condition) else "?"
```

`SUBSTRING(..., position, 1)` isole un caractère. La dichotomie le situe dans l’alphabet avec des comparaisons `>`. Une confirmation finale avec `=` ferme la position.

Le gain est arithmétique. Mon alphabet fait 36 symboles : minuscules et chiffres. Une recherche naïve teste chaque symbole, soit jusqu’à 36 requêtes par caractère et 720 pour un mot de passe de 20. La dichotomie en demande ⌈log₂(36)⌉ = 6 au pire, plus une confirmation. Moins de 7 par caractère, autour de 140 au total. J’avais d’abord lancé un cluster bomb dans Burp Intruder Community, bridé en débit, assez lent pour justifier le script.

La longueur du mot de passe, 20, je l’ai trouvée avant, par dichotomie elle aussi sur `LENGTH(...) > n`. Elle est codée en dur dans le script pour rester lisible.

## Le défaut que mon propre script contient

Un ingénieur sécurité qui lit ce code doit voir un problème. Je compare des chaînes : `... > 'f'`. Ça suppose que la base trie ses caractères comme Python trie les miens. L’hypothèse est fragile.

Python trie par code point Unicode. Une base trie selon sa collation. Avec une collation binaire, les deux ordres coïncident. Avec une collation linguistique insensible à la casse, ils divergent, et `'F' = 'f'` peut devenir vrai. Sur un mot de passe ou un hash, un seul caractère faux rend l’extraction inutilisable.

Le filet de confirmation `=` ne me sauve pas toujours. Il peut renvoyer vrai par coïncidence sous une collation insensible à la casse, et laisser passer un mauvais caractère.

Sur ce lab précis, l’alphabet tient aux minuscules et aux chiffres, donc le problème ne se déclenche pas. Je le signale quand même. Le script tel quel mentirait sur une vraie base.

## La version robuste : comparer des nombres

La parade consiste à comparer des codes numériques plutôt que des lettres.

```python
condition = (
    f"ASCII(SUBSTRING((SELECT password FROM users "
    f"WHERE username='{USERNAME}'),{position},1)) > {mid_code}"
)
```

`ASCII()` renvoie le code du caractère. La dichotomie porte alors sur un entier. L’ordre devient non ambigu et la collation ne peut plus le trahir. C’est, en simplifié, ce que fait sqlmap sous le capot.

La fonction dépend du SGBD : `ASCII()` sur MySQL, PostgreSQL, Oracle et MS SQL ; `ORD()` ou `UNICODE()` pour l’Unicode large. Même logique que pour la fonction de version : la technique est stable, la syntaxe suit le moteur.

## Ce que je retiens

Les quatre variantes de blind SQLi partagent un seul moteur d’extraction, la dichotomie, avec un capteur interchangeable : l’oracle. Ici le capteur lit un message dans la page. Ailleurs il lit une erreur SQL, un délai de réponse, une requête réseau sortante. Le reste du script ne bouge pas.

Le code complet vit dans mon journal d’apprentissage : [journal AppSec](/lab/journal-appsec/).
