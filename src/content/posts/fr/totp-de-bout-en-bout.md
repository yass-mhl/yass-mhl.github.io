---
title: 'Un code 2FA de bout en bout : ce que calcule vraiment ton application TOTP'
description: 'Six chiffres qui changent toutes les 30 secondes, sans réseau. Le calcul de la RFC 6238 décortiqué étape par étape, avec le code de ft_otp.'
date: 2026-12-15
tags: [securite, cryptographie, python]
---

Les applications d’authentification affichent un code à 6 chiffres qui change toutes les 30 secondes, et le serveur arrive au même résultat **sans qu’aucun message ne soit échangé**. Pour le projet [ft_otp](/lab/ft-otp/) de la piscine cybersécurité de 42, j’ai réimplémenté ce calcul. Il tient en cinq lignes.

## Un secret partagé et une horloge

Au moment où on scanne le QR code, le serveur et le téléphone se partagent une clé secrète. Ensuite, chacun calcule de son côté avec deux ingrédients seulement : cette clé, et l’heure.

L’heure est découpée en tranches de 30 secondes. Le compteur est simplement le nombre de tranches écoulées depuis 1970 :

```python
counter = int(time.time() // 30)
```

Tant que les deux horloges sont à peu près à l’heure, les deux côtés obtiennent le même compteur, donc le même code.

## Les cinq étapes

Voici la fonction de ft_otp, qui suit la [RFC 4226](https://www.rfc-editor.org/rfc/rfc4226) (HOTP) appliquée à un compteur de temps comme le prévoit la [RFC 6238](https://www.rfc-editor.org/rfc/rfc6238) :

```python
def generate_otp(key, counter):
    hmac_result = hmac.new(key, counter.to_bytes(8, byteorder='big'), hashlib.sha1).digest()
    offset = hmac_result[-1] & 0x0F
    binary = hmac_result[offset:offset+4]
    otp = int.from_bytes(binary, byteorder='big') & 0x7FFFFFFF
    return otp % 1000000
```

Déroulons-la avec le premier vecteur de test de la RFC : la clé ASCII `12345678901234567890`, à l’instant T = 59 s.

1. **Le compteur.** 59 // 30 = 1, encodé sur 8 octets big-endian : `00 00 00 00 00 00 00 01`.
2. **Le HMAC-SHA1.** On signe ce compteur avec la clé. On obtient 20 octets :
   `75 a4 8a 19 d4 cb e1 00 64 4e 8a c1 39 7e ea 74 7a 2d 33 ab`
3. **L’offset.** Les 4 bits de poids faible du dernier octet (`ab` → `b`) donnent 11.
4. **L’extrait.** On lit 4 octets à partir de la position 11 : `c1 39 7e ea`. On masque le bit de poids fort (`& 0x7FFFFFFF`) pour obtenir un entier positif sur 31 bits : 1 094 287 082.
5. **Le code.** Modulo 10⁶ : **287082**. La RFC donne `94287082` pour 8 chiffres ; les 6 derniers concordent.

L’étape 3 s’appelle la _troncature dynamique_ : l’endroit où on lit change à chaque code, en fonction du hash lui-même. Le masque de l’étape 4 évite les différences d’interprétation signé/non signé entre langages.

Tu peux rejouer ces étapes avec ta propre clé sur la [page du projet](/lab/ft-otp/) : chaque octet utilisé est surligné, et le calcul se refait toutes les secondes.

## Ce que ça protège, et ce que ça ne protège pas

Le code n’a de valeur que parce que **la clé ne quitte jamais l’appareil**. Le HMAC empêche de remonter à la clé à partir des codes observés, et un code intercepté expire en 30 secondes.

En revanche, TOTP ne protège pas contre le phishing en temps réel : un faux site qui relaie immédiatement le code au vrai l’utilise dans sa fenêtre de validité. C’est ce qui pousse vers les clés FIDO2/WebAuthn, liées au nom de domaine.

Côté implémentation, le point sensible est le stockage de la clé : le sujet de 42 demande qu’elle soit chiffrée sur le disque. C’est le prochain chantier de ma version, qui l’écrit aujourd’hui telle quelle dans `ft_otp.key`.
