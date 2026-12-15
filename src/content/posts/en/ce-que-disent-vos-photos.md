---
title: 'What your photos say about you: reading and erasing EXIF metadata'
description: 'Camera make, date to the second, GPS coordinates: what a JPEG contains, how to read it byte by byte, and how to get rid of it.'
date: 2026-12-15
tags: [security, osint, privacy]
---

A photo taken with a phone holds more than pixels. It often carries the camera make and model, the date to the second, the shooting settings and, if location is enabled, **the GPS coordinates of where it was taken**.

[Arachnida](/en/lab/arachnida/), a project from the 42 cybersecurity piscine, starts from that observation. It has two parts: `spider`, a crawler that recursively downloads the images of a website, and `scorpion`, which extracts their metadata. Together, they show what a public website leaks without knowing it.

## Where metadata hides in a JPEG

A JPEG file is a sequence of segments, each introduced by a two-byte marker. EXIF metadata lives in the **APP1** segment (`FF E1`), which starts with the signature `Exif\0\0`.

Inside, you find… a small TIFF file:

1. a header giving the byte order: `II` (little-endian, Intel) or `MM` (big-endian, Motorola);
2. a first directory (IFD0): a list of 12-byte entries, each with a tag number, a type, a value count and the value itself (or an offset to it);
3. two special tags pointing to sub-directories: `0x8769` for shooting settings, `0x8825` for GPS.

GPS coordinates are stored in degrees, minutes and seconds, each as a fraction (two 32-bit integers). With the `N`/`S` and `E`/`W` references, that gives a position accurate to the metre.

In `scorpion`, I delegated this parsing to the Python `exif` library. For the [demo on this site](/en/lab/arachnida/), which runs entirely in the browser, I wrote the reader by hand in TypeScript, following exactly that path: JPEG markers, TIFF header, IFD0, then the Exif and GPS sub-directories.

## Erasing without special tools

The simplest way to remove all metadata is to **redraw the image**: decode the pixels, draw them onto a canvas, then encode a fresh JPEG. The new file contains nothing but the image. That is what the demo’s “Strip” button does, and it then rereads the result to check nothing is left.

It is not free: recompression loses a little quality, and the orientation stored in EXIF disappears along with the rest (recent browsers fortunately apply it before drawing).

## Takeaways

- Most large social networks strip EXIF on upload. Not every channel does: sending as a “file” in a messaging app, email attachments, personal websites, online listings.
- For a website, it is a real security issue: a crawler like `spider` grabs every published image in seconds, and `scorpion` pulls out the locations.
- The safest option is still to turn off location in the camera app, and to clean images before publishing them.

The demo uploads nothing: the photo stays in the browser. You can try it with your own image, or with the sample photo, whose metadata is fictional.
