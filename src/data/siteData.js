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

// Story
export const storyText = [
  "La Manchaland is an amusement park built and staffed entirely by Bloodfiends, specifically the Manchegan Bloodfiends, the Family of the First Kindred Don Quixote. Although it advertises itself to be \"a place of freedom to dream side-by-side with Bloodfiends\", at this point in time its staff are hostile to entering humans, attacking them and turning them into Bloodbags. Notably, all architecture in La Manchaland is composed of solidified human blood.",
  "The amusement park was theorized by the P Corp. Archival Department to have been constructed over 200 years in the past, but have only been starting to manifest in October 984. As of the events of Canto VII: The Dream Ending, it is an Urban Nightmare-class phenomenon.",
  "La Manchaland manifests once every day at around 1600 hours, during which time merry carnival music can be heard emanating from it. Music announcing closure will start playing 6 hours later, at 2200 hours, and the park disappears after a further 30 minutes. Individuals trapped within La Manchaland during closure will not be able to exit until its remanifestation the next day.",
  "La Manchaland is divided into four areas: Pretty and Wonderful (Area 1), For Your Mental Health (Area 2), Eternal Carnival (Area 3), and an unlabelled Area 4 in the center of the amusement park.",
  "Area 4, the Wheel of La Manchaland, is closed by a mechanism; a device is located in each of the other three areas, and must be activated to open the way to Area 4. Device activation progress resets after the park's disappearance, so all three devices have to be activated during one opening for Area 4 to be accessed.",
];

// Location boxes
export const manchalandLocation = {
  name: "La Manchaland",
  accent: "#b92623",
  rows: [["Status", "Destroyed"]],
  nameColor: "#b92623",
  cardColor: "#150d0d",
  members: [
    ["Don Quixote", "Founder"],
    ["The Barber", "Area 1 Overseer"],
    ["The Priest", "Area 2 Overseer"],
    ["Dulcinea", "Area 3 Overseer"],
    ["Sansón", "\"Guide\""],
    ["Sancho", "Former Manager"],
    ["Cassetti", "Former Area 3 Staff"],
  ],
};

// Park areas
export const areas = [
  {
    id: "1",
    label: "Area 1",
    location: {
      name: "Pretty and Wonderful (Area 1)",
      accent: "#b92623",
      rows: [
        ["Overseer", "The Barber"],
        ["Color Scheme", "Red"],
        ["Main Attraction", "Fantasy Blood-shooting"],
      ],
    },
  },
  {
    id: "2",
    label: "Area 2",
    location: {
      name: "For Your Mental Health (Area 2)",
      accent: "#6f8fa6",
      rows: [
        ["Overseer", "The Priest"],
        ["Color Scheme", "Blue-grey"],
        ["Main Attraction", "The Haunted: Bloody Mary"],
      ],
    },
  },
  {
    id: "3",
    label: "Area 3",
    location: {
      name: "Eternal Carnival (Area 3)",
      accent: "#a23fc4",
      rows: [
        ["Overseer", "Dulcinea"],
        ["Color Scheme", "Purple"],
        ["Notable", "Everlasting parade"],
      ],
    },
  },
  {
    id: "4",
    label: "Area 4",
    location: {
      name: "Area 4 (The Wheel of La Manchaland)",
      accent: "#e6c200",
      rows: [
        ["Resident", "Don Quixote"],
        ["Appearance", "Ferris wheel resembling a tattered windmill"],
        ["Map Color", "Black silhouette framed in yellow"],
      ],
    },
  },
];