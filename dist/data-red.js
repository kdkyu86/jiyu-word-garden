'use strict';
// Twelve ten-word units adapted from the family-supplied Red workbook.
const RED_WORDS = [
  {
    "id": "vwr1-0",
    "collection": "vwr-unit1",
    "unit": 1,
    "word": "sharp",
    "partOfSpeech": "adjective",
    "meaning": "having an edge or a point that can cut",
    "example": "The knife is sharp.",
    "synonyms": [
      "pointed"
    ],
    "antonyms": [
      "dull"
    ],
    "book": "Vocabulary Workshop · Red · Unit 1",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 8,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit1.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of sharp",
    "cardRounds": 3,
    "check": {
      "prompt": "The knife is ___.",
      "form": "sharp"
    }
  },
  {
    "id": "vwr1-1",
    "collection": "vwr-unit1",
    "unit": 1,
    "word": "bold",
    "partOfSpeech": "adjective",
    "meaning": "brave and confident",
    "example": "The bold girl spoke first.",
    "synonyms": [
      "brave"
    ],
    "antonyms": [
      "timid"
    ],
    "book": "Vocabulary Workshop · Red · Unit 1",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 8,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit1.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of bold",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ girl spoke first.",
      "form": "bold"
    }
  },
  {
    "id": "vwr1-2",
    "collection": "vwr-unit1",
    "unit": 1,
    "word": "stare",
    "partOfSpeech": "verb",
    "meaning": "to look at someone or something for a long time",
    "example": "He stared at the cat.",
    "synonyms": [
      "gaze"
    ],
    "antonyms": [
      "glance (look briefly)"
    ],
    "book": "Vocabulary Workshop · Red · Unit 1",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 8,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit1.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of stare",
    "cardRounds": 3,
    "check": {
      "prompt": "He ___ at the cat.",
      "form": "stared"
    }
  },
  {
    "id": "vwr1-3",
    "collection": "vwr-unit1",
    "unit": 1,
    "word": "coward",
    "partOfSpeech": "noun",
    "meaning": "a person who is not brave",
    "example": "He was called a coward for running away.",
    "synonyms": [],
    "antonyms": [
      "hero"
    ],
    "book": "Vocabulary Workshop · Red · Unit 1",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 8,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit1.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of coward",
    "cardRounds": 3,
    "check": {
      "prompt": "He was called a ___ for running away.",
      "form": "coward"
    }
  },
  {
    "id": "vwr1-4",
    "collection": "vwr-unit1",
    "unit": 1,
    "word": "flee",
    "partOfSpeech": "verb",
    "meaning": "to run away from danger or trouble",
    "example": "The rabbit tried to flee from the fox.",
    "synonyms": [
      "run away"
    ],
    "antonyms": [
      "stay"
    ],
    "book": "Vocabulary Workshop · Red · Unit 1",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 9,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit1.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of flee",
    "cardRounds": 3,
    "check": {
      "prompt": "The rabbit tried to ___ from the fox.",
      "form": "flee"
    }
  },
  {
    "id": "vwr1-5",
    "collection": "vwr-unit1",
    "unit": 1,
    "word": "grin",
    "partOfSpeech": "verb / noun",
    "meaning": "to smile widely in a happy way (verb); a wide smile (noun)",
    "example": "He gave a big grin after winning the game.",
    "synonyms": [
      "smile widely (verb)",
      "smile (noun)"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 1",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 9,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit1.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of grin",
    "cardRounds": 3,
    "check": {
      "prompt": "He gave a big ___ after winning the game.",
      "form": "grin"
    }
  },
  {
    "id": "vwr1-6",
    "collection": "vwr-unit1",
    "unit": 1,
    "word": "fortune",
    "partOfSpeech": "noun",
    "meaning": "a large amount of money; also, good luck",
    "example": "He found a small fortune in the old box.",
    "synonyms": [
      "luck (good-luck sense)"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 1",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 9,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit1.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of fortune",
    "cardRounds": 3,
    "check": {
      "prompt": "He found a small ___ in the old box.",
      "form": "fortune"
    }
  },
  {
    "id": "vwr1-7",
    "collection": "vwr-unit1",
    "unit": 1,
    "word": "sneaky",
    "partOfSpeech": "adjective",
    "meaning": "trying to do something in a clever and secret way",
    "example": "The sneaky cat took the fish when no one was looking.",
    "synonyms": [
      "secretive"
    ],
    "antonyms": [
      "honest"
    ],
    "book": "Vocabulary Workshop · Red · Unit 1",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 9,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit1.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of sneaky",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ cat took the fish when no one was looking.",
      "form": "sneaky"
    }
  },
  {
    "id": "vwr1-8",
    "collection": "vwr-unit1",
    "unit": 1,
    "word": "empty",
    "partOfSpeech": "adjective",
    "meaning": "having nothing inside; not full",
    "example": "The box is empty.",
    "synonyms": [
      "blank"
    ],
    "antonyms": [
      "full"
    ],
    "book": "Vocabulary Workshop · Red · Unit 1",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 10,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit1.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of empty",
    "cardRounds": 3,
    "check": {
      "prompt": "The box is ___.",
      "form": "empty"
    }
  },
  {
    "id": "vwr1-9",
    "collection": "vwr-unit1",
    "unit": 1,
    "word": "gasp",
    "partOfSpeech": "verb / noun",
    "meaning": "to suddenly take in air because of surprise or shock (verb); a quick breath (noun)",
    "example": "She let out a gasp when she saw the snake.",
    "synonyms": [
      "quick breath (noun)"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 1",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 10,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit1.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of gasp",
    "cardRounds": 3,
    "check": {
      "prompt": "She let out a ___ when she saw the snake.",
      "form": "gasp"
    }
  },
  {
    "id": "vwr2-0",
    "collection": "vwr-unit2",
    "unit": 2,
    "word": "host",
    "partOfSpeech": "noun",
    "meaning": "a person who entertains guests",
    "example": "Our host served cookies and juice.",
    "synonyms": [],
    "antonyms": [
      "guest"
    ],
    "book": "Vocabulary Workshop · Red · Unit 2",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 24,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit2.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of host",
    "cardRounds": 3,
    "check": {
      "prompt": "Our ___ served cookies and juice.",
      "form": "host"
    }
  },
  {
    "id": "vwr2-1",
    "collection": "vwr-unit2",
    "unit": 2,
    "word": "scold",
    "partOfSpeech": "verb",
    "meaning": "to tell someone angrily that they have done something wrong",
    "example": "Mom had to scold Ben for drawing on the wall.",
    "synonyms": [
      "correct"
    ],
    "antonyms": [
      "praise"
    ],
    "book": "Vocabulary Workshop · Red · Unit 2",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 24,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit2.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of scold",
    "cardRounds": 3,
    "check": {
      "prompt": "Mom had to ___ Ben for drawing on the wall.",
      "form": "scold"
    }
  },
  {
    "id": "vwr2-2",
    "collection": "vwr-unit2",
    "unit": 2,
    "word": "rude",
    "partOfSpeech": "adjective",
    "meaning": "having bad manners",
    "example": "It is rude to cut in line.",
    "synonyms": [
      "impolite"
    ],
    "antonyms": [
      "polite"
    ],
    "book": "Vocabulary Workshop · Red · Unit 2",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 24,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit2.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of rude",
    "cardRounds": 3,
    "check": {
      "prompt": "It is ___ to cut in line.",
      "form": "rude"
    }
  },
  {
    "id": "vwr2-3",
    "collection": "vwr-unit2",
    "unit": 2,
    "word": "serious",
    "partOfSpeech": "adjective",
    "meaning": "not joking",
    "example": "Lena had a serious look during the meeting.",
    "synonyms": [],
    "antonyms": [
      "playful"
    ],
    "book": "Vocabulary Workshop · Red · Unit 2",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 24,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit2.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of serious",
    "cardRounds": 3,
    "check": {
      "prompt": "Lena had a ___ look during the meeting.",
      "form": "serious"
    }
  },
  {
    "id": "vwr2-4",
    "collection": "vwr-unit2",
    "unit": 2,
    "word": "dart",
    "partOfSpeech": "verb",
    "meaning": "to move quickly and suddenly",
    "example": "The rabbit darted across the grass.",
    "synonyms": [
      "rush"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 2",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 25,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit2.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of dart",
    "cardRounds": 3,
    "check": {
      "prompt": "The rabbit ___ across the grass.",
      "form": "darted"
    }
  },
  {
    "id": "vwr2-5",
    "collection": "vwr-unit2",
    "unit": 2,
    "word": "sly",
    "partOfSpeech": "adjective",
    "meaning": "clever and tricky",
    "example": "The sly fox hid behind the bush.",
    "synonyms": [
      "sneaky"
    ],
    "antonyms": [
      "honest"
    ],
    "book": "Vocabulary Workshop · Red · Unit 2",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 25,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit2.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of sly",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ fox hid behind the bush.",
      "form": "sly"
    }
  },
  {
    "id": "vwr2-6",
    "collection": "vwr-unit2",
    "unit": 2,
    "word": "fog",
    "partOfSpeech": "noun",
    "meaning": "a cloud of tiny drops of water close to the ground or water",
    "example": "Thick fog covered the lake in the morning.",
    "synonyms": [
      "mist"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 2",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 25,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit2.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of fog",
    "cardRounds": 3,
    "check": {
      "prompt": "Thick ___ covered the lake in the morning.",
      "form": "fog"
    }
  },
  {
    "id": "vwr2-7",
    "collection": "vwr-unit2",
    "unit": 2,
    "word": "gulp",
    "partOfSpeech": "verb / noun",
    "meaning": "to swallow quickly or in large amounts (verb); a large swallow (noun)",
    "example": "He took a big gulp of water after the race.",
    "synonyms": [
      "swallow"
    ],
    "antonyms": [
      "sip"
    ],
    "book": "Vocabulary Workshop · Red · Unit 2",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 25,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit2.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of gulp",
    "cardRounds": 3,
    "check": {
      "prompt": "He took a big ___ of water after the race.",
      "form": "gulp"
    }
  },
  {
    "id": "vwr2-8",
    "collection": "vwr-unit2",
    "unit": 2,
    "word": "weary",
    "partOfSpeech": "adjective",
    "meaning": "very tired",
    "example": "After the long walk, the weary girl sat down to rest.",
    "synonyms": [
      "tired"
    ],
    "antonyms": [
      "energetic"
    ],
    "book": "Vocabulary Workshop · Red · Unit 2",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 26,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit2.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of weary",
    "cardRounds": 3,
    "check": {
      "prompt": "After the long walk, the ___ girl sat down to rest.",
      "form": "weary"
    }
  },
  {
    "id": "vwr2-9",
    "collection": "vwr-unit2",
    "unit": 2,
    "word": "upset",
    "partOfSpeech": "adjective",
    "meaning": "sad, angry, or worried",
    "example": "Lily felt upset when she lost her favorite toy.",
    "synonyms": [
      "unhappy"
    ],
    "antonyms": [
      "calm"
    ],
    "book": "Vocabulary Workshop · Red · Unit 2",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 26,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit2.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of upset",
    "cardRounds": 3,
    "check": {
      "prompt": "Lily felt ___ when she lost her favorite toy.",
      "form": "upset"
    }
  },
  {
    "id": "vwr3-0",
    "collection": "vwr-unit3",
    "unit": 3,
    "word": "market",
    "partOfSpeech": "noun",
    "meaning": "a place where people buy and sell food or goods",
    "example": "We walked to the market for fruit and bread.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 3",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 43,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit3.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of market",
    "cardRounds": 3,
    "check": {
      "prompt": "We walked to the ___ for fruit and bread.",
      "form": "market"
    }
  },
  {
    "id": "vwr3-1",
    "collection": "vwr-unit3",
    "unit": 3,
    "word": "seller",
    "partOfSpeech": "noun",
    "meaning": "a person who gives something in return for money",
    "example": "The seller gave us change after we paid.",
    "synonyms": [],
    "antonyms": [
      "buyer"
    ],
    "book": "Vocabulary Workshop · Red · Unit 3",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 43,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit3.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of seller",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ gave us change after we paid.",
      "form": "seller"
    }
  },
  {
    "id": "vwr3-2",
    "collection": "vwr-unit3",
    "unit": 3,
    "word": "area",
    "partOfSpeech": "noun",
    "meaning": "a particular space, region, or section",
    "example": "This area is for reading and quiet work.",
    "synonyms": [
      "place"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 3",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 43,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit3.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of area",
    "cardRounds": 3,
    "check": {
      "prompt": "This ___ is for reading and quiet work.",
      "form": "area"
    }
  },
  {
    "id": "vwr3-3",
    "collection": "vwr-unit3",
    "unit": 3,
    "word": "price",
    "partOfSpeech": "noun",
    "meaning": "the amount of money you have to pay for something",
    "example": "The price of the toy was too high for me.",
    "synonyms": [
      "cost"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 3",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 43,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit3.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of price",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ of the toy was too high for me.",
      "form": "price"
    }
  },
  {
    "id": "vwr3-4",
    "collection": "vwr-unit3",
    "unit": 3,
    "word": "ripe",
    "partOfSpeech": "adjective",
    "meaning": "fully grown and ready to be eaten",
    "example": "The ripe peach was sweet and juicy.",
    "synonyms": [],
    "antonyms": [
      "unripe"
    ],
    "book": "Vocabulary Workshop · Red · Unit 3",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 44,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit3.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of ripe",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ peach was sweet and juicy.",
      "form": "ripe"
    }
  },
  {
    "id": "vwr3-5",
    "collection": "vwr-unit3",
    "unit": 3,
    "word": "rapid",
    "partOfSpeech": "adjective",
    "meaning": "very quick",
    "example": "The rabbit made a rapid jump into the grass.",
    "synonyms": [
      "fast"
    ],
    "antonyms": [
      "slow"
    ],
    "book": "Vocabulary Workshop · Red · Unit 3",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 44,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit3.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of rapid",
    "cardRounds": 3,
    "check": {
      "prompt": "The rabbit made a ___ jump into the grass.",
      "form": "rapid"
    }
  },
  {
    "id": "vwr3-6",
    "collection": "vwr-unit3",
    "unit": 3,
    "word": "surround",
    "partOfSpeech": "verb",
    "meaning": "to be on all sides of someone or something",
    "example": "Green hills surround the village.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 3",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 44,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit3.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of surround",
    "cardRounds": 3,
    "check": {
      "prompt": "Green hills ___ the village.",
      "form": "surround"
    }
  },
  {
    "id": "vwr3-7",
    "collection": "vwr-unit3",
    "unit": 3,
    "word": "complain",
    "partOfSpeech": "verb",
    "meaning": "to say that something is wrong",
    "example": "Some students complain when the line is too long.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 3",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 40,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit3.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of complain",
    "cardRounds": 3,
    "check": {
      "prompt": "Some students ___ when the line is too long.",
      "form": "complain"
    }
  },
  {
    "id": "vwr3-8",
    "collection": "vwr-unit3",
    "unit": 3,
    "word": "yank",
    "partOfSpeech": "verb",
    "meaning": "to pull something in a sharp, sudden way",
    "example": "Do not yank the dog's leash.",
    "synonyms": [
      "pull"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 3",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 45,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit3.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of yank",
    "cardRounds": 3,
    "check": {
      "prompt": "Do not ___ the dog's leash.",
      "form": "yank"
    }
  },
  {
    "id": "vwr3-9",
    "collection": "vwr-unit3",
    "unit": 3,
    "word": "gather",
    "partOfSpeech": "verb",
    "meaning": "to collect or pick things up",
    "example": "We gather shells on the beach.",
    "synonyms": [
      "collect"
    ],
    "antonyms": [
      "scatter"
    ],
    "book": "Vocabulary Workshop · Red · Unit 3",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 40,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit3.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of gather",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ shells on the beach.",
      "form": "gather"
    }
  },
  {
    "id": "vwr4-0",
    "collection": "vwr-unit4",
    "unit": 4,
    "word": "temperature",
    "partOfSpeech": "noun",
    "meaning": "how hot or cold something is",
    "example": "The temperature is high this afternoon.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 4",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 59,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit4.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of temperature",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ is high this afternoon.",
      "form": "temperature"
    }
  },
  {
    "id": "vwr4-1",
    "collection": "vwr-unit4",
    "unit": 4,
    "word": "protect",
    "partOfSpeech": "verb",
    "meaning": "to keep safe from harm",
    "example": "This hat will protect my face from the sun.",
    "synonyms": [
      "guard"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 4",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 62,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit4.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of protect",
    "cardRounds": 3,
    "check": {
      "prompt": "This hat will ___ my face from the sun.",
      "form": "protect"
    }
  },
  {
    "id": "vwr4-2",
    "collection": "vwr-unit4",
    "unit": 4,
    "word": "hunt",
    "partOfSpeech": "verb",
    "meaning": "to look hard for something",
    "example": "We hunt for shells by the beach.",
    "synonyms": [
      "search"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 4",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 62,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit4.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of hunt",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ for shells by the beach.",
      "form": "hunt"
    }
  },
  {
    "id": "vwr4-3",
    "collection": "vwr-unit4",
    "unit": 4,
    "word": "fierce",
    "partOfSpeech": "adjective",
    "meaning": "strong and dangerous",
    "example": "The fierce tiger showed its sharp teeth.",
    "synonyms": [
      "wild"
    ],
    "antonyms": [
      "gentle"
    ],
    "book": "Vocabulary Workshop · Red · Unit 4",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 62,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit4.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of fierce",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ tiger showed its sharp teeth.",
      "form": "fierce"
    }
  },
  {
    "id": "vwr4-4",
    "collection": "vwr-unit4",
    "unit": 4,
    "word": "huddle",
    "partOfSpeech": "verb",
    "meaning": "to gather close together",
    "example": "The ducklings huddle near their mother.",
    "synonyms": [
      "gather"
    ],
    "antonyms": [
      "scatter"
    ],
    "book": "Vocabulary Workshop · Red · Unit 4",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 63,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit4.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of huddle",
    "cardRounds": 3,
    "check": {
      "prompt": "The ducklings ___ near their mother.",
      "form": "huddle"
    }
  },
  {
    "id": "vwr4-5",
    "collection": "vwr-unit4",
    "unit": 4,
    "word": "howl",
    "partOfSpeech": "verb",
    "meaning": "to make a loud, wailing cry",
    "example": "Wolves howl at night.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 4",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 63,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit4.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of howl",
    "cardRounds": 3,
    "check": {
      "prompt": "Wolves ___ at night.",
      "form": "howl"
    }
  },
  {
    "id": "vwr4-6",
    "collection": "vwr-unit4",
    "unit": 4,
    "word": "freezing",
    "partOfSpeech": "adjective",
    "meaning": "very cold",
    "example": "The lemonade is freezing and very cold.",
    "synonyms": [
      "cold"
    ],
    "antonyms": [
      "warm"
    ],
    "book": "Vocabulary Workshop · Red · Unit 4",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 63,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit4.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of freezing",
    "cardRounds": 3,
    "check": {
      "prompt": "The lemonade is ___ and very cold.",
      "form": "freezing"
    }
  },
  {
    "id": "vwr4-7",
    "collection": "vwr-unit4",
    "unit": 4,
    "word": "hatch",
    "partOfSpeech": "verb",
    "meaning": "to come out of an egg",
    "example": "Tiny chicks hatch from the eggs.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 4",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 63,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit4.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of hatch",
    "cardRounds": 3,
    "check": {
      "prompt": "Tiny chicks ___ from the eggs.",
      "form": "hatch"
    }
  },
  {
    "id": "vwr4-8",
    "collection": "vwr-unit4",
    "unit": 4,
    "word": "cozy",
    "partOfSpeech": "adjective",
    "meaning": "warm and snug",
    "example": "The tent feels cozy and warm.",
    "synonyms": [
      "snug"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 4",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 64,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit4.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of cozy",
    "cardRounds": 3,
    "check": {
      "prompt": "The tent feels ___ and warm.",
      "form": "cozy"
    }
  },
  {
    "id": "vwr4-9",
    "collection": "vwr-unit4",
    "unit": 4,
    "word": "slide",
    "partOfSpeech": "verb",
    "meaning": "to move smoothly across a surface",
    "example": "The children slide down the red slide.",
    "synonyms": [
      "glide"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 4",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 64,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit4.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of slide",
    "cardRounds": 3,
    "check": {
      "prompt": "The children ___ down the red slide.",
      "form": "slide"
    }
  },
  {
    "id": "vwr5-0",
    "collection": "vwr-unit5",
    "unit": 5,
    "word": "chatter",
    "partOfSpeech": "verb",
    "meaning": "to talk quickly about unimportant things",
    "example": "The children chatter on the bus.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 5",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 78,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit5.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of chatter",
    "cardRounds": 3,
    "check": {
      "prompt": "The children ___ on the bus.",
      "form": "chatter"
    }
  },
  {
    "id": "vwr5-1",
    "collection": "vwr-unit5",
    "unit": 5,
    "word": "swift",
    "partOfSpeech": "adjective",
    "meaning": "moving or able to move very quickly",
    "example": "The swift rabbit ran across the grass.",
    "synonyms": [
      "fast"
    ],
    "antonyms": [
      "slow"
    ],
    "book": "Vocabulary Workshop · Red · Unit 5",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 81,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit5.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of swift",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ rabbit ran across the grass.",
      "form": "swift"
    }
  },
  {
    "id": "vwr5-2",
    "collection": "vwr-unit5",
    "unit": 5,
    "word": "peer",
    "partOfSpeech": "verb",
    "meaning": "to look hard, as if trying to see something clearly",
    "example": "We peer through the fence into the garden.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 5",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 81,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit5.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of peer",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ through the fence into the garden.",
      "form": "peer"
    }
  },
  {
    "id": "vwr5-3",
    "collection": "vwr-unit5",
    "unit": 5,
    "word": "stumble",
    "partOfSpeech": "verb",
    "meaning": "to lose balance and trip",
    "example": "I stumble over a rock on the path.",
    "synonyms": [
      "trip"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 5",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 81,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit5.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of stumble",
    "cardRounds": 3,
    "check": {
      "prompt": "I ___ over a rock on the path.",
      "form": "stumble"
    }
  },
  {
    "id": "vwr5-4",
    "collection": "vwr-unit5",
    "unit": 5,
    "word": "slippery",
    "partOfSpeech": "adjective",
    "meaning": "smooth, oily, or wet and very hard to hold onto",
    "example": "The fish is slippery in my hands.",
    "synonyms": [
      "slick"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 5",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 78,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit5.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of slippery",
    "cardRounds": 3,
    "check": {
      "prompt": "The fish is ___ in my hands.",
      "form": "slippery"
    }
  },
  {
    "id": "vwr5-5",
    "collection": "vwr-unit5",
    "unit": 5,
    "word": "blush",
    "partOfSpeech": "verb",
    "meaning": "to become red in the face",
    "example": "I blush when everyone sings to me.",
    "synonyms": [
      "redden"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 5",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 82,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit5.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of blush",
    "cardRounds": 3,
    "check": {
      "prompt": "I ___ when everyone sings to me.",
      "form": "blush"
    }
  },
  {
    "id": "vwr5-6",
    "collection": "vwr-unit5",
    "unit": 5,
    "word": "startle",
    "partOfSpeech": "verb",
    "meaning": "to surprise or frighten someone suddenly",
    "example": "The loud pop startles the baby.",
    "synonyms": [
      "surprise"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 5",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 82,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit5.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of startle",
    "cardRounds": 3,
    "check": {
      "prompt": "The loud pop ___ the baby.",
      "form": "startles"
    }
  },
  {
    "id": "vwr5-7",
    "collection": "vwr-unit5",
    "unit": 5,
    "word": "drench",
    "partOfSpeech": "verb",
    "meaning": "to make something completely wet",
    "example": "The rain drenched my socks.",
    "synonyms": [
      "soak"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 5",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 82,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit5.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of drench",
    "cardRounds": 3,
    "check": {
      "prompt": "The rain ___ my socks.",
      "form": "drenched"
    }
  },
  {
    "id": "vwr5-8",
    "collection": "vwr-unit5",
    "unit": 5,
    "word": "dusk",
    "partOfSpeech": "noun",
    "meaning": "the time of day just before it gets dark",
    "example": "We walked home at dusk.",
    "synonyms": [
      "twilight"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 5",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 83,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit5.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of dusk",
    "cardRounds": 3,
    "check": {
      "prompt": "We walked home at ___.",
      "form": "dusk"
    }
  },
  {
    "id": "vwr5-9",
    "collection": "vwr-unit5",
    "unit": 5,
    "word": "doze",
    "partOfSpeech": "verb",
    "meaning": "to sleep lightly",
    "example": "Grandpa likes to doze in the chair.",
    "synonyms": [
      "nap"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 5",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 83,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit5.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of doze",
    "cardRounds": 3,
    "check": {
      "prompt": "Grandpa likes to ___ in the chair.",
      "form": "doze"
    }
  },
  {
    "id": "vwr6-0",
    "collection": "vwr-unit6",
    "unit": 6,
    "word": "squirm",
    "partOfSpeech": "verb",
    "meaning": "to turn or twist about",
    "example": "The puppy began to squirm in my arms.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 6",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 100,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit6.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of squirm",
    "cardRounds": 3,
    "check": {
      "prompt": "The puppy began to ___ in my arms.",
      "form": "squirm"
    }
  },
  {
    "id": "vwr6-1",
    "collection": "vwr-unit6",
    "unit": 6,
    "word": "burst",
    "partOfSpeech": "verb",
    "meaning": "to break open suddenly",
    "example": "The balloon burst with a loud pop.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 6",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 100,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit6.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of burst",
    "cardRounds": 3,
    "check": {
      "prompt": "The balloon ___ with a loud pop.",
      "form": "burst"
    }
  },
  {
    "id": "vwr6-2",
    "collection": "vwr-unit6",
    "unit": 6,
    "word": "tangle",
    "partOfSpeech": "noun",
    "meaning": "a twisted, confused mass",
    "example": "A tangle of string was on the floor.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 6",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 100,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit6.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of tangle",
    "cardRounds": 3,
    "check": {
      "prompt": "A ___ of string was on the floor.",
      "form": "tangle"
    }
  },
  {
    "id": "vwr6-3",
    "collection": "vwr-unit6",
    "unit": 6,
    "word": "examine",
    "partOfSpeech": "verb",
    "meaning": "to look at closely and carefully",
    "example": "We examine a leaf with a magnifying glass.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 6",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 100,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit6.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of examine",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ a leaf with a magnifying glass.",
      "form": "examine"
    }
  },
  {
    "id": "vwr6-4",
    "collection": "vwr-unit6",
    "unit": 6,
    "word": "judge",
    "partOfSpeech": "verb",
    "meaning": "to decide or give an opinion about something",
    "example": "The teacher will judge the art contest.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 6",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 101,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit6.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of judge",
    "cardRounds": 3,
    "check": {
      "prompt": "The teacher will ___ the art contest.",
      "form": "judge"
    }
  },
  {
    "id": "vwr6-5",
    "collection": "vwr-unit6",
    "unit": 6,
    "word": "space",
    "partOfSpeech": "noun",
    "meaning": "the distance or empty area between things",
    "example": "Leave some space between the chairs.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 6",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 101,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit6.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of space",
    "cardRounds": 3,
    "check": {
      "prompt": "Leave some ___ between the chairs.",
      "form": "space"
    }
  },
  {
    "id": "vwr6-6",
    "collection": "vwr-unit6",
    "unit": 6,
    "word": "fasten",
    "partOfSpeech": "verb",
    "meaning": "to tie, attach, or close firmly",
    "example": "Please fasten your seat belt.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 6",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 101,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit6.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of fasten",
    "cardRounds": 3,
    "check": {
      "prompt": "Please ___ your seat belt.",
      "form": "fasten"
    }
  },
  {
    "id": "vwr6-7",
    "collection": "vwr-unit6",
    "unit": 6,
    "word": "frantic",
    "partOfSpeech": "adjective",
    "meaning": "very worried or frightened and unable to stay calm",
    "example": "Mom felt frantic when the puppy ran away.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 6",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 101,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit6.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of frantic",
    "cardRounds": 3,
    "check": {
      "prompt": "Mom felt ___ when the puppy ran away.",
      "form": "frantic"
    }
  },
  {
    "id": "vwr6-8",
    "collection": "vwr-unit6",
    "unit": 6,
    "word": "shock",
    "partOfSpeech": "noun",
    "meaning": "a sudden upsetting or surprising event or experience",
    "example": "The loud thunder gave us a shock.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 6",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 102,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit6.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of shock",
    "cardRounds": 3,
    "check": {
      "prompt": "The loud thunder gave us a ___.",
      "form": "shock"
    }
  },
  {
    "id": "vwr6-9",
    "collection": "vwr-unit6",
    "unit": 6,
    "word": "spread",
    "partOfSpeech": "verb",
    "meaning": "to stretch out",
    "example": "We spread the picnic blanket on the grass.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 6",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (1).pdf",
    "sourcePage": 102,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit6.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of spread",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ the picnic blanket on the grass.",
      "form": "spread"
    }
  },
  {
    "id": "vwr7-0",
    "collection": "vwr-unit7",
    "unit": 7,
    "word": "timid",
    "partOfSpeech": "adjective",
    "meaning": "shy and easily frightened",
    "example": "The timid girl hid behind the curtain.",
    "synonyms": [
      "shy"
    ],
    "antonyms": [
      "brave"
    ],
    "book": "Vocabulary Workshop · Red · Unit 7",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 7,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit7.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of timid",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ girl hid behind the curtain.",
      "form": "timid"
    }
  },
  {
    "id": "vwr7-1",
    "collection": "vwr-unit7",
    "unit": 7,
    "word": "instrument",
    "partOfSpeech": "noun",
    "meaning": "an object used to make music",
    "example": "The guitar is my favorite instrument.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 7",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 7,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit7.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of instrument",
    "cardRounds": 3,
    "check": {
      "prompt": "The guitar is my favorite ___.",
      "form": "instrument"
    }
  },
  {
    "id": "vwr7-2",
    "collection": "vwr-unit7",
    "unit": 7,
    "word": "sway",
    "partOfSpeech": "verb",
    "meaning": "to move back and forth or from side to side",
    "example": "The flowers sway in the warm breeze.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 7",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 7,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit7.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of sway",
    "cardRounds": 3,
    "check": {
      "prompt": "The flowers ___ in the warm breeze.",
      "form": "sway"
    }
  },
  {
    "id": "vwr7-3",
    "collection": "vwr-unit7",
    "unit": 7,
    "word": "perform",
    "partOfSpeech": "verb",
    "meaning": "to present something to an audience",
    "example": "The band will perform on stage.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 7",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 7,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit7.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of perform",
    "cardRounds": 3,
    "check": {
      "prompt": "The band will ___ on stage.",
      "form": "perform"
    }
  },
  {
    "id": "vwr7-4",
    "collection": "vwr-unit7",
    "unit": 7,
    "word": "nervous",
    "partOfSpeech": "adjective",
    "meaning": "tense or upset",
    "example": "I feel nervous before the show.",
    "synonyms": [
      "tense"
    ],
    "antonyms": [
      "calm"
    ],
    "book": "Vocabulary Workshop · Red · Unit 7",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 8,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit7.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of nervous",
    "cardRounds": 3,
    "check": {
      "prompt": "I feel ___ before the show.",
      "form": "nervous"
    }
  },
  {
    "id": "vwr7-5",
    "collection": "vwr-unit7",
    "unit": 7,
    "word": "role",
    "partOfSpeech": "noun",
    "meaning": "a character or part played by an actor",
    "example": "She got the role of the princess.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 7",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 8,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit7.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of role",
    "cardRounds": 3,
    "check": {
      "prompt": "She got the ___ of the princess.",
      "form": "role"
    }
  },
  {
    "id": "vwr7-6",
    "collection": "vwr-unit7",
    "unit": 7,
    "word": "lively",
    "partOfSpeech": "adjective",
    "meaning": "cheerful and full of energy",
    "example": "The lively crowd danced and clapped.",
    "synonyms": [
      "cheerful"
    ],
    "antonyms": [
      "dull"
    ],
    "book": "Vocabulary Workshop · Red · Unit 7",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 8,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit7.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of lively",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ crowd danced and clapped.",
      "form": "lively"
    }
  },
  {
    "id": "vwr7-7",
    "collection": "vwr-unit7",
    "unit": 7,
    "word": "whirl",
    "partOfSpeech": "verb",
    "meaning": "to turn quickly in a circle",
    "example": "The dancer can whirl in a circle.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 7",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 8,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit7.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of whirl",
    "cardRounds": 3,
    "check": {
      "prompt": "The dancer can ___ in a circle.",
      "form": "whirl"
    }
  },
  {
    "id": "vwr7-8",
    "collection": "vwr-unit7",
    "unit": 7,
    "word": "shriek",
    "partOfSpeech": "verb",
    "meaning": "to let out a loud, sharp cry or sound",
    "example": "The baby may shriek when he is scared.",
    "synonyms": [
      "scream"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 7",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 9,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit7.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of shriek",
    "cardRounds": 3,
    "check": {
      "prompt": "The baby may ___ when he is scared.",
      "form": "shriek"
    }
  },
  {
    "id": "vwr7-9",
    "collection": "vwr-unit7",
    "unit": 7,
    "word": "applause",
    "partOfSpeech": "noun",
    "meaning": "clapping hands to show approval or enjoyment",
    "example": "The audience gave loud applause after the song.",
    "synonyms": [
      "clapping"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 7",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 9,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit7.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of applause",
    "cardRounds": 3,
    "check": {
      "prompt": "The audience gave loud ___ after the song.",
      "form": "applause"
    }
  },
  {
    "id": "vwr8-0",
    "collection": "vwr-unit8",
    "unit": 8,
    "word": "mischief",
    "partOfSpeech": "noun",
    "meaning": "playful behavior that often causes harm or trouble",
    "example": "The kittens got into mischief in the kitchen.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 8",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 23,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit8.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of mischief",
    "cardRounds": 3,
    "check": {
      "prompt": "The kittens got into ___ in the kitchen.",
      "form": "mischief"
    }
  },
  {
    "id": "vwr8-1",
    "collection": "vwr-unit8",
    "unit": 8,
    "word": "grateful",
    "partOfSpeech": "adjective",
    "meaning": "feeling or showing thanks for something kind",
    "example": "I felt grateful for my teacher's help.",
    "synonyms": [
      "thankful"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 8",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 23,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit8.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of grateful",
    "cardRounds": 3,
    "check": {
      "prompt": "I felt ___ for my teacher's help.",
      "form": "grateful"
    }
  },
  {
    "id": "vwr8-2",
    "collection": "vwr-unit8",
    "unit": 8,
    "word": "stun",
    "partOfSpeech": "verb",
    "meaning": "to shock or confuse",
    "example": "The loud crash can stun us.",
    "synonyms": [
      "shock"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 8",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 23,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit8.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of stun",
    "cardRounds": 3,
    "check": {
      "prompt": "The loud crash can ___ us.",
      "form": "stun"
    }
  },
  {
    "id": "vwr8-3",
    "collection": "vwr-unit8",
    "unit": 8,
    "word": "splendid",
    "partOfSpeech": "adjective",
    "meaning": "very beautiful or magnificent",
    "example": "The garden looked splendid in the sun.",
    "synonyms": [
      "magnificent"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 8",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 26,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit8.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of splendid",
    "cardRounds": 3,
    "check": {
      "prompt": "The garden looked ___ in the sun.",
      "form": "splendid"
    }
  },
  {
    "id": "vwr8-4",
    "collection": "vwr-unit8",
    "unit": 8,
    "word": "selfish",
    "partOfSpeech": "adjective",
    "meaning": "thinking only of yourself",
    "example": "It is selfish to keep every cookie.",
    "synonyms": [],
    "antonyms": [
      "unselfish"
    ],
    "book": "Vocabulary Workshop · Red · Unit 8",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 27,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit8.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of selfish",
    "cardRounds": 3,
    "check": {
      "prompt": "It is ___ to keep every cookie.",
      "form": "selfish"
    }
  },
  {
    "id": "vwr8-5",
    "collection": "vwr-unit8",
    "unit": 8,
    "word": "groan",
    "partOfSpeech": "verb",
    "meaning": "to make a deep, sad sound low in the throat",
    "example": "I groan when my knee hurts.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 8",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 27,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit8.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of groan",
    "cardRounds": 3,
    "check": {
      "prompt": "I ___ when my knee hurts.",
      "form": "groan"
    }
  },
  {
    "id": "vwr8-6",
    "collection": "vwr-unit8",
    "unit": 8,
    "word": "romp",
    "partOfSpeech": "verb",
    "meaning": "to play in a lively and noisy way",
    "example": "The puppies romp on the grass.",
    "synonyms": [
      "play"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 8",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 23,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit8.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of romp",
    "cardRounds": 3,
    "check": {
      "prompt": "The puppies ___ on the grass.",
      "form": "romp"
    }
  },
  {
    "id": "vwr8-7",
    "collection": "vwr-unit8",
    "unit": 8,
    "word": "stormy",
    "partOfSpeech": "adjective",
    "meaning": "having to do with storms",
    "example": "The afternoon became stormy and dark.",
    "synonyms": [],
    "antonyms": [
      "calm"
    ],
    "book": "Vocabulary Workshop · Red · Unit 8",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 27,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit8.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of stormy",
    "cardRounds": 3,
    "check": {
      "prompt": "The afternoon became ___ and dark.",
      "form": "stormy"
    }
  },
  {
    "id": "vwr8-8",
    "collection": "vwr-unit8",
    "unit": 8,
    "word": "delighted",
    "partOfSpeech": "adjective",
    "meaning": "very happy",
    "example": "We were delighted to see the surprise party.",
    "synonyms": [
      "happy"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 8",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 28,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit8.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of delighted",
    "cardRounds": 3,
    "check": {
      "prompt": "We were ___ to see the surprise party.",
      "form": "delighted"
    }
  },
  {
    "id": "vwr8-9",
    "collection": "vwr-unit8",
    "unit": 8,
    "word": "sprinkle",
    "partOfSpeech": "verb",
    "meaning": "to scatter something in drops or bits",
    "example": "Mom will sprinkle sugar on the cookies.",
    "synonyms": [
      "scatter"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 8",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 28,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit8.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of sprinkle",
    "cardRounds": 3,
    "check": {
      "prompt": "Mom will ___ sugar on the cookies.",
      "form": "sprinkle"
    }
  },
  {
    "id": "vwr9-0",
    "collection": "vwr-unit9",
    "unit": 9,
    "word": "jealous",
    "partOfSpeech": "adjective",
    "meaning": "unhappy because someone has something you want or can do something you want to do",
    "example": "Ben felt jealous of his friend's new bike.",
    "synonyms": [
      "envious"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 9",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 48,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit9.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of jealous",
    "cardRounds": 3,
    "check": {
      "prompt": "Ben felt ___ of his friend's new bike.",
      "form": "jealous"
    }
  },
  {
    "id": "vwr9-1",
    "collection": "vwr-unit9",
    "unit": 9,
    "word": "roam",
    "partOfSpeech": "verb",
    "meaning": "to move around without a particular place to go",
    "example": "We roam around the zoo.",
    "synonyms": [
      "wander"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 9",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 48,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit9.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of roam",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ around the zoo.",
      "form": "roam"
    }
  },
  {
    "id": "vwr9-2",
    "collection": "vwr-unit9",
    "unit": 9,
    "word": "misty",
    "partOfSpeech": "adjective",
    "meaning": "covered or full of tiny drops of water in the air",
    "example": "It was misty by the lake.",
    "synonyms": [
      "foggy"
    ],
    "antonyms": [
      "clear"
    ],
    "book": "Vocabulary Workshop · Red · Unit 9",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 48,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit9.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of misty",
    "cardRounds": 3,
    "check": {
      "prompt": "It was ___ by the lake.",
      "form": "misty"
    }
  },
  {
    "id": "vwr9-3",
    "collection": "vwr-unit9",
    "unit": 9,
    "word": "create",
    "partOfSpeech": "verb",
    "meaning": "to make something new",
    "example": "Artists create new things.",
    "synonyms": [
      "make"
    ],
    "antonyms": [
      "destroy"
    ],
    "book": "Vocabulary Workshop · Red · Unit 9",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 48,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit9.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of create",
    "cardRounds": 3,
    "check": {
      "prompt": "Artists ___ new things.",
      "form": "create"
    }
  },
  {
    "id": "vwr9-4",
    "collection": "vwr-unit9",
    "unit": 9,
    "word": "dainty",
    "partOfSpeech": "adjective",
    "meaning": "pretty in a fine and delicate way",
    "example": "She wore a dainty bracelet.",
    "synonyms": [
      "delicate"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 9",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 49,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit9.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of dainty",
    "cardRounds": 3,
    "check": {
      "prompt": "She wore a ___ bracelet.",
      "form": "dainty"
    }
  },
  {
    "id": "vwr9-5",
    "collection": "vwr-unit9",
    "unit": 9,
    "word": "complete",
    "partOfSpeech": "adjective",
    "meaning": "having all its parts",
    "example": "Our puzzle is complete now.",
    "synonyms": [
      "full"
    ],
    "antonyms": [
      "incomplete"
    ],
    "book": "Vocabulary Workshop · Red · Unit 9",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 49,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit9.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of complete",
    "cardRounds": 3,
    "check": {
      "prompt": "Our puzzle is ___ now.",
      "form": "complete"
    }
  },
  {
    "id": "vwr9-6",
    "collection": "vwr-unit9",
    "unit": 9,
    "word": "edge",
    "partOfSpeech": "noun",
    "meaning": "the line or place where an object or area ends",
    "example": "The cup sat near the edge of the table.",
    "synonyms": [
      "border"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 9",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 49,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit9.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of edge",
    "cardRounds": 3,
    "check": {
      "prompt": "The cup sat near the ___ of the table.",
      "form": "edge"
    }
  },
  {
    "id": "vwr9-7",
    "collection": "vwr-unit9",
    "unit": 9,
    "word": "attach",
    "partOfSpeech": "verb",
    "meaning": "to fasten",
    "example": "Please attach the note to the box.",
    "synonyms": [
      "fasten"
    ],
    "antonyms": [
      "detach"
    ],
    "book": "Vocabulary Workshop · Red · Unit 9",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 49,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit9.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of attach",
    "cardRounds": 3,
    "check": {
      "prompt": "Please ___ the note to the box.",
      "form": "attach"
    }
  },
  {
    "id": "vwr9-8",
    "collection": "vwr-unit9",
    "unit": 9,
    "word": "silent",
    "partOfSpeech": "adjective",
    "meaning": "making no sound",
    "example": "The room became silent.",
    "synonyms": [
      "quiet"
    ],
    "antonyms": [
      "noisy"
    ],
    "book": "Vocabulary Workshop · Red · Unit 9",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 50,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit9.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of silent",
    "cardRounds": 3,
    "check": {
      "prompt": "The room became ___.",
      "form": "silent"
    }
  },
  {
    "id": "vwr9-9",
    "collection": "vwr-unit9",
    "unit": 9,
    "word": "damage",
    "partOfSpeech": "verb",
    "meaning": "to harm or injure",
    "example": "Heavy rain can damage the roof.",
    "synonyms": [
      "harm"
    ],
    "antonyms": [
      "repair"
    ],
    "book": "Vocabulary Workshop · Red · Unit 9",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 50,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit9.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of damage",
    "cardRounds": 3,
    "check": {
      "prompt": "Heavy rain can ___ the roof.",
      "form": "damage"
    }
  },
  {
    "id": "vwr10-0",
    "collection": "vwr-unit10",
    "unit": 10,
    "word": "footprint",
    "partOfSpeech": "noun",
    "meaning": "a mark left by a foot or shoe",
    "example": "I saw a footprint in the sand.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 10",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 66,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit10.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of footprint",
    "cardRounds": 3,
    "check": {
      "prompt": "I saw a ___ in the sand.",
      "form": "footprint"
    }
  },
  {
    "id": "vwr10-1",
    "collection": "vwr-unit10",
    "unit": 10,
    "word": "creak",
    "partOfSpeech": "verb",
    "meaning": "to make a sharp, squeaking sound",
    "example": "I heard the old floor creak.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 10",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 66,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit10.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of creak",
    "cardRounds": 3,
    "check": {
      "prompt": "I heard the old floor ___.",
      "form": "creak"
    }
  },
  {
    "id": "vwr10-2",
    "collection": "vwr-unit10",
    "unit": 10,
    "word": "anxious",
    "partOfSpeech": "adjective",
    "meaning": "nervous, worried, or fearful about something",
    "example": "I felt anxious before the test.",
    "synonyms": [
      "nervous"
    ],
    "antonyms": [
      "calm"
    ],
    "book": "Vocabulary Workshop · Red · Unit 10",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 66,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit10.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of anxious",
    "cardRounds": 3,
    "check": {
      "prompt": "I felt ___ before the test.",
      "form": "anxious"
    }
  },
  {
    "id": "vwr10-3",
    "collection": "vwr-unit10",
    "unit": 10,
    "word": "whimper",
    "partOfSpeech": "verb",
    "meaning": "to make weak, crying sounds",
    "example": "The puppy began to whimper.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 10",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 66,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit10.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of whimper",
    "cardRounds": 3,
    "check": {
      "prompt": "The puppy began to ___.",
      "form": "whimper"
    }
  },
  {
    "id": "vwr10-4",
    "collection": "vwr-unit10",
    "unit": 10,
    "word": "plead",
    "partOfSpeech": "verb",
    "meaning": "to beg",
    "example": "The child had to plead for more time.",
    "synonyms": [
      "beg"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 10",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 67,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit10.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of plead",
    "cardRounds": 3,
    "check": {
      "prompt": "The child had to ___ for more time.",
      "form": "plead"
    }
  },
  {
    "id": "vwr10-5",
    "collection": "vwr-unit10",
    "unit": 10,
    "word": "limp",
    "partOfSpeech": "verb",
    "meaning": "to walk unevenly because a leg or foot hurts",
    "example": "He had to limp after he hurt his leg.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 10",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 67,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit10.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of limp",
    "cardRounds": 3,
    "check": {
      "prompt": "He had to ___ after he hurt his leg.",
      "form": "limp"
    }
  },
  {
    "id": "vwr10-6",
    "collection": "vwr-unit10",
    "unit": 10,
    "word": "trust",
    "partOfSpeech": "verb",
    "meaning": "to believe in someone or something",
    "example": "I trust my best friend.",
    "synonyms": [
      "believe"
    ],
    "antonyms": [
      "doubt"
    ],
    "book": "Vocabulary Workshop · Red · Unit 10",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 67,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit10.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of trust",
    "cardRounds": 3,
    "check": {
      "prompt": "I ___ my best friend.",
      "form": "trust"
    }
  },
  {
    "id": "vwr10-7",
    "collection": "vwr-unit10",
    "unit": 10,
    "word": "exchange",
    "partOfSpeech": "verb",
    "meaning": "to trade one thing for another",
    "example": "We exchange cards at school.",
    "synonyms": [
      "trade"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 10",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 67,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit10.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of exchange",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ cards at school.",
      "form": "exchange"
    }
  },
  {
    "id": "vwr10-8",
    "collection": "vwr-unit10",
    "unit": 10,
    "word": "polite",
    "partOfSpeech": "adjective",
    "meaning": "having good manners",
    "example": "She is polite and says, \"Thank you.\"",
    "synonyms": [],
    "antonyms": [
      "rude"
    ],
    "book": "Vocabulary Workshop · Red · Unit 10",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 68,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit10.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of polite",
    "cardRounds": 3,
    "check": {
      "prompt": "She is ___ and says, \"Thank you.\"",
      "form": "polite"
    }
  },
  {
    "id": "vwr10-9",
    "collection": "vwr-unit10",
    "unit": 10,
    "word": "drowsy",
    "partOfSpeech": "adjective",
    "meaning": "sleepy",
    "example": "After lunch, I felt drowsy.",
    "synonyms": [
      "sleepy"
    ],
    "antonyms": [
      "awake"
    ],
    "book": "Vocabulary Workshop · Red · Unit 10",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 68,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit10.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of drowsy",
    "cardRounds": 3,
    "check": {
      "prompt": "After lunch, I felt ___.",
      "form": "drowsy"
    }
  },
  {
    "id": "vwr11-0",
    "collection": "vwr-unit11",
    "unit": 11,
    "word": "symbol",
    "partOfSpeech": "noun",
    "meaning": "something that stands for or represents something else",
    "example": "The red heart is a symbol of love.",
    "synonyms": [
      "sign"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 11",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 84,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit11.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of symbol",
    "cardRounds": 3,
    "check": {
      "prompt": "The red heart is a ___ of love.",
      "form": "symbol"
    }
  },
  {
    "id": "vwr11-1",
    "collection": "vwr-unit11",
    "unit": 11,
    "word": "tidy",
    "partOfSpeech": "adjective",
    "meaning": "organized and neat",
    "example": "Her desk looks tidy now.",
    "synonyms": [
      "neat"
    ],
    "antonyms": [
      "messy"
    ],
    "book": "Vocabulary Workshop · Red · Unit 11",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 84,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit11.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of tidy",
    "cardRounds": 3,
    "check": {
      "prompt": "Her desk looks ___ now.",
      "form": "tidy"
    }
  },
  {
    "id": "vwr11-2",
    "collection": "vwr-unit11",
    "unit": 11,
    "word": "polish",
    "partOfSpeech": "verb",
    "meaning": "to make something shine by rubbing it",
    "example": "He will polish his shoes.",
    "synonyms": [
      "shine"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 11",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 84,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit11.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of polish",
    "cardRounds": 3,
    "check": {
      "prompt": "He will ___ his shoes.",
      "form": "polish"
    }
  },
  {
    "id": "vwr11-3",
    "collection": "vwr-unit11",
    "unit": 11,
    "word": "destroy",
    "partOfSpeech": "verb",
    "meaning": "to completely ruin",
    "example": "The storm can destroy weak plants.",
    "synonyms": [
      "ruin"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 11",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 84,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit11.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of destroy",
    "cardRounds": 3,
    "check": {
      "prompt": "The storm can ___ weak plants.",
      "form": "destroy"
    }
  },
  {
    "id": "vwr11-4",
    "collection": "vwr-unit11",
    "unit": 11,
    "word": "rescue",
    "partOfSpeech": "verb",
    "meaning": "to save or free from danger",
    "example": "The firefighter came to rescue the cat.",
    "synonyms": [
      "save"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 11",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 85,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit11.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of rescue",
    "cardRounds": 3,
    "check": {
      "prompt": "The firefighter came to ___ the cat.",
      "form": "rescue"
    }
  },
  {
    "id": "vwr11-5",
    "collection": "vwr-unit11",
    "unit": 11,
    "word": "injury",
    "partOfSpeech": "noun",
    "meaning": "damage or harm, especially to the body",
    "example": "The nurse checked the injury on his arm.",
    "synonyms": [
      "harm"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 11",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 85,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit11.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of injury",
    "cardRounds": 3,
    "check": {
      "prompt": "The nurse checked the ___ on his arm.",
      "form": "injury"
    }
  },
  {
    "id": "vwr11-6",
    "collection": "vwr-unit11",
    "unit": 11,
    "word": "comfort",
    "partOfSpeech": "verb",
    "meaning": "to make someone feel less worried or upset",
    "example": "A hug can comfort a sad child.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 11",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 85,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit11.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of comfort",
    "cardRounds": 3,
    "check": {
      "prompt": "A hug can ___ a sad child.",
      "form": "comfort"
    }
  },
  {
    "id": "vwr11-7",
    "collection": "vwr-unit11",
    "unit": 11,
    "word": "seek",
    "partOfSpeech": "verb",
    "meaning": "to try to find something",
    "example": "We seek our lost puppy.",
    "synonyms": [
      "look for"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 11",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 85,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit11.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of seek",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ our lost puppy.",
      "form": "seek"
    }
  },
  {
    "id": "vwr11-8",
    "collection": "vwr-unit11",
    "unit": 11,
    "word": "celebrate",
    "partOfSpeech": "verb",
    "meaning": "to honor a special day or event with a party or similar activity",
    "example": "We celebrate Grandma's birthday with cake.",
    "synonyms": [
      "honor"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 11",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 86,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit11.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of celebrate",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ Grandma's birthday with cake.",
      "form": "celebrate"
    }
  },
  {
    "id": "vwr11-9",
    "collection": "vwr-unit11",
    "unit": 11,
    "word": "monument",
    "partOfSpeech": "noun",
    "meaning": "a building, statue, or other object that honors or remembers a person or event",
    "example": "The tall monument stood in the town square.",
    "synonyms": [
      "memorial"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 11",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 86,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit11.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of monument",
    "cardRounds": 3,
    "check": {
      "prompt": "The tall ___ stood in the town square.",
      "form": "monument"
    }
  },
  {
    "id": "vwr12-0",
    "collection": "vwr-unit12",
    "unit": 12,
    "word": "argue",
    "partOfSpeech": "verb",
    "meaning": "to give reasons for or against something",
    "example": "The two friends argue about which game to play.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 12",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 102,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit12.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of argue",
    "cardRounds": 3,
    "check": {
      "prompt": "The two friends ___ about which game to play.",
      "form": "argue"
    }
  },
  {
    "id": "vwr12-1",
    "collection": "vwr-unit12",
    "unit": 12,
    "word": "exhausted",
    "partOfSpeech": "adjective",
    "meaning": "very tired",
    "example": "After the long hike, I felt exhausted.",
    "synonyms": [
      "tired"
    ],
    "antonyms": [
      "rested"
    ],
    "book": "Vocabulary Workshop · Red · Unit 12",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 102,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit12.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of exhausted",
    "cardRounds": 3,
    "check": {
      "prompt": "After the long hike, I felt ___.",
      "form": "exhausted"
    }
  },
  {
    "id": "vwr12-2",
    "collection": "vwr-unit12",
    "unit": 12,
    "word": "journey",
    "partOfSpeech": "noun",
    "meaning": "a long trip",
    "example": "Our journey to the mountains took all day.",
    "synonyms": [
      "trip"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 12",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 102,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit12.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of journey",
    "cardRounds": 3,
    "check": {
      "prompt": "Our ___ to the mountains took all day.",
      "form": "journey"
    }
  },
  {
    "id": "vwr12-3",
    "collection": "vwr-unit12",
    "unit": 12,
    "word": "traveler",
    "partOfSpeech": "noun",
    "meaning": "a person who goes from one place to another",
    "example": "The traveler carried a map and a backpack.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 12",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 102,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit12.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of traveler",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ carried a map and a backpack.",
      "form": "traveler"
    }
  },
  {
    "id": "vwr12-4",
    "collection": "vwr-unit12",
    "unit": 12,
    "word": "remove",
    "partOfSpeech": "verb",
    "meaning": "to take or move away from a place or position",
    "example": "Please remove your shoes before you come in.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 12",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 103,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit12.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of remove",
    "cardRounds": 3,
    "check": {
      "prompt": "Please ___ your shoes before you come in.",
      "form": "remove"
    }
  },
  {
    "id": "vwr12-5",
    "collection": "vwr-unit12",
    "unit": 12,
    "word": "clutch",
    "partOfSpeech": "verb",
    "meaning": "to grasp tightly with the hands",
    "example": "The little boy had to clutch his teddy bear in the dark.",
    "synonyms": [
      "grasp"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 12",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 103,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit12.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of clutch",
    "cardRounds": 3,
    "check": {
      "prompt": "The little boy had to ___ his teddy bear in the dark.",
      "form": "clutch"
    }
  },
  {
    "id": "vwr12-6",
    "collection": "vwr-unit12",
    "unit": 12,
    "word": "furious",
    "partOfSpeech": "adjective",
    "meaning": "very angry",
    "example": "The girl was furious when her tower fell down.",
    "synonyms": [
      "angry"
    ],
    "antonyms": [
      "calm"
    ],
    "book": "Vocabulary Workshop · Red · Unit 12",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 103,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit12.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of furious",
    "cardRounds": 3,
    "check": {
      "prompt": "The girl was ___ when her tower fell down.",
      "form": "furious"
    }
  },
  {
    "id": "vwr12-7",
    "collection": "vwr-unit12",
    "unit": 12,
    "word": "loosen",
    "partOfSpeech": "verb",
    "meaning": "to make something less tight",
    "example": "I loosened my scarf when I got hot.",
    "synonyms": [],
    "antonyms": [
      "tighten"
    ],
    "book": "Vocabulary Workshop · Red · Unit 12",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 103,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit12.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of loosen",
    "cardRounds": 3,
    "check": {
      "prompt": "I ___ my scarf when I got hot.",
      "form": "loosened"
    }
  },
  {
    "id": "vwr12-8",
    "collection": "vwr-unit12",
    "unit": 12,
    "word": "gently",
    "partOfSpeech": "adverb",
    "meaning": "in a mild and kind way",
    "example": "She gently petted the rabbit.",
    "synonyms": [],
    "antonyms": [
      "roughly"
    ],
    "book": "Vocabulary Workshop · Red · Unit 12",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 104,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit12.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of gently",
    "cardRounds": 3,
    "check": {
      "prompt": "She ___ petted the rabbit.",
      "form": "gently"
    }
  },
  {
    "id": "vwr12-9",
    "collection": "vwr-unit12",
    "unit": 12,
    "word": "wrap",
    "partOfSpeech": "verb",
    "meaning": "to put a cover around something or someone",
    "example": "We wrap the gift with bright paper.",
    "synonyms": [
      "cover"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Red · Unit 12",
    "source": "Family-supplied Red workbook",
    "sourceFile": "red_1_12 (2).pdf",
    "sourcePage": 104,
    "sourceNote": "Adapted from the family-supplied workbook; parts of speech, wording and sense labels clarified where needed.",
    "pictureAtlas": "red/unit12.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of wrap",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ the gift with bright paper.",
      "form": "wrap"
    }
  }
];
