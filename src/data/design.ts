import wichacks27Demo from "@/assets/images/projects/wichacks-2027/IDEMOED.webp";
import wichacks27Categories from "@/assets/images/projects/wichacks-2027/wichacks-categories.webp";
import wichacks27Sheet from "@/assets/images/projects/wichacks-2027/sheet-full.webp";
import wichacks27Banner from "@/assets/images/projects/wichacks-2027/registration-banner.webp";
import wichacks1 from "@/assets/images/projects/wichacks1.png";
import wichacks2 from "@/assets/images/projects/wichacks2.png";
import bakery from "@/assets/images/projects/bakery-window.png";
import bakeryCards from "@/assets/images/projects/bakery-business-cards.png";
import bakeryMenu from "@/assets/images/projects/bakery-menu.png";
import bakeryPack from "@/assets/images/projects/bakery-packaging.png";
import cards1 from "@/assets/images/projects/cards-1.png";
import cards2 from "@/assets/images/projects/cards-2.png";
import cards3 from "@/assets/images/projects/cards-3.png";
import cardBox from "@/assets/images/projects/card-box-back.png";
import brewscape from "@/assets/images/projects/brewscape-logos.png";
import brewscapeProduct from "@/assets/images/projects/brewscape-product.jpg";
import brewscapeBox from "@/assets/images/projects/brewscape-box.jpg";
import book from "@/assets/images/projects/book-mock.jpg";
import bookCover from "@/assets/images/projects/book-cover.png";
import arirang from "@/assets/images/projects/arirang1.jpg";
import arirang2 from "@/assets/images/projects/arirang2.jpg";
import typeOutside from "@/assets/images/projects/type-outside.jpg";
import typeStacked from "@/assets/images/projects/type-stacked.jpg";
import typeInside from "@/assets/images/projects/type-inside.jpg";

export type DesignFrame = {
  format: "polaroid" | "photostrip" | "sticker";
  images: string[];
};

export type DesignPiece = {
  id: string;
  title: string;
  year: string;
  yearSort: number;
  caption: string;
  tools: string[];
  frames: DesignFrame[];
  accent: "red" | "blue" | "green";
  href?: string;
  rotation?: number;
};

// Frame assignments follow the original image ratios: square/portrait → Polaroid, landscape → strip.
export const designPieces: DesignPiece[] = [
  {
    id: "wichacks-2027",
    title: "WiCHacks 2027 Website, Swag & Promotional Material",
    year: "Aug.-Dec. 2026",
    yearSort: 2027,
    caption: "Website design, illustrations/vector designs for swag, & promotional materials for WiCHacks 2027.",
    tools: [],
    frames: [
      { format: "polaroid", images: [wichacks27Categories] },
      { format: "polaroid", images: [wichacks27Sheet] },
      { format: "polaroid", images: [wichacks27Banner] },
      { format: "sticker", images: [wichacks27Demo] },
    ],
    accent: "blue",
    rotation: -2,
  },
  {
    id: "arirang",
    title: "ARIRANG Tour Stickers",
    year: "April 2026",
    yearSort: 2026.04,
    caption: "Freebie stickers for the Arlington tour stop.. Korean themes + western motifs.",
    tools: ["Procreate"],
    frames: [
      { format: "photostrip", images: [arirang, arirang2] },
    ],
    accent: "red",
    rotation: -4,
  },
  {
    id: "wichacks",
    title: "WiCHacks 2026 Website & Branding",
    year: "Oct. 2025 - Feb. 2026",
    yearSort: 2026.02,
    caption: "Widget's Garden Party.. designed, illustrated, & coded the whole site + assets.",
    tools: ["Figma", "Procreate", "React", "SCSS"],
    frames: [
      { format: "polaroid", images: [wichacks1] },
      { format: "polaroid", images: [wichacks2] },
    ],
    accent: "green",
    rotation: 3,
  },
  {
    id: "bakery",
    title: "East Village Bakery Branding",
    year: "March-May 2025",
    yearSort: 2025.05,
    caption: "Lower East Side storefront energy.. packaging, menu, + identity.",
    tools: ["Illustrator", "Photoshop", "InDesign", "Figma", "Procreate"],
    frames: [
      { format: "photostrip", images: [bakery, bakeryCards] },
      { format: "photostrip", images: [bakeryPack, bakeryMenu] },
    ],
    accent: "blue",
    rotation: -2,
    href: "https://drive.google.com/file/d/1-dMqCF2-9r-2OTymnIYrRmv6NGrycT5_/view?usp=sharing",
  },
  {
    id: "book-jacket",
    title: "Physical Craft Book Jacket",
    year: "Feb.-March 2025",
    yearSort: 2025.03,
    caption: "Don't Fear the Reaper cover.. paper cuts + ink splatters.",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    frames: [
      { format: "photostrip", images: [book, bookCover] },
    ],
    accent: "red",
    rotation: 4,
  },
  {
    id: "card-game",
    title: "Illustrated Card Game",
    year: "Jan.-Feb. 2025",
    yearSort: 2025.02,
    caption: "Hand-illustrated fantasy cards.. Sushi Go! style scoring.",
    tools: ["Procreate", "Illustrator", "InDesign"],
    frames: [
      { format: "photostrip", images: [cardBox] },
      { format: "polaroid", images: [cards1] },
      { format: "polaroid", images: [cards2] },
      { format: "polaroid", images: [cards3] },
    ],
    accent: "red",
    rotation: -5,
  },
  {
    id: "brewscape",
    title: "BrewScape Tea Branding",
    year: "March-April 2024",
    yearSort: 2024.04,
    caption: "Earthy tea brand.. custom wordmark + fish teabag illustrations.",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    frames: [
      { format: "polaroid", images: [brewscape] },
      { format: "photostrip", images: [brewscapeProduct] },
      { format: "polaroid", images: [brewscapeBox] },
    ],
    accent: "green",
    rotation: 2,
    href: "https://drive.google.com/file/d/1oXKeAFa19YhbUjvZy_7piz4aISLeEAR-/view",
  },
  {
    id: "typography",
    title: "Typography Research Brochure",
    year: "March 2024",
    yearSort: 2024.03,
    caption: "Times New Roman deep dive.. every layout piece made from type.",
    tools: ["InDesign", "Photoshop"],
    frames: [
      { format: "photostrip", images: [typeOutside, typeStacked, typeInside] },
    ],
    accent: "blue",
    rotation: -3,
  },
];
