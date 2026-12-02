# Ayushi Dixit, fashion designer

Portfolio website. It is a plain static site (HTML, CSS and a little JavaScript) with no build step.

- `index.html`: the whole site. The home page shows the cover, about, one artboard per section and contact; `index.html#jewellery` (and so on) shows a section's full page, with a full-screen image viewer
- `assets/js/content.js`: **all the text and images**. This is the only file to edit when adding work.
- `assets/css/style.css`, `assets/js/main.js`: layout and behaviour
- `concepts/`: the three design directions that were compared. The site now uses B, "Block print": the opening is printed with her own motifs, made from `assets/img/stamps/` (transparent versions of the Illustrator motifs)

## Add new work

1. Save the image in `assets/img/<section>/<project>/`. WebP or JPG, about 1600–2000 px on the long side.
2. In `assets/js/content.js`, find the section and add a line to the project's `images` list:

   ```js
   img("mockups/tote-bag/01-front.webp", 1600, 1200, "Tote bag, front", "Canvas tote bag mockup with the block-print motif on the front"),
   ```

   The two numbers are the image's width and height in pixels. The first text is the short caption, the second describes the image for screen readers.
3. For pages that are mostly text (a design brief, research), add `large: true` to the project so they show big enough to read.
4. To show it on the home page card, add its path to the section's `cover` list.

A section with no images is hidden from the home page (Mockups, for now). It shows up as soon as it has work.

## Fill in the about and contact details

At the top of `assets/js/content.js`, fill in `bio`, `studied`, `basedIn`, `openTo`, `email`, `instagram`, `linkedin`, `behance` and `cv`. Empty fields are simply not shown.

## Preview locally

Any static server works, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish with GitHub Pages

In the repository's Settings, under Pages, choose "Deploy from a branch", pick the branch and the root folder, and save.
