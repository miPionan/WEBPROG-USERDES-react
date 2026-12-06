// Navigation
export const navItems = {
  story: { label: "Story", view: "story" },
  areas: { label: "Park Areas", view: "areas" },
  characters: { label: "Characters", view: "characters" },
  media: { label: "Media", view: "media" },
  dungeon: { label: "Dungeon", view: "dungeon" },
  audio: { label: "Audio", view: "audio" },
  sprites: { label: "Character Sprites", view: "sprites" },
  art: { label: "Environmental Art", view: "art" },
};

// Which pages show as buttons in the header for each page
export const childrenOf = {
  home: [navItems.story, navItems.areas, navItems.characters, navItems.media],
  story: [navItems.dungeon],
  media: [navItems.audio, navItems.sprites, navItems.art],
};

// Home
export const homeText = [
  "La ManchaWiki is a dedicated wiki to the events of Canto VII: The Dream Ending, a story chapter in the game Limbus Company by ProjectMoon.",
  "It features the Story, Individual Park Areas, The Characters, and Media containing music, sprites, and art that contributed to the world building and beauty of La Manchaland.",
  "All parts of the website contains spoilers before and after the Canto VII: The Dream Ending.",
];