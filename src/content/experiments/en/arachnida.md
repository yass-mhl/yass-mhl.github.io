---
title: 'Arachnida'
code: EXP-007
summary: 'Spider crawls a website to collect its images, Scorpion extracts their EXIF metadata: what photos published online can reveal.'
status: stable
stack: [Python, scraping, EXIF, OSINT]
category: security
repo: https://github.com/yass-mhl/cybersecurity-piscine/tree/master/arachnida
demo: browser
order: 3
teaser: |
  $ ./spider -r -l 2 -p ./data/ <url>
  $ ./scorpion ./data/*.jpg
---

Two complementary tools from 42’s cybersecurity piscine, illustrating a classic reconnaissance (OSINT) step: collect what a site publishes, then look at what the files say about themselves.

## Spider: collection

Spider downloads the images of a page (JPG, PNG, GIF, BMP) and can follow links recursively.

```sh
./spider [-rlp] URL
-r          recursively download from the URL
-r -l [N]   maximum depth (5 by default)
-p [PATH]   destination folder (./data/ by default)
```

## Scorpion: analysis

Scorpion reads each image’s metadata, including EXIF data and creation dates. Depending on the device, EXIF can hold the capture date, the camera model, even a GPS position.

```sh
./scorpion FILE1 [FILE2 ...]
```

## The takeaway

A published photo can say more than intended. Stripping metadata before publishing is a simple habit, and a good example of information leakage without any technical vulnerability.
