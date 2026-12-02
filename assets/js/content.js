/*
  Everything on the site comes from this file.

  To add work:
    1. Put the image in assets/img/<section>/<project>/
    2. Add a line to that project's `images` list:
         img("folder/file.webp", width, height, "Short caption", "Longer description for screen readers")
       Width and height are the image's size in pixels.
    3. To show it on the home page card, add its path to the section's `cover` list.

  A section with no images is hidden from the home page until work is added.
  Empty fields in `designer` are hidden too, so fill them in as they're ready.
*/
(function () {
  const img = (src, w, h, caption, alt) => ({ src: "assets/img/" + src, w, h, caption, alt: alt || caption });

  const BRIDAL = "portfolio-development/anita-dongre-bridal/";
  const SHORE = "portfolio-development/echoes-of-the-shore/";
  const PHULKARI = "photoshop/phulkari/";
  const MOTIFS = "illustrator/motifs/";
  const LOGO = "illustrator/agro-logo/";
  const SERPENT = "jewellery/";

  const bridalBoard = img(BRIDAL + "01-mood-board.webp", 853, 1280, "Bridal collection mood board",
    "Mood board for a bridal collection for Anita Dongre: wedding events, embroidery reference, keywords and colour palette");
  const shoreBoard = img(SHORE + "05-mood-board.webp", 864, 1152, "Mood board: Echoes of Sorrow", "Mood board titled Echoes of Sorrow, a concept study on coastal melancholy: a flowing blue tulle gown on a rocky shore, beaded bodice detail, waves, fabric swatches, sea glass, shells, a fashion illustration and a palette from sky blue and sea-glass teal to deep ocean azure, periwinkle, sea-foam mist and pearl white");
  const shoreInspiration = img(SHORE + "06-inspiration-board.webp", 1131, 1600, "Inspiration board: Tidal Whispers", "Inspiration board titled Tidal Whispers: a teal gown with ruffled tiers and gold shell details, an open shell holding a pearl, a blue spiral shell, a model in silver with layered pearls, and a blue sea-glass texture");
  const shoreTheme = img(SHORE + "00-theme-board.webp", 1131, 1600, "Theme board: Echoes of the Shore", "Theme board titled Echoes of shore: blue sheer fabric swirling over a wave breaking on sand, sea foam, bubbles, a sandcastle, blue coral, a shell, a starfish and a message in a bottle");
  const shoreConcept = img(SHORE + "01-concept-board.webp", 1131, 1600, "Concept board: Ephemeral Beauty", "Concept board titled Ephemeral Beauty: layered sand textures, teal sea-foam shapes, an open shell holding a pearl, a striped nautilus shell and a teal watercolour flower with gold stamens");
  const shoreColour = img(SHORE + "07-colour-board.webp", 1131, 1600, "Colour board: seven Pantone shades", "Colour board over an illustration of waves on a sandy beach with shells and a starfish: seven swatches labelled P 123-5C, P 123-13C, P 133-3C, P 13-7C, P 118-12C, P 1-9C and P 64-11C, from grey-blue, deep teal and seafoam to sand, sky blue, ivory and coral");
  const shoreMaterial = img(SHORE + "08-material-board.webp", 1131, 1600, "Material board: organza, crystals, glass, shells, pearls, rice paper", "Material board over a beach scene titled Echoes of the Shore: blue organza, blue crystals, sea-green glass pebbles, shells, pearls and translucent rice paper, each labelled");
  const serpentBoard = img(SERPENT + "serpent-0-mood-board.webp", 861, 1218, "Serpentine Elegance mood board",
    "Serpentine Elegance mood board: snake references, inspiration sketches, a palette of emerald, onyx, gold, pearl and magenta, materials and design direction");

  window.SITE = {
    designer: {
      name: "Ayushi Dixit",
      role: "Fashion designer",
      lede: "Prints, motifs, boards and jewellery, made in Photoshop and Illustrator, then fitted in CLO 3D.",
      bio: "",          // two or three sentences about Ayushi
      studied: "",      // e.g. "B.Des Fashion Design, College name"
      basedIn: "",      // e.g. "Delhi, India"
      tools: "Photoshop, Illustrator, CLO 3D",
      openTo: "",       // e.g. "Design roles and internships"
      email: "",
      instagram: "",    // full profile URL
      linkedin: "",     // full profile URL
      behance: "",      // full profile URL
      cv: "",           // e.g. "assets/ayushi-dixit-cv.pdf"
    },

    sections: [
      {
        slug: "portfolio-development",
        code: "Pf",
        title: "Portfolio development",
        summary: "Echoes of the Shore, bridal collection",
        intro: "Collections taken from the first mood board to finished looks.",
        cover: [SHORE + "00-theme-board.webp", SHORE + "05-mood-board.webp", SHORE + "10-sketch-2.webp", BRIDAL + "02-haldi-look.webp"],
        projects: [
          {
            title: "Echoes of the Shore",
            note: "Assignment 3: theme, concept, design brief, research, market research, inspiration, mood, colour and material boards",
            large: true,   // text pages: show them big enough to read
            text: "Inspired by the connection between ocean waves and the shore: calmness, rhythm and transformation. Waves, sea foam, sand textures, seashells and coral become flowing silhouettes with soft drapes and layering, set against structured elements that stand for the sand. Asymmetry keeps it organic.",
            facts: [
              ["Concept", "Ephemeral Beauty"],
              ["Palette", "Grey-blue, deep teal, seafoam, sand, sky blue, ivory and coral (Pantone P 123-5C, P 123-13C, P 133-3C, P 13-7C, P 118-12C, P 1-9C, P 64-11C)"],
              ["Silhouette", "Fluid, asymmetric and layered; relaxed, breezy and elegant"],
              ["Fabrics", "Chiffon, georgette and organza for movement; cotton and linen for comfort; textured fabrics for sand and marine surfaces"],
              ["Materials", "Organza, crystals, glass pebbles, shells, pearls and rice paper"],
              ["Techniques", "Draping, layering, pleating and gathering"],
              ["Trims", "Shell buttons, pearls, rope-inspired details, wave-like embroidery and a subtle shimmer"],
              ["Market", "Avant-garde statement pieces, worn as wearable art, for celebrities, stylists, influencers and niche buyers. Reference designer: Gaurav Gupta"],
            ],
            images: [
              shoreTheme,
              shoreConcept,
              img(SHORE + "03-design-brief.webp", 1131, 1600, "Design brief", "Design brief for Echoes of the Shore: concept, inspiration, design direction, colour palette, fabric and surface details, over a photo of waves on a sandy shore"),
              img(SHORE + "01-design-brief.webp", 720, 1280, "Research: theme, inspiration, palette, silhouette", "Research page 1 for Echoes of the Shore: theme overview, inspiration and design direction, colour palette and silhouette direction"),
              img(SHORE + "02-design-brief.webp", 720, 1280, "Research: fabrics, techniques, trims, aesthetic", "Research page 2 for Echoes of the Shore: fabric and material, surface techniques, trims and embellishments, and overall aesthetic"),
              img(SHORE + "04-market-research.webp", 1131, 1600, "Market research", "Market research for Echoes of the Shore: avant-garde fashion in India, designers like Gaurav Gupta, and a target market of celebrities, stylists, influencers and niche buyers"),
              shoreInspiration,
              shoreBoard,
              shoreColour,
              shoreMaterial,
            ],
          },
          {
            title: "Echoes of the Shore: design sketches",
            note: "Five looks, drawn by hand in pencil",
            text: "The collection's first looks: shell-like sculpted shoulders and fans, ridged and pleated drapes for waves, bubble hems and tiers for sea foam, and strands of beads and pearls.",
            images: [
              img(SHORE + "09-sketch-1.webp", 700, 1595, "Sketch, look 1", "Pencil sketch: one-shoulder look with a sculpted, ridged shoulder wave, a corseted bodice, a short bubble skirt hung with strands of beads, and a sheer floor-length overlay"),
              img(SHORE + "10-sketch-2.webp", 890, 1595, "Sketch, look 2", "Pencil sketch: off-shoulder gown with a large shell-like collar, a boned bodice, draped and ruched folds at the hip and a long pleated skirt"),
              img(SHORE + "11-sketch-3.webp", 827, 1468, "Sketch, look 3", "Pencil sketch: column dress with an asymmetric neckline and two large fan-pleated, shell-shaped sculptures across the shoulder and hip"),
              img(SHORE + "12-sketch-4.webp", 738, 1530, "Sketch, look 4", "Pencil sketch: strapless mermaid gown with a textured bodice, ruffled sleeve puffs, a short peplum with rolled edges and a sheer veil"),
              img(SHORE + "13-sketch-5.webp", 870, 1465, "Sketch, look 5", "Pencil sketch: strapless gathered top with a belt and wide trousers with puffed, bubble-shaped tiers at the knee and hem"),
            ],
          },
          {
            title: "Bridal collection",
            note: "Student brief for Anita Dongre, drawn in Adobe Illustrator",
            text: "A collection for the wedding week. One mood board sets the mood (crystal, vintage embroidery, shimmer, royalty), then each look is drawn for an event, from the haldi to the mehendi.",
            images: [
              bridalBoard,
              img(BRIDAL + "02-haldi-look.webp", 1332, 1598, "Haldi look", "Haldi look: red printed lehenga with paisley and chevron bands, saffron dupatta and potli bag"),
              img(BRIDAL + "03-mehendi-look.webp", 1194, 1601, "Mehendi look", "Mehendi look: green lehenga with a patchwork bodice, petal-shaped hem panels and a printed dupatta"),
              img(BRIDAL + "04-kurta-palazzo-look.webp", 918, 1429, "Kurta and palazzo", "Green kurta and palazzo with pink floral embroidery and a pink-to-green dupatta"),
              img(BRIDAL + "05-jacket-palazzo-look.webp", 865, 1298, "Long jacket and palazzo", "Long grey-blue open jacket over palazzo, with floral print and pink borders"),
            ],
          },
        ],
      },
      {
        slug: "photoshop",
        code: "Ps",
        title: "Photoshop work",
        summary: "Phulkari-inspired renders",
        intro: "Garments rendered in Adobe Photoshop.",
        cover: [PHULKARI + "01-pink-draped-dress.webp", PHULKARI + "02-ombre-ruffle-gown.webp", PHULKARI + "05-red-drape-sleeve-dress.webp"],
        projects: [
          {
            title: "Phulkari",
            note: "Rendered in Adobe Photoshop",
            text: "Inspired by phulkari embroidery from Punjab. Its bright geometric flowers become prints, borders and belts on draped, ruffled and asymmetric silhouettes, most shown front and back.",
            images: [
              img(PHULKARI + "01-pink-draped-dress.webp", 984, 1525, "Pink draped dress", "Pink draped dress with phulkari-style motifs and a tasselled tie, front and back"),
              img(PHULKARI + "02-ombre-ruffle-gown.webp", 900, 1418, "Ombré ruffle gown", "Purple-to-aqua ombré gown with a ruffle sleeve, phulkari motifs and an embroidered belt, front and back"),
              img(PHULKARI + "03-lilac-ruffle-sleeve-dress.webp", 1248, 1599, "Lilac ruffle-sleeve dress", "Lilac dress with ruffled sleeves, phulkari diamond motifs and a patterned belt"),
              img(PHULKARI + "04-pink-asymmetric-peplum.webp", 1333, 1649, "Asymmetric peplum top", "Pink asymmetric peplum top with phulkari print and mirror tassels, front and back"),
              img(PHULKARI + "05-red-drape-sleeve-dress.webp", 1152, 1490, "Red drape-sleeve dress", "Red dress with long draped sleeves, phulkari stars and a tasselled tie, front and back"),
            ],
          },
        ],
      },
      {
        slug: "clo-3d",
        code: "3D",
        title: "CLO 3D",
        summary: "Global Desi, two looks",
        intro: "Garments built, fitted and draped on an avatar in CLO 3D.",
        coverLayout: "stack",
        cover: ["clo-3d/global-desi-look-1.webp", "clo-3d/global-desi-look-2.webp"],
        projects: [
          {
            title: "Global Desi",
            note: "Built in CLO 3D",
            text: "Two looks on the theme of Global Desi, each shown from the front, both sides and the back.",
            images: [
              img("clo-3d/global-desi-look-1.webp", 1280, 429, "Look 1, front, sides and back", "Look 1: pink draped crop top with a long trailing drape and white flared trousers, front, side and back views"),
              img("clo-3d/global-desi-look-2.webp", 1280, 429, "Look 2, front, sides and back", "Look 2: cobalt strapless bodice, white overskirt and long blue skirt with a back drape, front, side and back views"),
            ],
          },
        ],
      },
      {
        slug: "illustrator",
        code: "Ai",
        title: "Illustrator work",
        summary: "Motifs and logo design",
        intro: "Motifs and logos drawn in Adobe Illustrator.",
        cover: [MOTIFS + "01-decorated-cow.webp", MOTIFS + "02-dancer-with-basket.webp", MOTIFS + "03-krishna-with-flute.webp", LOGO + "03-final-wordmark.webp"],
        projects: [
          {
            title: "Motif orientation",
            note: "Motifs drawn in Adobe Illustrator",
            text: "Stencil-style motifs built from cut black shapes and dots: a decorated cow, a dancer carrying a basket, and Krishna with his flute.",
            images: [
              img(MOTIFS + "01-decorated-cow.webp", 774, 932, "Decorated cow", "Black stencil motif of a cow with a patterned cloth, beads and anklets"),
              img(MOTIFS + "02-dancer-with-basket.webp", 789, 1210, "Dancer with a basket", "Black stencil motif of a woman in a pleated skirt carrying a basket and pointing"),
              img(MOTIFS + "03-krishna-with-flute.webp", 1171, 1455, "Krishna with flute", "Black stencil motif of Krishna seated, playing the flute, with a halo"),
              img(MOTIFS + "04-krishna-with-calf.webp", 1293, 1728, "Krishna with a calf", "Black mosaic-style motif of Krishna playing the flute beside a calf"),
            ],
          },
          {
            title: "Logo design",
            note: "Monogram for an agro brand",
            text: "A monogram logo with a leaf branch, from the first outlined draft to the final version with its wordmark.",
            images: [
              img(LOGO + "01-draft-outline.webp", 975, 1095, "Draft 1, outlined", "Logo draft 1: outlined letterforms with a leaf branch"),
              img(LOGO + "02-draft-filled.webp", 975, 1095, "Draft 2, filled", "Logo draft 2: filled monogram in dark green and olive with a leaf branch"),
              img(LOGO + "03-final-wordmark.webp", 975, 1095, "Final, with wordmark", "Final logo: green monogram with a leaf branch and the word AGRO"),
            ],
          },
        ],
      },
      {
        slug: "jewellery",
        code: "Jw",
        title: "Jewellery artwork",
        summary: "Serpentine Elegance",
        intro: "Jewellery designed and drawn in Adobe Illustrator.",
        cover: [SERPENT + "serpent-0-mood-board.webp", SERPENT + "serpent-1-study.webp", SERPENT + "serpent-2-necklace.webp", SERPENT + "serpent-3-coil.webp"],
        projects: [
          {
            title: "Serpentine Elegance",
            note: "Fluid, powerful, eternal",
            text: "Inspired by the grace and symbolism of the snake: fluid curves, coiling forms and gemstone accents. The palette is emerald green, black onyx, antique gold, pearl white and royal magenta.",
            images: [
              serpentBoard,
              img(SERPENT + "serpent-1-study.webp", 759, 1600, "Serpent study", "Serpent study in navy and saffron"),
              img(SERPENT + "serpent-2-necklace.webp", 1127, 1600, "Serpent necklace", "Serpent necklace with strands of green stones"),
              img(SERPENT + "serpent-3-coil.webp", 1137, 1600, "Coiled serpent", "Coiled serpent with patterned scales around a magenta stone"),
            ],
          },
        ],
      },
      {
        slug: "mockups",
        code: "Mk",
        title: "Mockups",
        summary: "Print placement",
        intro: "Prints and graphics placed on garments, bags and packaging.",
        cover: [],
        projects: [],
      },
      {
        slug: "boards",
        code: "Bd",
        title: "Boards",
        summary: "Mood, colour and materials",
        intro: "Boards that set each collection's direction: mood, colour, materials and keywords.",
        cover: [SHORE + "06-inspiration-board.webp", SHORE + "05-mood-board.webp", BRIDAL + "01-mood-board.webp", SERPENT + "serpent-0-mood-board.webp"],
        projects: [
          {
            title: "Collection boards",
            note: "From the collections on this site",
            text: "The boards behind Echoes of the Shore (theme, concept, inspiration, mood, colour and materials), the Anita Dongre bridal collection and Serpentine Elegance.",
            images: [shoreTheme, shoreConcept, shoreInspiration, shoreBoard, shoreColour, shoreMaterial, bridalBoard, serpentBoard],
          },
        ],
      },
    ],
  };
})();
