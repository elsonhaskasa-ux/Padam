# Photos

Drop real photos here with these exact names. Each one automatically replaces the
CSS artwork shown in that spot (no code changes needed). JPG, ~2000px on the long edge, < 400 KB.

| File | Where it appears | Shape |
|---|---|---|
| logo.svg *or* logo.png | Nav, footer and intro (replaces the text wordmark) | transparent background, light-coloured |
| hero.jpg | Full-screen hero background | landscape |
| story-1.jpg | Story section, large image | portrait |
| story-2.jpg | Story section, small image | portrait |
| ritual-brunch.jpg | "Morning Ritual" card | portrait 4:5 |
| ritual-sushi.jpg | "Sushi Saturday" card | portrait 4:5 |
| ritual-night.jpg | "Live & DJ Nights" card | portrait 4:5 |
| events.jpg | Private events banner | wide landscape |
| visit.jpg | Visit section, under the address | landscape |

## Gallery

Gallery photos live in `g/` (about 1200px on the long edge). To add one, put the file in `g/`
(e.g. `g/61.jpg`) and add a line to the `GALLERY` list near the bottom of `main.js`:
`[61, "food"]`. The category is one of food, drinks, space or people. Add a third value
such as `"3/2"` for a landscape photo.
