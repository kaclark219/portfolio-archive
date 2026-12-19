import type { CurrentlyItem } from "./types";

import perfectStormImg from "@/assets/images/currently/perfectstorm.webp";
import pokopiaImg from "@/assets/images/currently/pokopiaImg.png";
import supernaturalImg from "@/assets/images/currently/supernaturalImg.png";
import dungeonCrawlerImg from "@/assets/images/currently/dungeonCrawlerImg.webp";

/** Edit this file to update the Currently section. */
export const currently: CurrentlyItem[] = [
  {
    id: "listening",
    label: "Listening",
    value: "Perfect Storm",
    detail: "TOMORROW X TOGETHER",
    accent: "blue",
    image: perfectStormImg,
  },
  {
    id: "playing",
    label: "Playing",
    value: "Pokémon Pokopia",
    detail: "Dazzling Decorations DLC",
    accent: "green",
    image: pokopiaImg,
  },
  {
    id: "watching",
    label: "(Re)watching",
    value: "Supernatural",
    detail: "Season 6",
    accent: "red",
    image: supernaturalImg,
  },
  {
    id: "reading",
    label: "Reading",
    value: "Dungeon Crawler Carl",
    detail: "Book 8 · Matt Dinniman",
    accent: "blue",
    image: dungeonCrawlerImg,
  },
];