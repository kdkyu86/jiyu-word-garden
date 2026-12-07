'use strict';
// Family-provided workbook. Units 1–8 are awaiting their source pages.
const PURPLE_WORDS = [
  {
    "id": "vwp9-0",
    "collection": "vwp-unit9",
    "unit": 9,
    "word": "calm",
    "partOfSpeech": "adjective",
    "meaning": "quiet and still",
    "example": "The lake is calm in the morning.",
    "synonyms": [
      "quiet"
    ],
    "antonyms": [
      "noisy"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 9",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 2,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit9.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of calm",
    "cardRounds": 3,
    "check": {
      "prompt": "The lake is ___ in the morning.",
      "form": "calm"
    }
  },
  {
    "id": "vwp9-1",
    "collection": "vwp-unit9",
    "unit": 9,
    "word": "cheer",
    "partOfSpeech": "verb",
    "meaning": "to yell or call out loudly",
    "example": "We cheer for our team.",
    "synonyms": [
      "yell"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 9",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 2,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit9.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of cheer",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ for our team.",
      "form": "cheer"
    }
  },
  {
    "id": "vwp9-2",
    "collection": "vwp-unit9",
    "unit": 9,
    "word": "dawn",
    "partOfSpeech": "noun",
    "meaning": "the time of day when the sun first comes up",
    "example": "We woke up at dawn.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 9",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 2,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit9.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of dawn",
    "cardRounds": 3,
    "check": {
      "prompt": "We woke up at ___.",
      "form": "dawn"
    }
  },
  {
    "id": "vwp9-3",
    "collection": "vwp-unit9",
    "unit": 9,
    "word": "entire",
    "partOfSpeech": "adjective",
    "meaning": "all of something; complete",
    "example": "I read the entire book.",
    "synonyms": [
      "whole"
    ],
    "antonyms": [
      "partial"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 9",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 2,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit9.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of entire",
    "cardRounds": 3,
    "check": {
      "prompt": "I read the ___ book.",
      "form": "entire"
    }
  },
  {
    "id": "vwp9-4",
    "collection": "vwp-unit9",
    "unit": 9,
    "word": "fair",
    "partOfSpeech": "adjective",
    "meaning": "following the rules and treating everyone equally",
    "example": "Our coach is fair to all of us.",
    "synonyms": [
      "just"
    ],
    "antonyms": [
      "unfair"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 9",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 3,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit9.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of fair",
    "cardRounds": 3,
    "check": {
      "prompt": "Our coach is ___ to all of us.",
      "form": "fair"
    }
  },
  {
    "id": "vwp9-5",
    "collection": "vwp-unit9",
    "unit": 9,
    "word": "field",
    "partOfSpeech": "noun",
    "meaning": "a grassy area where a game is played",
    "example": "We played soccer on the field.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 9",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 3,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit9.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of field",
    "cardRounds": 3,
    "check": {
      "prompt": "We played soccer on the ___.",
      "form": "field"
    }
  },
  {
    "id": "vwp9-6",
    "collection": "vwp-unit9",
    "unit": 9,
    "word": "harm",
    "partOfSpeech": "verb",
    "meaning": "to hurt someone or something",
    "example": "I did not mean to harm the dog.",
    "synonyms": [
      "hurt",
      "injure"
    ],
    "antonyms": [
      "protect"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 9",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 3,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit9.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of harm",
    "cardRounds": 3,
    "check": {
      "prompt": "I did not mean to ___ the dog.",
      "form": "harm"
    }
  },
  {
    "id": "vwp9-7",
    "collection": "vwp-unit9",
    "unit": 9,
    "word": "pain",
    "partOfSpeech": "noun",
    "meaning": "a feeling of hurt",
    "example": "She felt pain in her knee.",
    "synonyms": [
      "hurt",
      "ache"
    ],
    "antonyms": [
      "comfort",
      "relief"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 9",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 3,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit9.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of pain",
    "cardRounds": 3,
    "check": {
      "prompt": "She felt ___ in her knee.",
      "form": "pain"
    }
  },
  {
    "id": "vwp9-8",
    "collection": "vwp-unit9",
    "unit": 9,
    "word": "shiver",
    "partOfSpeech": "verb",
    "meaning": "to shake quickly when cold or afraid",
    "example": "The puppy began to shiver in the cold.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 9",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 4,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit9.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of shiver",
    "cardRounds": 3,
    "check": {
      "prompt": "The puppy began to ___ in the cold.",
      "form": "shiver"
    }
  },
  {
    "id": "vwp9-9",
    "collection": "vwp-unit9",
    "unit": 9,
    "word": "tremble",
    "partOfSpeech": "verb",
    "meaning": "to shake a little from excitement, fear, or anger",
    "example": "My hands tremble before the race.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 9",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 4,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit9.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of tremble",
    "cardRounds": 3,
    "check": {
      "prompt": "My hands ___ before the race.",
      "form": "tremble"
    }
  },
  {
    "id": "vwp10-0",
    "collection": "vwp-unit10",
    "unit": 10,
    "word": "board",
    "partOfSpeech": "noun / verb",
    "meaning": "a long, thin, flat piece of wood or plastic (noun); to get onto a bus, train, or other vehicle (verb)",
    "example": "The sign was made from a wooden board.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 10",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 19,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit10.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of board",
    "cardRounds": 3,
    "check": {
      "prompt": "The sign was made from a wooden ___.",
      "form": "board"
    }
  },
  {
    "id": "vwp10-1",
    "collection": "vwp-unit10",
    "unit": 10,
    "word": "curious",
    "partOfSpeech": "adjective",
    "meaning": "wanting to find out about something",
    "example": "Lina was curious about the locked box.",
    "synonyms": [
      "interested"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 10",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 19,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit10.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of curious",
    "cardRounds": 3,
    "check": {
      "prompt": "Lina was ___ about the locked box.",
      "form": "curious"
    }
  },
  {
    "id": "vwp10-2",
    "collection": "vwp-unit10",
    "unit": 10,
    "word": "dangerous",
    "partOfSpeech": "adjective",
    "meaning": "not safe; likely to cause harm",
    "example": "It is dangerous to touch the hot pan.",
    "synonyms": [
      "unsafe"
    ],
    "antonyms": [
      "safe"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 10",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 19,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit10.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of dangerous",
    "cardRounds": 3,
    "check": {
      "prompt": "It is ___ to touch the hot pan.",
      "form": "dangerous"
    }
  },
  {
    "id": "vwp10-3",
    "collection": "vwp-unit10",
    "unit": 10,
    "word": "doubt",
    "partOfSpeech": "verb",
    "meaning": "to be unsure about something",
    "example": "I doubt that the tiny cart can hold us all.",
    "synonyms": [
      "question"
    ],
    "antonyms": [
      "believe"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 10",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 19,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit10.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of doubt",
    "cardRounds": 3,
    "check": {
      "prompt": "I ___ that the tiny cart can hold us all.",
      "form": "doubt"
    }
  },
  {
    "id": "vwp10-4",
    "collection": "vwp-unit10",
    "unit": 10,
    "word": "eager",
    "partOfSpeech": "adjective",
    "meaning": "wanting very much to do something",
    "example": "The children were eager to open the new game.",
    "synonyms": [
      "excited"
    ],
    "antonyms": [
      "reluctant"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 10",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 20,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit10.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of eager",
    "cardRounds": 3,
    "check": {
      "prompt": "The children were ___ to open the new game.",
      "form": "eager"
    }
  },
  {
    "id": "vwp10-5",
    "collection": "vwp-unit10",
    "unit": 10,
    "word": "fear",
    "partOfSpeech": "noun / verb",
    "meaning": "a feeling that danger is near or something bad might happen (noun); to be afraid of (verb)",
    "example": "He felt fear during the loud storm.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 10",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 20,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit10.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of fear",
    "cardRounds": 3,
    "check": {
      "prompt": "He felt ___ during the loud storm.",
      "form": "fear"
    }
  },
  {
    "id": "vwp10-6",
    "collection": "vwp-unit10",
    "unit": 10,
    "word": "leap",
    "partOfSpeech": "verb",
    "meaning": "to take a jump forward",
    "example": "The goat will leap over the rock.",
    "synonyms": [
      "jump"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 10",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 20,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit10.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of leap",
    "cardRounds": 3,
    "check": {
      "prompt": "The goat will ___ over the rock.",
      "form": "leap"
    }
  },
  {
    "id": "vwp10-7",
    "collection": "vwp-unit10",
    "unit": 10,
    "word": "screech",
    "partOfSpeech": "noun / verb",
    "meaning": "a loud, high sound (noun); to make that kind of sound (verb)",
    "example": "We heard a screech from the train brakes.",
    "synonyms": [
      "shriek"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 10",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 20,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit10.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of screech",
    "cardRounds": 3,
    "check": {
      "prompt": "We heard a ___ from the train brakes.",
      "form": "screech"
    }
  },
  {
    "id": "vwp10-8",
    "collection": "vwp-unit10",
    "unit": 10,
    "word": "squeeze",
    "partOfSpeech": "verb",
    "meaning": "to hold or press something tightly",
    "example": "Please squeeze the sponge to dry it.",
    "synonyms": [
      "press"
    ],
    "antonyms": [
      "release"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 10",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 21,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit10.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of squeeze",
    "cardRounds": 3,
    "check": {
      "prompt": "Please ___ the sponge to dry it.",
      "form": "squeeze"
    }
  },
  {
    "id": "vwp10-9",
    "collection": "vwp-unit10",
    "unit": 10,
    "word": "village",
    "partOfSpeech": "noun",
    "meaning": "a small town",
    "example": "My grandma lives in a quiet village.",
    "synonyms": [
      "small town"
    ],
    "antonyms": [
      "city"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 10",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 21,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit10.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of village",
    "cardRounds": 3,
    "check": {
      "prompt": "My grandma lives in a quiet ___.",
      "form": "village"
    }
  },
  {
    "id": "vwp11-0",
    "collection": "vwp-unit11",
    "unit": 11,
    "word": "beam",
    "partOfSpeech": "noun / verb",
    "meaning": "a long, strong piece of wood or metal that holds up part of a building (noun); to send out a signal over a long distance (verb)",
    "example": "The wooden beam held up the roof.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 11",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 36,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit11.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of beam",
    "cardRounds": 3,
    "check": {
      "prompt": "The wooden ___ held up the roof.",
      "form": "beam"
    }
  },
  {
    "id": "vwp11-1",
    "collection": "vwp-unit11",
    "unit": 11,
    "word": "carve",
    "partOfSpeech": "verb",
    "meaning": "to cut into something to make a shape or design",
    "example": "We used a tool to carve a bird from wood.",
    "synonyms": [
      "cut"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 11",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 36,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit11.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of carve",
    "cardRounds": 3,
    "check": {
      "prompt": "We used a tool to ___ a bird from wood.",
      "form": "carve"
    }
  },
  {
    "id": "vwp11-2",
    "collection": "vwp-unit11",
    "unit": 11,
    "word": "den",
    "partOfSpeech": "noun",
    "meaning": "a place where some wild animals go to rest",
    "example": "The fox ran back to its den.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 11",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 36,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit11.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of den",
    "cardRounds": 3,
    "check": {
      "prompt": "The fox ran back to its ___.",
      "form": "den"
    }
  },
  {
    "id": "vwp11-3",
    "collection": "vwp-unit11",
    "unit": 11,
    "word": "lean",
    "partOfSpeech": "verb / adjective",
    "meaning": "to bend in a certain direction (verb); having little fat (adjective)",
    "example": "The tall flower began to lean in the wind.",
    "synonyms": [
      "bend (verb)"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 11",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 36,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit11.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of lean",
    "cardRounds": 3,
    "check": {
      "prompt": "The tall flower began to ___ in the wind.",
      "form": "lean"
    }
  },
  {
    "id": "vwp11-4",
    "collection": "vwp-unit11",
    "unit": 11,
    "word": "odd",
    "partOfSpeech": "adjective",
    "meaning": "unusual or not what you are used to; also, a number that cannot be divided evenly by two",
    "example": "That odd hat made us laugh.",
    "synonyms": [
      "unusual (not usual)"
    ],
    "antonyms": [
      "even (number sense)"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 11",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 37,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit11.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of odd",
    "cardRounds": 3,
    "check": {
      "prompt": "That ___ hat made us laugh.",
      "form": "odd"
    }
  },
  {
    "id": "vwp11-5",
    "collection": "vwp-unit11",
    "unit": 11,
    "word": "proper",
    "partOfSpeech": "adjective",
    "meaning": "right or correct",
    "example": "That is the proper way to hold the bowl.",
    "synonyms": [
      "correct"
    ],
    "antonyms": [
      "wrong"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 11",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 37,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit11.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of proper",
    "cardRounds": 3,
    "check": {
      "prompt": "That is the ___ way to hold the bowl.",
      "form": "proper"
    }
  },
  {
    "id": "vwp11-6",
    "collection": "vwp-unit11",
    "unit": 11,
    "word": "scrape",
    "partOfSpeech": "verb / noun",
    "meaning": "to rub something against a rough or sharp surface (verb); a mark made by that rubbing (noun)",
    "example": "Do not scrape the chair against the wall.",
    "synonyms": [
      "scratch"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 11",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 37,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit11.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of scrape",
    "cardRounds": 3,
    "check": {
      "prompt": "Do not ___ the chair against the wall.",
      "form": "scrape"
    }
  },
  {
    "id": "vwp11-7",
    "collection": "vwp-unit11",
    "unit": 11,
    "word": "steer",
    "partOfSpeech": "verb / noun",
    "meaning": "to guide something in a certain direction (verb); a male animal of the cattle family raised for meat (noun)",
    "example": "Please steer the wagon around the puddle.",
    "synonyms": [
      "guide (verb)"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 11",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 37,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit11.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of steer",
    "cardRounds": 3,
    "check": {
      "prompt": "Please ___ the wagon around the puddle.",
      "form": "steer"
    }
  },
  {
    "id": "vwp11-8",
    "collection": "vwp-unit11",
    "unit": 11,
    "word": "tender",
    "partOfSpeech": "adjective",
    "meaning": "soft and easy to cut",
    "example": "The cooked chicken was tender.",
    "synonyms": [
      "soft"
    ],
    "antonyms": [
      "tough"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 11",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 38,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit11.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of tender",
    "cardRounds": 3,
    "check": {
      "prompt": "The cooked chicken was ___.",
      "form": "tender"
    }
  },
  {
    "id": "vwp11-9",
    "collection": "vwp-unit11",
    "unit": 11,
    "word": "tense",
    "partOfSpeech": "adjective",
    "meaning": "not able to relax",
    "example": "I felt tense before the spelling test.",
    "synonyms": [],
    "antonyms": [
      "relaxed"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 11",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 38,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit11.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of tense",
    "cardRounds": 3,
    "check": {
      "prompt": "I felt ___ before the spelling test.",
      "form": "tense"
    }
  },
  {
    "id": "vwp12-0",
    "collection": "vwp-unit12",
    "unit": 12,
    "word": "escape",
    "partOfSpeech": "verb",
    "meaning": "to get away from someone or something",
    "example": "The rabbit tried to escape through the open gate.",
    "synonyms": [
      "get away"
    ],
    "antonyms": [
      "be caught"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 12",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 53,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit12.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of escape",
    "cardRounds": 3,
    "check": {
      "prompt": "The rabbit tried to ___ through the open gate.",
      "form": "escape"
    }
  },
  {
    "id": "vwp12-1",
    "collection": "vwp-unit12",
    "unit": 12,
    "word": "honest",
    "partOfSpeech": "adjective",
    "meaning": "telling the truth",
    "example": "Mina was honest and said she broke the cup.",
    "synonyms": [
      "truthful"
    ],
    "antonyms": [
      "dishonest"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 12",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 53,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit12.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of honest",
    "cardRounds": 3,
    "check": {
      "prompt": "Mina was ___ and said she broke the cup.",
      "form": "honest"
    }
  },
  {
    "id": "vwp12-2",
    "collection": "vwp-unit12",
    "unit": 12,
    "word": "label",
    "partOfSpeech": "noun / verb",
    "meaning": "a sticker or tag that tells you about something (noun); to put or write identifying information on something (verb)",
    "example": "Please label the box before you put it away.",
    "synonyms": [
      "tag"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 12",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 53,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit12.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of label",
    "cardRounds": 3,
    "check": {
      "prompt": "Please ___ the box before you put it away.",
      "form": "label"
    }
  },
  {
    "id": "vwp12-3",
    "collection": "vwp-unit12",
    "unit": 12,
    "word": "modern",
    "partOfSpeech": "adjective",
    "meaning": "having to do with the present time",
    "example": "The library has a modern design with bright lights.",
    "synonyms": [
      "current"
    ],
    "antonyms": [
      "old-fashioned"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 12",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 53,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit12.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of modern",
    "cardRounds": 3,
    "check": {
      "prompt": "The library has a ___ design with bright lights.",
      "form": "modern"
    }
  },
  {
    "id": "vwp12-4",
    "collection": "vwp-unit12",
    "unit": 12,
    "word": "object",
    "partOfSpeech": "noun",
    "meaning": "a thing you can see or touch",
    "example": "I found a round object under the table.",
    "synonyms": [
      "thing"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 12",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 54,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit12.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of object",
    "cardRounds": 3,
    "check": {
      "prompt": "I found a round ___ under the table.",
      "form": "object"
    }
  },
  {
    "id": "vwp12-5",
    "collection": "vwp-unit12",
    "unit": 12,
    "word": "pitch",
    "partOfSpeech": "verb",
    "meaning": "to throw",
    "example": "Liam can pitch the ball to his friend.",
    "synonyms": [
      "throw"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 12",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 54,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit12.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of pitch",
    "cardRounds": 3,
    "check": {
      "prompt": "Liam can ___ the ball to his friend.",
      "form": "pitch"
    }
  },
  {
    "id": "vwp12-6",
    "collection": "vwp-unit12",
    "unit": 12,
    "word": "select",
    "partOfSpeech": "verb",
    "meaning": "to pick something out",
    "example": "Please select one book for bedtime.",
    "synonyms": [
      "choose"
    ],
    "antonyms": [
      "reject"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 12",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 54,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit12.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of select",
    "cardRounds": 3,
    "check": {
      "prompt": "Please ___ one book for bedtime.",
      "form": "select"
    }
  },
  {
    "id": "vwp12-7",
    "collection": "vwp-unit12",
    "unit": 12,
    "word": "sniff",
    "partOfSpeech": "verb",
    "meaning": "to take in air through your nose in short, quick breaths",
    "example": "The puppy stopped to sniff the cookie bag.",
    "synonyms": [
      "smell"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 12",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 54,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit12.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of sniff",
    "cardRounds": 3,
    "check": {
      "prompt": "The puppy stopped to ___ the cookie bag.",
      "form": "sniff"
    }
  },
  {
    "id": "vwp12-8",
    "collection": "vwp-unit12",
    "unit": 12,
    "word": "stable",
    "partOfSpeech": "noun",
    "meaning": "a building where horses are kept",
    "example": "The horses rested inside the stable.",
    "synonyms": [
      "horse barn"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 12",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 55,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed. Stable is taught in the horse-building noun sense here.",
    "pictureAtlas": "purple/unit12.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of stable",
    "cardRounds": 3,
    "check": {
      "prompt": "The horses rested inside the ___.",
      "form": "stable"
    }
  },
  {
    "id": "vwp12-9",
    "collection": "vwp-unit12",
    "unit": 12,
    "word": "steep",
    "partOfSpeech": "adjective",
    "meaning": "having a sharp slope that is difficult to go up",
    "example": "The road was steep, so we walked slowly.",
    "synonyms": [
      "sloping"
    ],
    "antonyms": [
      "flat"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 12",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 55,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit12.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of steep",
    "cardRounds": 3,
    "check": {
      "prompt": "The road was ___, so we walked slowly.",
      "form": "steep"
    }
  },
  {
    "id": "vwp13-0",
    "collection": "vwp-unit13",
    "unit": 13,
    "word": "accept",
    "partOfSpeech": "verb",
    "meaning": "to take or receive something",
    "example": "Lena will accept the award with a smile.",
    "synonyms": [
      "receive"
    ],
    "antonyms": [
      "reject"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 13",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 70,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit13.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of accept",
    "cardRounds": 3,
    "check": {
      "prompt": "Lena will ___ the award with a smile.",
      "form": "accept"
    }
  },
  {
    "id": "vwp13-1",
    "collection": "vwp-unit13",
    "unit": 13,
    "word": "address",
    "partOfSpeech": "noun / verb",
    "meaning": "information that tells where a person or business is located (noun); to speak to a person or group (verb)",
    "example": "The school address is on the form.",
    "synonyms": [
      "location (noun)"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 13",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 70,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit13.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of address",
    "cardRounds": 3,
    "check": {
      "prompt": "The school ___ is on the form.",
      "form": "address"
    }
  },
  {
    "id": "vwp13-2",
    "collection": "vwp-unit13",
    "unit": 13,
    "word": "difficult",
    "partOfSpeech": "adjective",
    "meaning": "hard to do or understand",
    "example": "The puzzle was difficult, but Max kept trying.",
    "synonyms": [
      "hard"
    ],
    "antonyms": [
      "easy"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 13",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 70,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit13.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of difficult",
    "cardRounds": 3,
    "check": {
      "prompt": "The puzzle was ___, but Max kept trying.",
      "form": "difficult"
    }
  },
  {
    "id": "vwp13-3",
    "collection": "vwp-unit13",
    "unit": 13,
    "word": "excuse",
    "partOfSpeech": "noun / verb",
    "meaning": "a reason given to explain a mistake (noun); to forgive (verb)",
    "example": "Ben gave an excuse for being late.",
    "synonyms": [
      "forgive (verb)"
    ],
    "antonyms": [
      "blame (verb)"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 13",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 70,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit13.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of excuse",
    "cardRounds": 3,
    "check": {
      "prompt": "Ben gave an ___ for being late.",
      "form": "excuse"
    }
  },
  {
    "id": "vwp13-4",
    "collection": "vwp-unit13",
    "unit": 13,
    "word": "expert",
    "partOfSpeech": "noun",
    "meaning": "someone who knows a lot about a special subject or does something very well",
    "example": "My aunt is an expert on birds.",
    "synonyms": [
      "specialist"
    ],
    "antonyms": [
      "beginner"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 13",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 71,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit13.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of expert",
    "cardRounds": 3,
    "check": {
      "prompt": "My aunt is an ___ on birds.",
      "form": "expert"
    }
  },
  {
    "id": "vwp13-5",
    "collection": "vwp-unit13",
    "unit": 13,
    "word": "hollow",
    "partOfSpeech": "adjective",
    "meaning": "having a hole or an empty space inside",
    "example": "The old tree is hollow inside.",
    "synonyms": [
      "empty"
    ],
    "antonyms": [
      "solid"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 13",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 71,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit13.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of hollow",
    "cardRounds": 3,
    "check": {
      "prompt": "The old tree is ___ inside.",
      "form": "hollow"
    }
  },
  {
    "id": "vwp13-6",
    "collection": "vwp-unit13",
    "unit": 13,
    "word": "relax",
    "partOfSpeech": "verb",
    "meaning": "to become less tense",
    "example": "We relax in the shade after the game.",
    "synonyms": [
      "rest"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 13",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 71,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit13.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of relax",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ in the shade after the game.",
      "form": "relax"
    }
  },
  {
    "id": "vwp13-7",
    "collection": "vwp-unit13",
    "unit": 13,
    "word": "section",
    "partOfSpeech": "noun",
    "meaning": "a part of a whole",
    "example": "Read this section of the story first.",
    "synonyms": [
      "part"
    ],
    "antonyms": [
      "whole"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 13",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 71,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit13.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of section",
    "cardRounds": 3,
    "check": {
      "prompt": "Read this ___ of the story first.",
      "form": "section"
    }
  },
  {
    "id": "vwp13-8",
    "collection": "vwp-unit13",
    "unit": 13,
    "word": "stamp",
    "partOfSpeech": "noun / verb",
    "meaning": "a small piece of printed paper, often put on a letter (noun); to put your foot down with force (verb)",
    "example": "Please put a stamp on the envelope.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 13",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 72,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit13.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of stamp",
    "cardRounds": 3,
    "check": {
      "prompt": "Please put a ___ on the envelope.",
      "form": "stamp"
    }
  },
  {
    "id": "vwp13-9",
    "collection": "vwp-unit13",
    "unit": 13,
    "word": "whole",
    "partOfSpeech": "adjective",
    "meaning": "complete; having all its parts",
    "example": "The whole class sang together.",
    "synonyms": [
      "complete"
    ],
    "antonyms": [
      "partial"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 13",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 72,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit13.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of whole",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ class sang together.",
      "form": "whole"
    }
  },
  {
    "id": "vwp14-0",
    "collection": "vwp-unit14",
    "unit": 14,
    "word": "admire",
    "partOfSpeech": "verb",
    "meaning": "to think highly of a person or thing",
    "example": "We admire our art teacher.",
    "synonyms": [
      "respect"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 14",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 87,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit14.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of admire",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ our art teacher.",
      "form": "admire"
    }
  },
  {
    "id": "vwp14-1",
    "collection": "vwp-unit14",
    "unit": 14,
    "word": "attach",
    "partOfSpeech": "verb",
    "meaning": "to join or connect something",
    "example": "Please attach the tag to the bag.",
    "synonyms": [
      "join"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 14",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 87,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit14.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of attach",
    "cardRounds": 3,
    "check": {
      "prompt": "Please ___ the tag to the bag.",
      "form": "attach"
    }
  },
  {
    "id": "vwp14-2",
    "collection": "vwp-unit14",
    "unit": 14,
    "word": "handle",
    "partOfSpeech": "noun / verb",
    "meaning": "the part used to lift or hold something (noun); to take care of something (verb)",
    "example": "Hold the basket by the handle.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 14",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 87,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit14.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of handle",
    "cardRounds": 3,
    "check": {
      "prompt": "Hold the basket by the ___.",
      "form": "handle"
    }
  },
  {
    "id": "vwp14-3",
    "collection": "vwp-unit14",
    "unit": 14,
    "word": "major",
    "partOfSpeech": "adjective",
    "meaning": "important or great in size or number",
    "example": "This is a major problem.",
    "synonyms": [
      "important"
    ],
    "antonyms": [
      "minor"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 14",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 87,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit14.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of major",
    "cardRounds": 3,
    "check": {
      "prompt": "This is a ___ problem.",
      "form": "major"
    }
  },
  {
    "id": "vwp14-4",
    "collection": "vwp-unit14",
    "unit": 14,
    "word": "passenger",
    "partOfSpeech": "noun",
    "meaning": "someone who travels in a vehicle but is not the driver",
    "example": "The passenger looked out the window.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 14",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 88,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit14.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of passenger",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ looked out the window.",
      "form": "passenger"
    }
  },
  {
    "id": "vwp14-5",
    "collection": "vwp-unit14",
    "unit": 14,
    "word": "prepare",
    "partOfSpeech": "verb",
    "meaning": "to get ready",
    "example": "We prepare for the trip.",
    "synonyms": [
      "get ready"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 14",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 88,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit14.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of prepare",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ for the trip.",
      "form": "prepare"
    }
  },
  {
    "id": "vwp14-6",
    "collection": "vwp-unit14",
    "unit": 14,
    "word": "separate",
    "partOfSpeech": "verb / adjective",
    "meaning": "to sort or set apart (verb); not joined (adjective)",
    "example": "Please separate the red blocks from the blue ones.",
    "synonyms": [
      "divide (verb)"
    ],
    "antonyms": [
      "joined (adjective)"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 14",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 88,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit14.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of separate",
    "cardRounds": 3,
    "check": {
      "prompt": "Please ___ the red blocks from the blue ones.",
      "form": "separate"
    }
  },
  {
    "id": "vwp14-7",
    "collection": "vwp-unit14",
    "unit": 14,
    "word": "similar",
    "partOfSpeech": "adjective",
    "meaning": "alike; much the same",
    "example": "The two bags look similar.",
    "synonyms": [
      "alike"
    ],
    "antonyms": [
      "different"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 14",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 88,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit14.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of similar",
    "cardRounds": 3,
    "check": {
      "prompt": "The two bags look ___.",
      "form": "similar"
    }
  },
  {
    "id": "vwp14-8",
    "collection": "vwp-unit14",
    "unit": 14,
    "word": "slender",
    "partOfSpeech": "adjective",
    "meaning": "thin",
    "example": "The vase has a slender shape.",
    "synonyms": [
      "thin"
    ],
    "antonyms": [
      "thick"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 14",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 89,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit14.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of slender",
    "cardRounds": 3,
    "check": {
      "prompt": "The vase has a ___ shape.",
      "form": "slender"
    }
  },
  {
    "id": "vwp14-9",
    "collection": "vwp-unit14",
    "unit": 14,
    "word": "task",
    "partOfSpeech": "noun",
    "meaning": "a job to be done",
    "example": "My first task is to put away the books.",
    "synonyms": [
      "job"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 14",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 89,
    "sourceNote": "Extracted from the supplied Purple workbook; minor wording, grammar and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit14.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of task",
    "cardRounds": 3,
    "check": {
      "prompt": "My first ___ is to put away the books.",
      "form": "task"
    }
  }
];
