---
name: Image optimization for kangal-website
description: How source images in attached_assets must be optimized before use on heavy pages
---

# Image optimization (kangal-website)

Raw uploads in `attached_assets/` are often multi-megapixel phone photos (5712×4284, 5MB+ JPEG/PNG). Vite bundles each imported asset at full size, so a single gallery photo can be 5MB. On image-dense pages (e.g. `/auszeichnungen` with 41 cert scans + show photos) this makes the page slow AND causes browsers to drop/timeout images ("not all photos visible").

**Rule:** before wiring a large `attached_assets` image into a page, optimize it in place:
`magick IN -auto-orient -resize "1500x1500>" -strip -interlace JPEG -quality 82 OUT`
- gallery/decorative photos: ~1600-1800px max, q80
- certificate scans (need readable lightbox zoom): ~1400-1500px, q82
Use `magick`, NOT deprecated `convert`. `-strip` removes EXIF; `-interlace JPEG` = progressive (renders top-down while loading).

**Why:** 5MB images were the actual cause of both "missing photos" and "slow load" complaints — not broken imports.
**How to apply:** check `du -sh` / `magick identify` on any new photo before importing; add `loading="lazy"` + `decoding="async"` on `<img>`.
