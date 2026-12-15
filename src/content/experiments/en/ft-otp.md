---
title: 'ft_otp'
code: EXP-006
summary: 'A one-time password generator (TOTP): the mechanism behind the 6-digit codes of two-factor authentication.'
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

The 6-digit codes of an authenticator app do not come from a server: they are computed locally from a shared secret key and the time. ft_otp reimplements that computation, from 42’s cybersecurity piscine.

## The algorithm

1. **Counter**: Unix time divided by 30, for a new code every 30 seconds.
2. **Hash**: an HMAC-SHA1 of the counter (8 bytes, big-endian) with the secret key.
3. **Dynamic truncation**: the last 4 bits of the hash give an offset; 4 bytes are read from there.
4. **Code**: the most significant bit is dropped to get a 31-bit integer, then the remainder of the division by 1,000,000 is kept.

It all fits in a six-line function.

## Usage

```sh
./ft_otp -g key.hex      # stores a 64-character hex key in ft_otp.key
./ft_otp -k ft_otp.key   # prints the current 6-digit code
```

## The takeaway

The second factor rests on only two things: the secrecy of the key and the clock. Anyone who reads the key can generate the same codes, hence the importance of how it is stored.
