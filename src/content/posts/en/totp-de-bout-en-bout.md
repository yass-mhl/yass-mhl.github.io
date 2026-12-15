---
title: 'A 2FA code end to end: what your TOTP app actually computes'
description: 'Six digits that change every 30 seconds, with no network. The RFC 6238 computation taken apart step by step, with the code from ft_otp.'
date: 2026-12-15
tags: [security, cryptography, python]
---

Authenticator apps show a 6-digit code that changes every 30 seconds, and the server arrives at the same result **without a single message being exchanged**. For the [ft_otp](/en/lab/ft-otp/) project of the 42 cybersecurity piscine, I reimplemented that computation. It fits in five lines.

## A shared secret and a clock

When you scan the QR code, the server and the phone share a secret key. From then on, each side computes on its own with only two ingredients: that key, and the time.

Time is cut into 30-second slices. The counter is simply the number of slices elapsed since 1970:

```python
counter = int(time.time() // 30)
```

As long as both clocks are roughly on time, both sides get the same counter, and therefore the same code.

## The five steps

Here is the function from ft_otp. It follows [RFC 4226](https://www.rfc-editor.org/rfc/rfc4226) (HOTP), applied to a time-based counter as [RFC 6238](https://www.rfc-editor.org/rfc/rfc6238) specifies:

```python
def generate_otp(key, counter):
    hmac_result = hmac.new(key, counter.to_bytes(8, byteorder='big'), hashlib.sha1).digest()
    offset = hmac_result[-1] & 0x0F
    binary = hmac_result[offset:offset+4]
    otp = int.from_bytes(binary, byteorder='big') & 0x7FFFFFFF
    return otp % 1000000
```

Let’s walk through it with the RFC’s first test vector: the ASCII key `12345678901234567890`, at time T = 59 s.

1. **The counter.** 59 // 30 = 1, encoded on 8 big-endian bytes: `00 00 00 00 00 00 00 01`.
2. **The HMAC-SHA1.** We sign that counter with the key and get 20 bytes:
   `75 a4 8a 19 d4 cb e1 00 64 4e 8a c1 39 7e ea 74 7a 2d 33 ab`
3. **The offset.** The low 4 bits of the last byte (`ab` → `b`) give 11.
4. **The slice.** We read 4 bytes starting at position 11: `c1 39 7e ea`. Masking the top bit (`& 0x7FFFFFFF`) gives a positive 31-bit integer: 1,094,287,082.
5. **The code.** Modulo 10⁶: **287082**. The RFC gives `94287082` for 8 digits; the last 6 match.

Step 3 is called _dynamic truncation_: where we read changes with every code, depending on the hash itself. The mask in step 4 avoids signed/unsigned interpretation differences between languages.

You can replay these steps with your own key on the [project page](/en/lab/ft-otp/): every byte used is highlighted, and the computation reruns every second.

## What it protects, and what it doesn’t

The code is only worth anything because **the key never leaves the device**. HMAC makes it impossible to work back to the key from observed codes, and an intercepted code expires within 30 seconds.

TOTP does not, however, protect against real-time phishing: a fake site that immediately relays the code to the real one uses it inside its validity window. That is what pushes towards FIDO2/WebAuthn keys, which are bound to the domain name.

On the implementation side, the sensitive part is storing the key: the 42 subject asks for it to be encrypted on disk. That is the next item for my version, which currently writes it as-is to `ft_otp.key`.
