'use strict';
// Fifty reading words from the family-supplied Book 1 vocabulary guide.
const MTH_WORDS = [
  {
    "id": "mth1-0",
    "collection": "mth1",
    "chapter": 1,
    "chapterTitle": "Into the Woods",
    "word": "pretend",
    "meaning": "to act as if something is real when it is not",
    "example": "Annie loved pretend games.",
    "synonyms": [
      "make-believe",
      "act as if"
    ],
    "antonyms": [
      "be real"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 1,
    "pictureAtlas": "mth/book1-sheet1.webp",
    "pictureIndex": 0,
    "imageAlt": "Jiyu character vocabulary scene: pretend",
    "check": {
      "prompt": "Annie loved ___ games.",
      "form": "pretend"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-1",
    "collection": "mth1",
    "chapter": 1,
    "chapterTitle": "Into the Woods",
    "word": "disappear",
    "meaning": "to go away so you cannot be seen",
    "example": "But Annie had disappeared.",
    "synonyms": [
      "go away",
      "vanish"
    ],
    "antonyms": [
      "appear",
      "show up"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 1,
    "pictureAtlas": "mth/book1-sheet1.webp",
    "pictureIndex": 1,
    "imageAlt": "Jiyu character vocabulary scene: disappear",
    "check": {
      "prompt": "But Annie had ___.",
      "form": "disappeared"
    }
  },
  {
    "id": "mth1-2",
    "collection": "mth1",
    "chapter": 1,
    "chapterTitle": "Into the Woods",
    "word": "ladder",
    "meaning": "something with rungs that you climb up or down",
    "example": "She was pointing at a rope ladder.",
    "synonyms": [
      "steps",
      "stairway"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 1,
    "pictureAtlas": "mth/book1-sheet1.webp",
    "pictureIndex": 2,
    "imageAlt": "Jiyu character vocabulary scene: ladder",
    "check": {
      "prompt": "She was pointing at a rope ___.",
      "form": "ladder"
    }
  },
  {
    "id": "mth1-3",
    "collection": "mth1",
    "chapter": 1,
    "chapterTitle": "Into the Woods",
    "word": "groan",
    "meaning": "to make a low, unhappy sound because you are tired or upset",
    "example": "Jack groaned. “This better be good.”",
    "synonyms": [
      "moan",
      "sigh"
    ],
    "antonyms": [
      "cheer",
      "laugh"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 1,
    "pictureAtlas": "mth/book1-sheet1.webp",
    "pictureIndex": 3,
    "imageAlt": "Jiyu character vocabulary scene: groan",
    "check": {
      "prompt": "Jack ___. “This better be good.”",
      "form": "groaned"
    }
  },
  {
    "id": "mth1-4",
    "collection": "mth1",
    "chapter": 1,
    "chapterTitle": "Into the Woods",
    "word": "climb",
    "meaning": "to go up something using your hands and feet",
    "example": "She kept climbing.",
    "synonyms": [
      "go up",
      "scale"
    ],
    "antonyms": [
      "go down",
      "fall"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 1,
    "pictureAtlas": "mth/book1-sheet1.webp",
    "pictureIndex": 4,
    "imageAlt": "Jiyu character vocabulary scene: climb",
    "check": {
      "prompt": "She kept ___.",
      "form": "climbing"
    }
  },
  {
    "id": "mth1-5",
    "collection": "mth1",
    "chapter": 2,
    "chapterTitle": "The Monster",
    "word": "peer",
    "meaning": "to look closely and carefully, especially when something is hard to see",
    "example": "She was peering out the tree house window.",
    "synonyms": [
      "look",
      "squint"
    ],
    "antonyms": [
      "glance",
      "ignore"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 2,
    "pictureAtlas": "mth/book1-sheet1.webp",
    "pictureIndex": 5,
    "imageAlt": "Jiyu character vocabulary scene: peer",
    "check": {
      "prompt": "She was ___ out the tree house window.",
      "form": "peering"
    }
  },
  {
    "id": "mth1-6",
    "collection": "mth1",
    "chapter": 2,
    "chapterTitle": "The Monster",
    "word": "glance",
    "meaning": "to look quickly at something",
    "example": "He glanced around the tree house.",
    "synonyms": [
      "peek",
      "glimpse"
    ],
    "antonyms": [
      "stare",
      "examine"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 2,
    "pictureAtlas": "mth/book1-sheet1.webp",
    "pictureIndex": 6,
    "imageAlt": "Jiyu character vocabulary scene: glance",
    "check": {
      "prompt": "He ___ around the tree house.",
      "form": "glanced"
    }
  },
  {
    "id": "mth1-7",
    "collection": "mth1",
    "chapter": 2,
    "chapterTitle": "The Monster",
    "word": "grab",
    "meaning": "to take hold of something suddenly and quickly",
    "example": "Jack grabbed the book from her.",
    "synonyms": [
      "snatch",
      "take"
    ],
    "antonyms": [
      "drop",
      "let go"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 2,
    "pictureAtlas": "mth/book1-sheet1.webp",
    "pictureIndex": 7,
    "imageAlt": "Jiyu character vocabulary scene: grab",
    "check": {
      "prompt": "Jack ___ the book from her.",
      "form": "grabbed"
    }
  },
  {
    "id": "mth1-8",
    "collection": "mth1",
    "chapter": 2,
    "chapterTitle": "The Monster",
    "word": "creature",
    "meaning": "a living animal or an imaginary living being",
    "example": "A giant creature was gliding above the trees!",
    "synonyms": [
      "animal",
      "living being"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 2,
    "pictureAtlas": "mth/book1-sheet1.webp",
    "pictureIndex": 8,
    "imageAlt": "Jiyu character vocabulary scene: creature",
    "check": {
      "prompt": "A giant ___ was gliding above the trees!",
      "form": "creature"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-9",
    "collection": "mth1",
    "chapter": 2,
    "chapterTitle": "The Monster",
    "word": "soar",
    "meaning": "to fly high in the sky",
    "example": "The creature soared into the sky.",
    "synonyms": [
      "fly",
      "rise"
    ],
    "antonyms": [
      "fall",
      "drop"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 2,
    "pictureAtlas": "mth/book1-sheet1.webp",
    "pictureIndex": 9,
    "imageAlt": "Jiyu character vocabulary scene: soar",
    "check": {
      "prompt": "The creature ___ into the sky.",
      "form": "soared"
    }
  },
  {
    "id": "mth1-10",
    "collection": "mth1",
    "chapter": 3,
    "chapterTitle": "Where Is Here?",
    "word": "glide",
    "meaning": "to move smoothly through the air without flapping your wings",
    "example": "The Pteranodon glided down to the base of their tree.",
    "synonyms": [
      "slide",
      "float",
      "sail"
    ],
    "antonyms": [
      "bump",
      "stop",
      "crash"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 3,
    "pictureAtlas": "mth/book1-sheet2.webp",
    "pictureIndex": 0,
    "imageAlt": "Jiyu character vocabulary scene: glide",
    "check": {
      "prompt": "The Pteranodon ___ down to the base of their tree.",
      "form": "glided"
    }
  },
  {
    "id": "mth1-11",
    "collection": "mth1",
    "chapter": 3,
    "chapterTitle": "Where Is Here?",
    "word": "stammer",
    "meaning": "to have trouble saying words smoothly and repeat some sounds",
    "example": "“Wh-where are we?” stammered Jack.",
    "synonyms": [
      "stutter",
      "falter"
    ],
    "antonyms": [
      "speak smoothly"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 3,
    "pictureAtlas": "mth/book1-sheet2.webp",
    "pictureIndex": 1,
    "imageAlt": "Jiyu character vocabulary scene: stammer",
    "check": {
      "prompt": "“Wh-where are we?” ___ Jack.",
      "form": "stammered"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-12",
    "collection": "mth1",
    "chapter": 3,
    "chapterTitle": "Where Is Here?",
    "word": "vanish",
    "meaning": "to disappear suddenly",
    "example": "It vanished 65 million years ago.",
    "synonyms": [
      "disappear",
      "fade"
    ],
    "antonyms": [
      "appear",
      "come back"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 3,
    "pictureAtlas": "mth/book1-sheet2.webp",
    "pictureIndex": 2,
    "imageAlt": "Jiyu character vocabulary scene: vanish",
    "check": {
      "prompt": "It ___ 65 million years ago.",
      "form": "vanished"
    }
  },
  {
    "id": "mth1-13",
    "collection": "mth1",
    "chapter": 3,
    "chapterTitle": "Where Is Here?",
    "word": "bold",
    "meaning": "brave and not afraid",
    "example": "She stepped boldly up to the ancient creature.",
    "synonyms": [
      "brave",
      "confident"
    ],
    "antonyms": [
      "shy",
      "scared"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 3,
    "pictureAtlas": "mth/book1-sheet2.webp",
    "pictureIndex": 3,
    "imageAlt": "Jiyu character vocabulary scene: bold",
    "check": {
      "prompt": "She stepped ___ up to the ancient creature.",
      "form": "boldly"
    }
  },
  {
    "id": "mth1-14",
    "collection": "mth1",
    "chapter": 3,
    "chapterTitle": "Where Is Here?",
    "word": "ancient",
    "meaning": "very, very old",
    "example": "She stepped boldly up to the ancient creature.",
    "synonyms": [
      "old",
      "historic"
    ],
    "antonyms": [
      "new",
      "modern"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 3,
    "pictureAtlas": "mth/book1-sheet2.webp",
    "pictureIndex": 4,
    "imageAlt": "Jiyu character vocabulary scene: ancient",
    "check": {
      "prompt": "She stepped boldly up to the ___ creature.",
      "form": "ancient"
    }
  },
  {
    "id": "mth1-15",
    "collection": "mth1",
    "chapter": 4,
    "chapterTitle": "Henry",
    "word": "gasp",
    "meaning": "to take a sudden, quick breath because you are surprised",
    "example": "Jack gasped as Annie held out her hand.",
    "synonyms": [
      "take a sharp breath"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 4,
    "pictureAtlas": "mth/book1-sheet2.webp",
    "pictureIndex": 5,
    "imageAlt": "Jiyu character vocabulary scene: gasp",
    "check": {
      "prompt": "Jack ___ as Annie held out her hand.",
      "form": "gasped"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-16",
    "collection": "mth1",
    "chapter": 4,
    "chapterTitle": "Henry",
    "word": "snort",
    "meaning": "to make a short, noisy breath through your nose",
    "example": "Jack snorted “He’s no dog, Annie.”",
    "synonyms": [
      "snuffle",
      "grunt"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 4,
    "pictureAtlas": "mth/book1-sheet2.webp",
    "pictureIndex": 6,
    "imageAlt": "Jiyu character vocabulary scene: snort",
    "check": {
      "prompt": "Jack ___ “He’s no dog, Annie.”",
      "form": "snorted"
    }
  },
  {
    "id": "mth1-17",
    "collection": "mth1",
    "chapter": 4,
    "chapterTitle": "Henry",
    "word": "fuzz",
    "meaning": "very fine, soft little hairs on a surface",
    "example": "A thin layer of fuzz covered the Pteranodon’s skin.",
    "synonyms": [
      "fluff",
      "fine hair"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 4,
    "pictureAtlas": "mth/book1-sheet2.webp",
    "pictureIndex": 7,
    "imageAlt": "Jiyu character vocabulary scene: fuzz",
    "check": {
      "prompt": "A thin layer of ___ covered the Pteranodon’s skin.",
      "form": "fuzz"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-18",
    "collection": "mth1",
    "chapter": 4,
    "chapterTitle": "Henry",
    "word": "mutant",
    "meaning": "a living thing with a change in the genes that help shape its body",
    "example": "“Maybe he’s a mutant,” Jack said.",
    "synonyms": [
      "changed organism"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 4,
    "pictureAtlas": "mth/book1-sheet2.webp",
    "pictureIndex": 8,
    "imageAlt": "Jiyu character vocabulary scene: mutant",
    "check": {
      "prompt": "“Maybe he’s a ___,” Jack said.",
      "form": "mutant"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-19",
    "collection": "mth1",
    "chapter": 4,
    "chapterTitle": "Henry",
    "word": "jaw",
    "meaning": "the bones that hold your teeth and help your mouth open and close",
    "example": "His long jaws were opening and closing.",
    "synonyms": [
      "jawbone"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 4,
    "pictureAtlas": "mth/book1-sheet2.webp",
    "pictureIndex": 9,
    "imageAlt": "Jiyu character vocabulary scene: jaw",
    "check": {
      "prompt": "His long ___ were opening and closing.",
      "form": "jaws"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-20",
    "collection": "mth1",
    "chapter": 5,
    "chapterTitle": "Gold in the Grass",
    "word": "scramble",
    "meaning": "to move quickly over rough ground using your hands and feet",
    "example": "Jack scrambled after her.",
    "synonyms": [
      "climb quickly",
      "hurry"
    ],
    "antonyms": [
      "walk slowly",
      "linger"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 5,
    "pictureAtlas": "mth/book1-sheet3.webp",
    "pictureIndex": 0,
    "imageAlt": "Jiyu character vocabulary scene: scramble",
    "check": {
      "prompt": "Jack ___ after her.",
      "form": "scrambled"
    }
  },
  {
    "id": "mth1-21",
    "collection": "mth1",
    "chapter": 5,
    "chapterTitle": "Gold in the Grass",
    "word": "kneel",
    "meaning": "to put one or both knees on the ground",
    "example": "Jack kneeled behind a fat bush.",
    "synonyms": [
      "go down on your knees"
    ],
    "antonyms": [
      "stand up"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 5,
    "pictureAtlas": "mth/book1-sheet3.webp",
    "pictureIndex": 1,
    "imageAlt": "Jiyu character vocabulary scene: kneel",
    "check": {
      "prompt": "Jack ___ behind a fat bush.",
      "form": "kneeled"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-22",
    "collection": "mth1",
    "chapter": 5,
    "chapterTitle": "Gold in the Grass",
    "word": "medallion",
    "meaning": "a large decorative medal, sometimes worn on a chain",
    "example": "A gold medallion was engraved with a letter M.",
    "synonyms": [
      "medal",
      "pendant"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 5,
    "pictureAtlas": "mth/book1-sheet3.webp",
    "pictureIndex": 2,
    "imageAlt": "Jiyu character vocabulary scene: medallion",
    "check": {
      "prompt": "A gold ___ was engraved with a letter M.",
      "form": "medallion"
    }
  },
  {
    "id": "mth1-23",
    "collection": "mth1",
    "chapter": 5,
    "chapterTitle": "Gold in the Grass",
    "word": "engrave",
    "meaning": "to cut a design or letters into a hard surface",
    "example": "A letter was engraved on the medallion.",
    "synonyms": [
      "carve",
      "etch"
    ],
    "antonyms": [
      "erase",
      "remove"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 5,
    "pictureAtlas": "mth/book1-sheet3.webp",
    "pictureIndex": 3,
    "imageAlt": "Jiyu character vocabulary scene: engrave",
    "check": {
      "prompt": "A letter was ___ on the medallion.",
      "form": "engraved"
    }
  },
  {
    "id": "mth1-24",
    "collection": "mth1",
    "chapter": 5,
    "chapterTitle": "Gold in the Grass",
    "word": "gaze",
    "meaning": "to look steadily at something for a while",
    "example": "The Triceratops gazed calmly at Annie.",
    "synonyms": [
      "stare",
      "look"
    ],
    "antonyms": [
      "glance",
      "look away"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 5,
    "pictureAtlas": "mth/book1-sheet3.webp",
    "pictureIndex": 4,
    "imageAlt": "Jiyu character vocabulary scene: gaze",
    "check": {
      "prompt": "The Triceratops ___ calmly at Annie.",
      "form": "gazed"
    }
  },
  {
    "id": "mth1-25",
    "collection": "mth1",
    "chapter": 6,
    "chapterTitle": "Dinosaur Valley",
    "word": "bellow",
    "meaning": "to make a very loud, deep shout or animal call",
    "example": "The dinosaur was bellowing like a tuba.",
    "synonyms": [
      "roar",
      "shout"
    ],
    "antonyms": [
      "whisper",
      "murmur"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 6,
    "pictureAtlas": "mth/book1-sheet3.webp",
    "pictureIndex": 5,
    "imageAlt": "Jiyu character vocabulary scene: bellow",
    "check": {
      "prompt": "The dinosaur was ___ like a tuba.",
      "form": "bellowing"
    }
  },
  {
    "id": "mth1-26",
    "collection": "mth1",
    "chapter": 6,
    "chapterTitle": "Dinosaur Valley",
    "word": "crawl",
    "meaning": "to move on your hands and knees",
    "example": "Annie started to crawl toward Jack.",
    "synonyms": [
      "creep",
      "drag oneself"
    ],
    "antonyms": [
      "walk",
      "run"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 6,
    "pictureAtlas": "mth/book1-sheet3.webp",
    "pictureIndex": 6,
    "imageAlt": "Jiyu character vocabulary scene: crawl",
    "check": {
      "prompt": "Annie started to ___ toward Jack.",
      "form": "crawl"
    }
  },
  {
    "id": "mth1-27",
    "collection": "mth1",
    "chapter": 6,
    "chapterTitle": "Dinosaur Valley",
    "word": "colony",
    "meaning": "a group of animals living together in one place",
    "example": "The Anatosauruses lived in colonies.",
    "synonyms": [
      "community",
      "group"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 6,
    "pictureAtlas": "mth/book1-sheet3.webp",
    "pictureIndex": 7,
    "imageAlt": "Jiyu character vocabulary scene: colony",
    "check": {
      "prompt": "The Anatosauruses lived in ___.",
      "form": "colonies"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-28",
    "collection": "mth1",
    "chapter": 6,
    "chapterTitle": "Dinosaur Valley",
    "word": "waddle",
    "meaning": "to walk with short steps while swaying from side to side",
    "example": "The dinosaur waddled after Annie.",
    "synonyms": [
      "sway",
      "totter"
    ],
    "antonyms": [
      "stride",
      "march"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 6,
    "pictureAtlas": "mth/book1-sheet3.webp",
    "pictureIndex": 8,
    "imageAlt": "Jiyu character vocabulary scene: waddle",
    "check": {
      "prompt": "The dinosaur ___ after Annie.",
      "form": "waddled"
    }
  },
  {
    "id": "mth1-29",
    "collection": "mth1",
    "chapter": 6,
    "chapterTitle": "Dinosaur Valley",
    "word": "dangling",
    "meaning": "hanging loosely, often swinging a little",
    "example": "Two tiny arms were dangling loosely.",
    "synonyms": [
      "hanging",
      "swinging"
    ],
    "antonyms": [
      "firmly fixed"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 6,
    "pictureAtlas": "mth/book1-sheet3.webp",
    "pictureIndex": 9,
    "imageAlt": "Jiyu character vocabulary scene: dangling",
    "check": {
      "prompt": "Two tiny arms were ___ loosely.",
      "form": "dangling"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-30",
    "collection": "mth1",
    "chapter": 7,
    "chapterTitle": "Ready, Set, Go!",
    "word": "dash",
    "meaning": "to run very quickly",
    "example": "They dashed down the hill together.",
    "synonyms": [
      "run fast",
      "sprint"
    ],
    "antonyms": [
      "walk",
      "stroll"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 7,
    "pictureAtlas": "mth/book1-sheet4.webp",
    "pictureIndex": 0,
    "imageAlt": "Jiyu character vocabulary scene: dash",
    "check": {
      "prompt": "They ___ down the hill together.",
      "form": "dashed"
    }
  },
  {
    "id": "mth1-31",
    "collection": "mth1",
    "chapter": 7,
    "chapterTitle": "Ready, Set, Go!",
    "word": "hunch",
    "meaning": "to bend your back and shoulders forward and down",
    "example": "The two of them hunched down.",
    "synonyms": [
      "crouch",
      "bend"
    ],
    "antonyms": [
      "straighten",
      "stand tall"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 7,
    "pictureAtlas": "mth/book1-sheet4.webp",
    "pictureIndex": 1,
    "imageAlt": "Jiyu character vocabulary scene: hunch",
    "check": {
      "prompt": "The two of them ___ down.",
      "form": "hunched"
    }
  },
  {
    "id": "mth1-32",
    "collection": "mth1",
    "chapter": 7,
    "chapterTitle": "Ready, Set, Go!",
    "word": "warn",
    "meaning": "to tell someone about danger before it happens",
    "example": "Jack warned Annie not to go near the dinosaur.",
    "synonyms": [
      "alert",
      "caution"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 7,
    "pictureAtlas": "mth/book1-sheet4.webp",
    "pictureIndex": 2,
    "imageAlt": "Jiyu character vocabulary scene: warn",
    "check": {
      "prompt": "Jack ___ Annie not to go near the dinosaur.",
      "form": "warned"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-33",
    "collection": "mth1",
    "chapter": 7,
    "chapterTitle": "Ready, Set, Go!",
    "word": "charge",
    "meaning": "to rush forward with great force",
    "example": "He charged down the hill.",
    "synonyms": [
      "rush",
      "attack"
    ],
    "antonyms": [
      "retreat",
      "withdraw"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 7,
    "pictureAtlas": "mth/book1-sheet4.webp",
    "pictureIndex": 3,
    "imageAlt": "Jiyu character vocabulary scene: charge",
    "check": {
      "prompt": "He ___ down the hill.",
      "form": "charged"
    }
  },
  {
    "id": "mth1-34",
    "collection": "mth1",
    "chapter": 7,
    "chapterTitle": "Ready, Set, Go!",
    "word": "scoop",
    "meaning": "to pick something up with a curved hand or a scoop",
    "example": "He scooped up his backpack.",
    "synonyms": [
      "gather",
      "grab"
    ],
    "antonyms": [
      "drop",
      "release"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 7,
    "pictureAtlas": "mth/book1-sheet4.webp",
    "pictureIndex": 4,
    "imageAlt": "Jiyu character vocabulary scene: scoop",
    "check": {
      "prompt": "He ___ up his backpack.",
      "form": "scooped"
    }
  },
  {
    "id": "mth1-35",
    "collection": "mth1",
    "chapter": 8,
    "chapterTitle": "A Giant Shadow",
    "word": "panic",
    "meaning": "to suddenly feel so afraid that it is hard to think clearly",
    "example": "Don’t panic. Think.",
    "synonyms": [
      "fear",
      "freak out"
    ],
    "antonyms": [
      "calm down",
      "relax"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 8,
    "pictureAtlas": "mth/book1-sheet4.webp",
    "pictureIndex": 5,
    "imageAlt": "Jiyu character vocabulary scene: panic",
    "check": {
      "prompt": "Don’t ___. Think.",
      "form": "panic"
    }
  },
  {
    "id": "mth1-36",
    "collection": "mth1",
    "chapter": 8,
    "chapterTitle": "A Giant Shadow",
    "word": "stampede",
    "meaning": "to rush together in a frightened group",
    "example": "The Anatosauruses might stampede.",
    "synonyms": [
      "rush in a group"
    ],
    "antonyms": [
      "stay still"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 8,
    "pictureAtlas": "mth/book1-sheet4.webp",
    "pictureIndex": 6,
    "imageAlt": "Jiyu character vocabulary scene: stampede",
    "check": {
      "prompt": "The Anatosauruses might ___.",
      "form": "stampede"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-37",
    "collection": "mth1",
    "chapter": 8,
    "chapterTitle": "A Giant Shadow",
    "word": "wander",
    "meaning": "to walk around without a clear plan of where to go",
    "example": "The Tyrannosaurus wandered closer to the hill.",
    "synonyms": [
      "roam",
      "drift"
    ],
    "antonyms": [
      "stay",
      "remain"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 8,
    "pictureAtlas": "mth/book1-sheet4.webp",
    "pictureIndex": 7,
    "imageAlt": "Jiyu character vocabulary scene: wander",
    "check": {
      "prompt": "The Tyrannosaurus ___ closer to the hill.",
      "form": "wandered"
    }
  },
  {
    "id": "mth1-38",
    "collection": "mth1",
    "chapter": 8,
    "chapterTitle": "A Giant Shadow",
    "word": "peek",
    "meaning": "to take a quick or secret look from a hiding place",
    "example": "Jack peeked out at the giant monster.",
    "synonyms": [
      "glance",
      "peep",
      "spy"
    ],
    "antonyms": [
      "stare",
      "gaze",
      "ignore"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 8,
    "pictureAtlas": "mth/book1-sheet4.webp",
    "pictureIndex": 8,
    "imageAlt": "Jiyu character vocabulary scene: peek",
    "check": {
      "prompt": "Jack ___ out at the giant monster.",
      "form": "peeked"
    }
  },
  {
    "id": "mth1-39",
    "collection": "mth1",
    "chapter": 8,
    "chapterTitle": "A Giant Shadow",
    "word": "flap",
    "meaning": "to move wings or arms up and down",
    "example": "She was flapping her arms.",
    "synonyms": [
      "beat your wings",
      "wave your arms"
    ],
    "antonyms": [
      "hold still"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 8,
    "pictureAtlas": "mth/book1-sheet4.webp",
    "pictureIndex": 9,
    "imageAlt": "Jiyu character vocabulary scene: flap",
    "check": {
      "prompt": "She was ___ her arms.",
      "form": "flapping"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-40",
    "collection": "mth1",
    "chapter": 9,
    "chapterTitle": "The Amazing Ride",
    "word": "teeter",
    "meaning": "to sway or wobble as if you might fall",
    "example": "They teetered this way. Then that.",
    "synonyms": [
      "wobble",
      "sway"
    ],
    "antonyms": [
      "steady",
      "balance"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 9,
    "pictureAtlas": "mth/book1-sheet5.webp",
    "pictureIndex": 0,
    "imageAlt": "Jiyu character vocabulary scene: teeter",
    "check": {
      "prompt": "They ___ this way. Then that.",
      "form": "teetered"
    }
  },
  {
    "id": "mth1-41",
    "collection": "mth1",
    "chapter": 9,
    "chapterTitle": "The Amazing Ride",
    "word": "steady",
    "meaning": "to make yourself or something firm and balanced",
    "example": "The Pteranodon steadied himself.",
    "synonyms": [
      "stabilize",
      "balance"
    ],
    "antonyms": [
      "unbalance"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 9,
    "pictureAtlas": "mth/book1-sheet5.webp",
    "pictureIndex": 1,
    "imageAlt": "Jiyu character vocabulary scene: steady",
    "check": {
      "prompt": "The Pteranodon ___ himself.",
      "form": "steadied"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-42",
    "collection": "mth1",
    "chapter": 9,
    "chapterTitle": "The Amazing Ride",
    "word": "leap",
    "meaning": "to make a big, quick jump",
    "example": "Jack leaped to the ladder.",
    "synonyms": [
      "jump",
      "spring"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 9,
    "pictureAtlas": "mth/book1-sheet5.webp",
    "pictureIndex": 2,
    "imageAlt": "Jiyu character vocabulary scene: leap",
    "check": {
      "prompt": "Jack ___ to the ladder.",
      "form": "leaped"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-43",
    "collection": "mth1",
    "chapter": 9,
    "chapterTitle": "The Amazing Ride",
    "word": "wobbly",
    "meaning": "shaky and not firm or balanced",
    "example": "His legs were wobbly.",
    "synonyms": [
      "shaky",
      "unsteady"
    ],
    "antonyms": [
      "steady",
      "firm"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 9,
    "pictureAtlas": "mth/book1-sheet5.webp",
    "pictureIndex": 3,
    "imageAlt": "Jiyu character vocabulary scene: wobbly",
    "check": {
      "prompt": "His legs were ___.",
      "form": "wobbly"
    }
  },
  {
    "id": "mth1-44",
    "collection": "mth1",
    "chapter": 9,
    "chapterTitle": "The Amazing Ride",
    "word": "bolt",
    "meaning": "to run away suddenly and quickly",
    "example": "Jack bolted to the ladder.",
    "synonyms": [
      "dash",
      "sprint"
    ],
    "antonyms": [
      "walk",
      "stroll"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 9,
    "pictureAtlas": "mth/book1-sheet5.webp",
    "pictureIndex": 4,
    "imageAlt": "Jiyu character vocabulary scene: bolt",
    "check": {
      "prompt": "Jack ___ to the ladder.",
      "form": "bolted"
    }
  },
  {
    "id": "mth1-45",
    "collection": "mth1",
    "chapter": 10,
    "chapterTitle": "Home Before Dark",
    "word": "dazed",
    "meaning": "confused and unable to think clearly",
    "example": "Jack still felt dazed.",
    "synonyms": [
      "stunned",
      "confused"
    ],
    "antonyms": [
      "alert",
      "clear-headed"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 10,
    "pictureAtlas": "mth/book1-sheet5.webp",
    "pictureIndex": 5,
    "imageAlt": "Jiyu character vocabulary scene: dazed",
    "check": {
      "prompt": "Jack still felt ___.",
      "form": "dazed"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-46",
    "collection": "mth1",
    "chapter": 10,
    "chapterTitle": "Home Before Dark",
    "word": "shrug",
    "meaning": "to raise your shoulders to show you do not know or are not sure",
    "example": "“But it’s the same time as when we left,” said Jack. Annie shrugged.",
    "synonyms": [
      "raise your shoulders"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 10,
    "pictureAtlas": "mth/book1-sheet5.webp",
    "pictureIndex": 6,
    "imageAlt": "Jiyu character vocabulary scene: shrug",
    "check": {
      "prompt": "“But it’s the same time as when we left,” said Jack. Annie ___.",
      "form": "shrugged"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-47",
    "collection": "mth1",
    "chapter": 10,
    "chapterTitle": "Home Before Dark",
    "word": "tingle",
    "meaning": "to feel little prickles, as if tiny pins are touching your skin",
    "example": "Jack felt the engraving of the letter M. It made Jack’s fingers tingle.",
    "synonyms": [
      "prickle"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 10,
    "pictureAtlas": "mth/book1-sheet5.webp",
    "pictureIndex": 7,
    "imageAlt": "Jiyu character vocabulary scene: tingle",
    "check": {
      "prompt": "Jack felt the engraving of the letter M. It made Jack’s fingers ___.",
      "form": "tingle"
    },
    "note": "Meaning, word forms, or related words clarified for the reading context. The source PDF is a family-supplied vocabulary guide."
  },
  {
    "id": "mth1-48",
    "collection": "mth1",
    "chapter": 10,
    "chapterTitle": "Home Before Dark",
    "word": "clasp",
    "meaning": "to hold something tightly in your hand or arms",
    "example": "Jack reached into his pocket. He clasped the gold medallion.",
    "synonyms": [
      "grip",
      "hold"
    ],
    "antonyms": [
      "release",
      "let go"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 10,
    "pictureAtlas": "mth/book1-sheet5.webp",
    "pictureIndex": 8,
    "imageAlt": "Jiyu character vocabulary scene: clasp",
    "check": {
      "prompt": "Jack reached into his pocket. He ___ the gold medallion.",
      "form": "clasped"
    }
  },
  {
    "id": "mth1-49",
    "collection": "mth1",
    "chapter": 10,
    "chapterTitle": "Home Before Dark",
    "word": "reach",
    "meaning": "to stretch your arm or hand toward something",
    "example": "Jack reached into his pocket.",
    "synonyms": [
      "stretch",
      "extend"
    ],
    "antonyms": [
      "withdraw",
      "pull back"
    ],
    "cardRounds": 3,
    "book": "Magic Tree House #1 · Dinosaurs Before Dark",
    "source": "Family-supplied reading notes",
    "sourcePage": 10,
    "pictureAtlas": "mth/book1-sheet5.webp",
    "pictureIndex": 9,
    "imageAlt": "Jiyu character vocabulary scene: reach",
    "check": {
      "prompt": "Jack ___ into his pocket.",
      "form": "reached"
    }
  }
];
