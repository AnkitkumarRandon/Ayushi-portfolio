/*
  All portfolio content lives here.
  To add real work: put the image in assets/img/<category>/ and set `src`
  on an item. Items without `src` show as a labelled placeholder.

  size: "wide" spans two columns, "tall" spans two rows, "" is a single cell.
*/
window.PORTFOLIO = {
  designer: "Shivani Srivastava",
  title: "Beyond the Sketch",
  degree: "Bachelor's in Fashion Design",

  categories: [
    {
      slug: "portfolio-development",
      title: "Portfolio development",
      blurb: "Collections taken from first research to final look.",
      items: [
        { caption: "Collection 01, cover spread", size: "wide", project: true },
        { caption: "Collection 02, cover spread", size: "", project: true },
        { caption: "Collection 03, cover spread", size: "", project: true },
      ],
    },
    {
      slug: "clo-3d",
      title: "CLO 3D",
      blurb: "Garments built and fitted in 3D before a single sample is cut.",
      items: [
        { caption: "Avatar render, front", size: "tall" },
        { caption: "Avatar render, back", size: "" },
        { caption: "2D pattern layout", size: "" },
        { caption: "Fabric drape test", size: "wide" },
        { caption: "Turntable still", size: "" },
      ],
    },
    {
      slug: "mockups",
      title: "Mockups",
      blurb: "Prints and graphics placed on garments, bags and packaging.",
      items: [
        { caption: "Tee mockup, front print", size: "wide" },
        { caption: "Tote bag mockup", size: "" },
        { caption: "Hang tag and label", size: "" },
        { caption: "Kurta placement print", size: "tall" },
      ],
    },
    {
      slug: "boards",
      title: "Boards",
      blurb: "Mood, colour, fabric and trend boards that set each collection's direction.",
      items: [
        { caption: "Mood board", size: "wide" },
        { caption: "Colour board", size: "" },
        { caption: "Fabric and trims board", size: "" },
        { caption: "Trend board", size: "wide" },
        { caption: "Client profile board", size: "" },
      ],
    },
    {
      slug: "motifs",
      title: "Illustrator motifs",
      blurb: "Vector motifs and repeat prints drawn in Adobe Illustrator.",
      items: [
        { caption: "Floral motif, single", size: "" },
        { caption: "Half-drop repeat", size: "tall" },
        { caption: "Border motif", size: "wide" },
        { caption: "Colourways", size: "" },
      ],
    },
    {
      slug: "jewellery",
      title: "Jewellery artwork",
      blurb: "Jewellery pieces drawn and rendered in Illustrator.",
      items: [
        { caption: "Necklace render", size: "tall" },
        { caption: "Earrings, front and side", size: "" },
        { caption: "Ring set", size: "" },
        { caption: "Collection line-up", size: "wide" },
      ],
    },
    {
      slug: "photoshop",
      title: "Photoshop work",
      blurb: "Rendering, retouching and digital illustration in Adobe Photoshop.",
      items: [
        { caption: "Rendered illustration", size: "tall" },
        { caption: "Fabric rendering", size: "" },
        { caption: "Editorial composite", size: "wide" },
        { caption: "Before and after retouch", size: "" },
      ],
    },
  ],
};
