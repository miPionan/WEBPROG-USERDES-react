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

// Character infoboxes (2nd reference photo)
export const characterInfo = {
  "yi-sang": {
    color: "#d4e1e8",
    colorName: "Dreamy Gray",
    affiliation: [
      "Limbus Company",
      "League of Nine Littérateurs (Former)",
      "New League of Nine Littérateurs (Former)",
      "S Corp.'s Pi Circle (Former)",
    ],
    gender: "Male",
    height: "175cm, 5'9\"",
    birthday: "January 1st",
    district: "District 19, S Corp.",
    relations: [
      "LCB (Colleagues)",
      "League of Nine (Former Compatriots)",
      "Sang Yi (Mirror Self)",
    ],
    literarySource: "The Wings",
    voiceActor: "Min Seung-woo",
  },
  "don-quixote": {
    color: "#ffef23",
    colorName: "Oblivion Yellow",
    affiliation: ["Limbus Company", "La Manchaland (former)"],
    gender: "Female",
    height: "158cm, 5'2\"",
    birthday: "March 3rd",
    district: "District 16, P Corp.",
    relations: ["LCB (Colleagues)", "Don Quixote (Father)", "La Manchaland (Family)"],
    literarySource: "The Ingenious Gentleman Don Quixote of La Mancha",
    voiceActor: "Kim Yee-lim",
  },
};

// Audio
export const audioSections = [
  {
    title: "Main Songs",
    songs: [
      {
        name: "Hero",
        url: "#",
        cover: "Hero cover image",
        description:
          "Main Theme Song and Track that plays in the background during the final boss of Canto VII: The Dream Ending. A song by Mili.",
      },
      {
        name: "Pass On",
        url: "#",
        cover: "Pass On cover image",
        description: "The End Credit Song of Canto VII: The Dream Ending sung by Don Quixote.",
      },
    ],
  },
  {
    title: "Boss Themes",
    songs: [
      { name: "Boss 1 Battle", url: "#", description: "Boss Battle Music that plays at the Background when fighting the first boss: The Barber." },
      { name: "Boss 2 Battle", url: "#", description: "Boss Battle Music that plays at the Background when fighting the second boss: Dulcinea." },
      { name: "Boss 3 Battle", url: "#", description: "Boss Battle Music that plays at the Background when fighting the third and trio boss: The Barber, The Priest, and Dulcinea." },
      { name: "Boss 4 Battle", url: "#", description: "Boss Battle Music that plays at the Background when fighting the fourth boss: Sancho." },
    ],
  },
  {
    title: "Battle Themes",
    songs: ["A1", "A2", "B", "C", "D", "E1", "E2", "F1", "F2", "G1", "G2"].map((code) => ({
      name: "Battle Theme " + code,
      url: "#",
      description: "",
    })),
  },
];

// Media cards
export const mediaCards = [
  { item: navItems.audio, title: "Audio", text: "Listen to the Main Theme Songs, Boss Theme, and Battle Themes that enhanced the Canto VII: The Dream Ending experience." },
  { item: navItems.sprites, title: "Character Sprites", text: "Look at the individual Character Sprites that was featured in Canto VII: The Dream Ending." },
  { item: navItems.art, title: "Environmental Art", text: "Look at the beauty of the Environmental Art of Canto VII: The Dream Ending." },
];

// Environmental art categories
export const artCategories = [
  { id: "district-16", title: "District 16", count: 6 },
  { id: "makeshift-tent", title: "Makeshift Tent", count: 2 },
  { id: "general", title: "General La Manchaland", count: 5 },
  { id: "area-1", title: "La Manchaland Area 1", count: 9 },
  { id: "area-2", title: "La Manchaland Area 2", count: 4 },
  { id: "area-3", title: "La Manchaland Area 3", count: 4 },
  { id: "play-sets", title: "Play Sets", count: 12 },
  { id: "places-of-the-past", title: "Places of the Past", count: 7 },
  { id: "fathoms", title: "Fathoms of the Ego", count: 11 },
];