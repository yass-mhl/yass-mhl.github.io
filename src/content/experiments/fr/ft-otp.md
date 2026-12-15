---
title: 'ft_otp'
code: EXP-006
summary: 'Un générateur de mots de passe à usage unique (TOTP) : le mécanisme derrière les codes à 6 chiffres de la double authentification.'
status: stable
stack: [Python, HMAC-SHA1, TOTP, RFC 6238]
category: security
repo: https://github.com/yass-mhl/cybersecurity-piscine/tree/master/ft_otp
demo: browser
order: 2
teaser: |
  def generate_otp(key, counter):
      hmac_result = hmac.new(key, counter.to_bytes(8, byteorder='big'), hashlib.sha1).digest()
      offset = hmac_result[-1] & 0x0F
      binary = hmac_result[offset:offset+4]
      otp = int.from_bytes(binary, byteorder='big') & 0x7FFFFFFF
      return otp % 1000000
---

Les codes à 6 chiffres d’une app d’authentification ne viennent pas d’un serveur : ils sont calculés localement, à partir d’une clé secrète partagée et de l’heure. ft_otp réimplémente ce calcul, issu de la piscine cybersécurité de 42.

## L’algorithme

1. **Le compteur** : l’heure Unix divisée par 30, pour un nouveau code toutes les 30 secondes.
2. **Le hachage** : un HMAC-SHA1 du compteur (8 octets, big-endian) avec la clé secrète.
3. **La troncature dynamique** : les 4 derniers bits du hachage donnent une position ; on y lit 4 octets.
4. **Le code** : on retire le bit de poids fort pour obtenir un entier sur 31 bits, puis on garde le reste de la division par 1 000 000.

Tout tient dans une fonction de six lignes.

## Utilisation

```sh
./ft_otp -g key.hex      # enregistre une clé de 64 caractères hexadécimaux dans ft_otp.key
./ft_otp -k ft_otp.key   # affiche le code à 6 chiffres du moment
```

## Ce que ça apprend

Le second facteur ne repose que sur deux choses : le secret de la clé et l’horloge. Quiconque lit la clé peut générer les mêmes codes, d’où l’importance de la manière dont elle est stockée.
