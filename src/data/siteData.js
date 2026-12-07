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
    image: "/img/Areas/area-1.png",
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
    image: "/img/Areas/area-2.png",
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
    image: "/img/Areas/area-3.png",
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
    image: "/img/Areas/area-4.png",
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

// Character infoboxes
export const characterInfo = {
  "yisang": {
    image: "img/Character-poster/yisang-poster.png",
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
  "faust": {
    image: "img/Character-poster/faust-poster.jpg",
    color: " #ffb1b4",
    colorName: "Cerebral Pink",
    affiliation: [
      "Limbus Company"
    ],
    gender: "Female",
    height: "174cm, 5'8\"",
    birthday: "February 2nd",
    relations: [
      "LCB (Colleagues)",
      "The Gesellschaft",
      "Hohenheim (Colleague)",
    ],
    literarySource: "Faust",
    voiceActor: "Park Ji-yoon",
  },
  "donquixote": {
    image: "img/Character-poster/donquixote-poster.png",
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
  "ryoshu": {
    image: "img/Character-poster/ryoshu-poster.jpg",
    color: " #cf0000",
    colorName: "Smoky Scarlet",
    affiliation: [
      "Limbus Company",
      "The House of Spiders (Former)",
    ],
    gender: "Female",
    height: "172cm, 5'8\"",
    birthday: "April 4th, 957",
    district: "None (The House of Spiders)",
    relations: [
      "LCB (Colleagues)",
      "Araya (Daughter)",
      "Nursefathers (Parents, mentors)",
    ],
    literarySource: "Hell Screen",
    voiceActor: "Yi Sae-ah",
  },
  "meursault": {
    image: "img/Character-poster/meursault-poster.jpg",
    color: "  #293b95",
    colorName: "Decay Blue",
    affiliation: [
      "Limbus Company",
      "N Corp. (Grand Magasin Sisyphe; Former)"
    ],
    gender: "Male",
    height: "188cm, 6'2\"",
    birthday: "May 5th",
    district: "District 14, N Corp.",
    relations: [
      "LCB (Colleagues)",
      "Unnamed mother",
      "Unnamed father",
      "Jeanne (Ex-lover)",
    ],
    literarySource: "The Stranger",
    voiceActor: "Kwon Sung-hyuk",
  },
  "honglu": {
    image: "img/Character-poster/honglu-poster.jpg",
    color: "#5bffde",
    colorName: "Naive Cyan",
    affiliation: [
      "Limbus Company",
      "H Corp.",
      "Daguanyuan",
    ],
    gender: "Male",
    height: "178cm, 5'10\"",
    birthday: "June 6th",
    district: "District 8, H Corp.",
    relations: [
      "LCB (Colleagues)",
      "Jia Family",
      "Xiren (Maidservant)",
      "Lin Daiyu (Childhood friend)",
      "Xue Baochai (Ex-betrothed)",
    ],
    literarySource: "Dream of the Red Chamber",
    voiceActor: "Kim Sin-woo",
  },
  "heathcliff": {
    image: "img/Character-poster/heathcliff-poster.jpg",
    color: "#4e3076",
    colorName: "Furious Violet",
    affiliation: [
      "Limbus Company",
      "Wuthering Heights (Former)",
      "Dead Rabbits (Former)",
    ],
    gender: "Male",
    height: "180cm, 5'11\"",
    birthday: "July 7th",
    district: "District 20, T Corp.",
    relations: [
      "LCB (Colleagues)",
      "Catherine (Lover)",
      "Nelly (Former caretaker)",
      "Mr. Earnshaw (Guardian)",
      "Hindley (Former housemate)",
      "Matthew (Former boss)",
    ],
    literarySource: "Wuthering Heights",
    voiceActor: "Hong Seung-hyo",
  },
  "ishmael": {
    image: "img/Character-poster/ishmael-poster.jpg",
    color: "#ff9500",
    colorName: "Isolate Orange",
    affiliation: [
      "Limbus Company",
      "The Pequod (Former)",
    ],
    gender: "Female",
    height: "171cm, 5'7\"",
    birthday: "August 8th",
    district: "District 21, U Corp.",
    relations: [
      "LCB (Colleagues)",
      "Ahab (Former Captain)",
      "The Pequod",
    ],
    literarySource: "Moby-Dick; or, The Whale",
    voiceActor: "Jang Ye-na",
  },
  "rodion": {
    image: "img/Character-poster/rodion-poster.jpg",
    color: "#820000",
    colorName: "Lusty Burgundy",
    affiliation: [
      "Limbus Company",
      "Yurodiviye (Former)",
    ],
    gender: "Female",
    height: "183cm, 6'0\"",
    birthday: "September 9th",
    district: "District 25, Y Corp.",
    relations: [
      "LCB (Colleagues)",
      "Sonya (Old friend, former comrade)",
    ],
    literarySource: "Crime and Punishment",
    voiceActor: "Yoon A-young",
  },
  "sinclair": {
    image: "img/Character-poster/sinclair-poster.jpg",
    color: "#8b9c15",
    colorName: "Immature Green",
    affiliation: [
      "Limbus Company",
    ],
    gender: "Male",
    height: "163 cm, 5'4\"",
    birthday: "November 11th",
    district: "District 11, K Corp.",
    relations: [
      "LCB (Colleagues)",
      "Sinclair's Family",
      "Demian (Friend, former schoolmate)",
      "Kromer (Former classmate)",
      "Jia Xichun (Bestie)",
    ],
    literarySource: "Demian: The Story of Emil Sinclair's Youth",
    voiceActor: "Kim Da-ol",
  },
  "outis": {
    image: "img/Character-poster/outis-poster.png",
    color: " #325339",
    colorName: "Militant Olive",
    affiliation: [
      "Limbus Company",
    ],
    gender: "Female",
    height: "175cm, 5'9\"",
    birthday: "December 12th",
    relations: [
      "LCB (Colleagues)",
    ],
    literarySource: "(The) Odyssey",
    voiceActor: "Kim Bo-na",
  },
   "gregor": {
    image: "img/Character-poster/gregor-poster.png",
    color: "#69350b",
    colorName: "Verminous Brown",
    affiliation: [
      "Limbus Company",
      "Old G Corp. (Former)",
    ],
    gender: "Male",
    height: "167cm, 5'6\"",
    birthday: "February 29th",
    district: "District 7, Old G Corp.",
    relations: [
      "LCB (Colleagues)",
      "Hermann (Mother)",
      "Younger Sister",
    ],
    literarySource: "The Metamorphosis",
    voiceActor: "Choi Han",
  },
  "kindred": {
    image: "img/Character-poster/present-kindreed-sprite.png",
    occupation: [
      "La Manchaland",
    ],
    affiliation: [
      "La Manchaland",
    ],
    gender: "Male",
    relations: [
      "Sancho (Kindred)",
      "La Manchaland",
      "Bari (Close friend)",
      "Cassetti (Child)",
    ],
    firstAppearance: "Canto VII: The Dream Ending",
    status: "Deceased",
    voiceActor: "Ryu Seung Gon",
  },
  "dulcinea": {
    image: "img/Character-poster/dulcinea-sprite.png",
    occupation: [
      "La Manchaland Overseeer",
    ],
    affiliation: [
      "La Manchaland",
    ],
    gender: "Female",
    relations: [
      "Don Quixote (Father)",
      "Sancho (Kindred)",
      "The Barber (Kindred)",
      "The Priest (Kindred)",
      "Cassetti (Former parade partner)",
    ],
    firstAppearance: "Canto VII: The Dream Ending",
    status: "Deceased",
    voiceActor: "Bang Yeon Ji",
  },
  "barber": {
    image: "img/Character-poster/barber-sprite.png",
    occupation: [
      "La Manchaland Overseeer",
    ],
    affiliation: [
      "La Manchaland",
    ],
    gender: "Female",
    relations: [
      "Don Quixote (Father)",
      "Dulcinea (Family)",
      "Sancho (Family)",
      "The Priest (Family)",
    ],
    firstAppearance: "Canto VII: The Dream Ending",
    status: "Deceased",
    voiceActor: "Bang Yeon Ji",
  },
  "priest": {
    image: "img/Character-poster/priest-sprite.png",
    occupation: [
      "La Manchaland Overseeer",
    ],
    affiliation: [
      "La Manchaland",
    ],
    gender: "Male",
    relations: [
      "Don Quixote (Father)",
      "Dulcinea (Family)",
      "Sancho (Family)",
      "The Barber (Family)",
    ],
    firstAppearance: "Canto VII: The Dream Ending",
    status: "Deceased",
    voiceActor: "Ryu Seung Gon",
  },
  "bari": {
    image: "img/Character-poster/bari-sprite.png",
    occupation: [
      "Fixer",
    ],
    gender: "Female",
    relations: [
      "Don Quixote (Close friend)",
      "Sancho (Companion)",
    ],
    firstAppearance: "Canto VII: The Dream Ending",
    status: "Unknown, likely alive",
    voiceActor: "Lee Bo-hee",
  },
  "sanson": {
    image: "img/Character-poster/sanson-sprite.png",
    affiliation: [
      "Those who will be sovereigns of a Star",
      "La Manchaland (Former)",
    ],
    gender: "Male",
    relations: [
      "Demian (Associate)",
      "Rim (Associate)",
      "Don Quixote (Subject of interest)",
    ],
    firstAppearance: "Canto VII: The Dream Ending",
    status: "Alive",
    voiceActor: "Kim Young Sun",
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