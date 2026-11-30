# Image guide

Where to put new photos, and what size to export them at. Smaller, well-cropped files make
the site load faster, big uncompressed photos straight from a phone make it slower for everyone.

| Folder | Used for | Export at | Shape |
|---|---|---|---|
| `images/team/` | About page team grid | 400×400px minimum | Square |
| `images/speakers/` | Speakers page cards | 640×800px | Portrait (4:5) |
| `images/last-year/` | Last Year photo gallery | 1200×900px | Landscape (4:3) |
| `images/sponsors/` | Sponsor logo marquee/wall | 400px wide, transparent background (PNG) | Varies |
| `images/brand/` | Logo and SHPEtinas credit mark | As provided | Varies |

## General rules

- **File format:** `.jpg` for photos, `.png` for logos or anything that needs a transparent
  background.
- **File size:** aim for under 500KB per photo. Most phone/camera photos are much larger, run
  them through [squoosh.app](https://squoosh.app) (free, no install) to shrink them first.
- **Naming:** lowercase, hyphens instead of spaces, e.g. `jane-doe.jpg` not `Jane Doe.jpg`.
- **Faces and avatars:** crop to a square centered on the face. The site displays these in a
  circle, so anything near the corners gets cut off, keep the important part centered.

## After adding a photo

The image file alone doesn't do anything, you also need to point a content file at it. See the
main `README.md` in the project root, specifically "How to: swap photos".
