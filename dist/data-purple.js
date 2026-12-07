'use strict';
// Fourteen ten-word units from the family-supplied Purple workbook.
const PURPLE_WORDS = [
  {
    "id": "vwp1-0",
    "collection": "vwp-unit1",
    "unit": 1,
    "word": "branch",
    "partOfSpeech": "noun",
    "meaning": "a part of a tree that grows out from its trunk",
    "example": "A bird sat on the branch of the tree.",
    "synonyms": [
      "limb",
      "bough"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 1",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 3,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit1.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of branch",
    "cardRounds": 3,
    "check": {
      "prompt": "A bird sat on the ___ of the tree.",
      "form": "branch"
    }
  },
  {
    "id": "vwp1-1",
    "collection": "vwp-unit1",
    "unit": 1,
    "word": "brave",
    "partOfSpeech": "adjective",
    "meaning": "having courage and facing danger even when you feel afraid",
    "example": "He was brave and climbed the tall rock.",
    "synonyms": [
      "courageous",
      "fearless"
    ],
    "antonyms": [
      "afraid",
      "scared"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 1",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 3,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit1.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of brave",
    "cardRounds": 3,
    "check": {
      "prompt": "He was ___ and climbed the tall rock.",
      "form": "brave"
    }
  },
  {
    "id": "vwp1-2",
    "collection": "vwp-unit1",
    "unit": 1,
    "word": "dash",
    "partOfSpeech": "verb / noun",
    "meaning": "to move quickly (verb); a small amount of something (noun)",
    "example": "The rabbit dashed across the field.",
    "synonyms": [
      "run (verb)",
      "sprint (verb)"
    ],
    "antonyms": [
      "linger (verb)",
      "stay (verb)"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 1",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 3,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit1.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of dash",
    "cardRounds": 3,
    "check": {
      "prompt": "The rabbit ___ across the field.",
      "form": "dashed"
    }
  },
  {
    "id": "vwp1-3",
    "collection": "vwp-unit1",
    "unit": 1,
    "word": "evening",
    "partOfSpeech": "noun",
    "meaning": "the part of the day between afternoon and night",
    "example": "We watched the sunset in the evening.",
    "synonyms": [
      "nightfall",
      "dusk"
    ],
    "antonyms": [
      "morning",
      "daytime"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 1",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 3,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit1.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of evening",
    "cardRounds": 3,
    "check": {
      "prompt": "We watched the sunset in the ___.",
      "form": "evening"
    }
  },
  {
    "id": "vwp1-4",
    "collection": "vwp-unit1",
    "unit": 1,
    "word": "greedy",
    "partOfSpeech": "adjective",
    "meaning": "wanting more of something than is needed",
    "example": "It is not nice to be greedy with cookies.",
    "synonyms": [
      "selfish",
      "grasping"
    ],
    "antonyms": [
      "generous",
      "unselfish"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 1",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 4,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit1.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of greedy",
    "cardRounds": 3,
    "check": {
      "prompt": "It is not nice to be ___ with cookies.",
      "form": "greedy"
    }
  },
  {
    "id": "vwp1-5",
    "collection": "vwp-unit1",
    "unit": 1,
    "word": "pass",
    "partOfSpeech": "verb / noun",
    "meaning": "to go by someone or something (verb); a paper that lets you go somewhere (noun)",
    "example": "The bus will pass our house in a few minutes.",
    "synonyms": [
      "go by (verb)",
      "proceed (verb)",
      "ticket (noun)"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 1",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 4,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit1.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of pass",
    "cardRounds": 3,
    "check": {
      "prompt": "The bus will ___ our house in a few minutes.",
      "form": "pass"
    }
  },
  {
    "id": "vwp1-6",
    "collection": "vwp-unit1",
    "unit": 1,
    "word": "present",
    "partOfSpeech": "noun / adjective",
    "meaning": "something you give to someone (noun); being there (adjective)",
    "example": "She gave her friend a beautiful present for her birthday.",
    "synonyms": [
      "gift (noun)",
      "offering (noun)"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 1",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 4,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit1.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of present",
    "cardRounds": 3,
    "check": {
      "prompt": "She gave her friend a beautiful ___ for her birthday.",
      "form": "present"
    }
  },
  {
    "id": "vwp1-7",
    "collection": "vwp-unit1",
    "unit": 1,
    "word": "stream",
    "partOfSpeech": "noun",
    "meaning": "a narrow, shallow body of flowing water",
    "example": "We followed the stream into the forest.",
    "synonyms": [
      "brook",
      "creek"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 1",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 4,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit1.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of stream",
    "cardRounds": 3,
    "check": {
      "prompt": "We followed the ___ into the forest.",
      "form": "stream"
    }
  },
  {
    "id": "vwp1-8",
    "collection": "vwp-unit1",
    "unit": 1,
    "word": "trail",
    "partOfSpeech": "noun",
    "meaning": "a path for people to follow, especially in the woods",
    "example": "We took a trail through the woods.",
    "synonyms": [
      "path",
      "track",
      "way"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 1",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 5,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit1.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of trail",
    "cardRounds": 3,
    "check": {
      "prompt": "We took a ___ through the woods.",
      "form": "trail"
    }
  },
  {
    "id": "vwp1-9",
    "collection": "vwp-unit1",
    "unit": 1,
    "word": "wise",
    "partOfSpeech": "adjective",
    "meaning": "showing good sense and judgment",
    "example": "The owl is known as a wise animal.",
    "synonyms": [
      "smart",
      "clever"
    ],
    "antonyms": [
      "foolish",
      "silly"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 1",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 5,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit1.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of wise",
    "cardRounds": 3,
    "check": {
      "prompt": "The owl is known as a ___ animal.",
      "form": "wise"
    }
  },
  {
    "id": "vwp2-0",
    "collection": "vwp-unit2",
    "unit": 2,
    "word": "bench",
    "partOfSpeech": "noun",
    "meaning": "a long, narrow seat for a few people to sit on",
    "example": "We sat on the bench at the park.",
    "synonyms": [
      "seat"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 2",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 18,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit2.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of bench",
    "cardRounds": 3,
    "check": {
      "prompt": "We sat on the ___ at the park.",
      "form": "bench"
    }
  },
  {
    "id": "vwp2-1",
    "collection": "vwp-unit2",
    "unit": 2,
    "word": "bridge",
    "partOfSpeech": "noun",
    "meaning": "a structure that lets people or vehicles go across water or a road",
    "example": "We walked over the bridge.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 2",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 18,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit2.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of bridge",
    "cardRounds": 3,
    "check": {
      "prompt": "We walked over the ___.",
      "form": "bridge"
    }
  },
  {
    "id": "vwp2-2",
    "collection": "vwp-unit2",
    "unit": 2,
    "word": "cross",
    "partOfSpeech": "verb / adjective",
    "meaning": "to go from one side to another (verb); angry or not pleased (adjective)",
    "example": "We cross the street.",
    "synonyms": [
      "go across (verb)"
    ],
    "antonyms": [
      "pleased (adjective)"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 2",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 18,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit2.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of cross",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ the street.",
      "form": "cross"
    }
  },
  {
    "id": "vwp2-3",
    "collection": "vwp-unit2",
    "unit": 2,
    "word": "crowd",
    "partOfSpeech": "noun",
    "meaning": "a lot of people all together",
    "example": "A crowd watched the parade.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 2",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 18,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit2.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of crowd",
    "cardRounds": 3,
    "check": {
      "prompt": "A ___ watched the parade.",
      "form": "crowd"
    }
  },
  {
    "id": "vwp2-4",
    "collection": "vwp-unit2",
    "unit": 2,
    "word": "deep",
    "partOfSpeech": "adjective",
    "meaning": "a long way down",
    "example": "The well is deep.",
    "synonyms": [],
    "antonyms": [
      "shallow"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 2",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 19,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit2.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of deep",
    "cardRounds": 3,
    "check": {
      "prompt": "The well is ___.",
      "form": "deep"
    }
  },
  {
    "id": "vwp2-5",
    "collection": "vwp-unit2",
    "unit": 2,
    "word": "fresh",
    "partOfSpeech": "adjective",
    "meaning": "new or recently made; also, cool and refreshing",
    "example": "The bread is fresh from the oven.",
    "synonyms": [
      "refreshing (air)"
    ],
    "antonyms": [
      "old"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 2",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 19,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit2.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of fresh",
    "cardRounds": 3,
    "check": {
      "prompt": "The bread is ___ from the oven.",
      "form": "fresh"
    }
  },
  {
    "id": "vwp2-6",
    "collection": "vwp-unit2",
    "unit": 2,
    "word": "frown",
    "partOfSpeech": "verb / noun",
    "meaning": "to bring your eyebrows together when unhappy or annoyed (verb); an unhappy look on your face (noun)",
    "example": "She frowned at the noise.",
    "synonyms": [],
    "antonyms": [
      "smile"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 2",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 19,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit2.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of frown",
    "cardRounds": 3,
    "check": {
      "prompt": "She ___ at the noise.",
      "form": "frowned"
    }
  },
  {
    "id": "vwp2-7",
    "collection": "vwp-unit2",
    "unit": 2,
    "word": "signal",
    "partOfSpeech": "noun",
    "meaning": "something that sends a message or a warning",
    "example": "The red signal told us to stop.",
    "synonyms": [
      "sign"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 2",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 19,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit2.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of signal",
    "cardRounds": 3,
    "check": {
      "prompt": "The red ___ told us to stop.",
      "form": "signal"
    }
  },
  {
    "id": "vwp2-8",
    "collection": "vwp-unit2",
    "unit": 2,
    "word": "travel",
    "partOfSpeech": "verb",
    "meaning": "to go from one place to another",
    "example": "We travel by bus to visit Grandma.",
    "synonyms": [
      "go from one place to another"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 2",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 20,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit2.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of travel",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ by bus to visit Grandma.",
      "form": "travel"
    }
  },
  {
    "id": "vwp2-9",
    "collection": "vwp-unit2",
    "unit": 2,
    "word": "worry",
    "partOfSpeech": "verb",
    "meaning": "to feel that something bad may happen",
    "example": "I worry when I cannot find my backpack.",
    "synonyms": [],
    "antonyms": [
      "feel calm"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 2",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 20,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit2.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of worry",
    "cardRounds": 3,
    "check": {
      "prompt": "I ___ when I cannot find my backpack.",
      "form": "worry"
    }
  },
  {
    "id": "vwp3-0",
    "collection": "vwp-unit3",
    "unit": 3,
    "word": "beach",
    "partOfSpeech": "noun",
    "meaning": "a strip of land near the water that is usually sandy",
    "example": "We played on the beach.",
    "synonyms": [
      "shore"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 3",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 35,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit3.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of beach",
    "cardRounds": 3,
    "check": {
      "prompt": "We played on the ___.",
      "form": "beach"
    }
  },
  {
    "id": "vwp3-1",
    "collection": "vwp-unit3",
    "unit": 3,
    "word": "center",
    "partOfSpeech": "noun",
    "meaning": "the place in the middle of something",
    "example": "The star is in the center of the circle.",
    "synonyms": [
      "middle"
    ],
    "antonyms": [
      "edge"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 3",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 35,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit3.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of center",
    "cardRounds": 3,
    "check": {
      "prompt": "The star is in the ___ of the circle.",
      "form": "center"
    }
  },
  {
    "id": "vwp3-2",
    "collection": "vwp-unit3",
    "unit": 3,
    "word": "finally",
    "partOfSpeech": "adverb",
    "meaning": "at last",
    "example": "Finally, the bus came.",
    "synonyms": [
      "at last"
    ],
    "antonyms": [
      "first"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 3",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 35,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit3.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of finally",
    "cardRounds": 3,
    "check": {
      "prompt": "___, the bus came.",
      "form": "finally"
    }
  },
  {
    "id": "vwp3-3",
    "collection": "vwp-unit3",
    "unit": 3,
    "word": "idea",
    "partOfSpeech": "noun",
    "meaning": "a thought or a plan",
    "example": "I have an idea for a game.",
    "synonyms": [
      "thought",
      "plan"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 3",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 35,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit3.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of idea",
    "cardRounds": 3,
    "check": {
      "prompt": "I have an ___ for a game.",
      "form": "idea"
    }
  },
  {
    "id": "vwp3-4",
    "collection": "vwp-unit3",
    "unit": 3,
    "word": "ocean",
    "partOfSpeech": "noun",
    "meaning": "a very large area of salt water",
    "example": "A whale lives in the ocean.",
    "synonyms": [
      "sea"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 3",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 36,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit3.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of ocean",
    "cardRounds": 3,
    "check": {
      "prompt": "A whale lives in the ___.",
      "form": "ocean"
    }
  },
  {
    "id": "vwp3-5",
    "collection": "vwp-unit3",
    "unit": 3,
    "word": "seashell",
    "partOfSpeech": "noun",
    "meaning": "the shell of a sea animal, such as an oyster or clam",
    "example": "I found a seashell in the sand.",
    "synonyms": [
      "shell"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 3",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 36,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit3.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of seashell",
    "cardRounds": 3,
    "check": {
      "prompt": "I found a ___ in the sand.",
      "form": "seashell"
    }
  },
  {
    "id": "vwp3-6",
    "collection": "vwp-unit3",
    "unit": 3,
    "word": "stack",
    "partOfSpeech": "noun / verb",
    "meaning": "a neat pile of something (noun); to pile one thing on top of another (verb)",
    "example": "Please stack the books.",
    "synonyms": [
      "pile"
    ],
    "antonyms": [
      "spread out (verb)"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 3",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 36,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit3.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of stack",
    "cardRounds": 3,
    "check": {
      "prompt": "Please ___ the books.",
      "form": "stack"
    }
  },
  {
    "id": "vwp3-7",
    "collection": "vwp-unit3",
    "unit": 3,
    "word": "tiny",
    "partOfSpeech": "adjective",
    "meaning": "very small",
    "example": "The crab is tiny.",
    "synonyms": [
      "small"
    ],
    "antonyms": [
      "huge"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 3",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 36,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit3.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of tiny",
    "cardRounds": 3,
    "check": {
      "prompt": "The crab is ___.",
      "form": "tiny"
    }
  },
  {
    "id": "vwp3-8",
    "collection": "vwp-unit3",
    "unit": 3,
    "word": "wave",
    "partOfSpeech": "noun / verb",
    "meaning": "a long, moving bump of water in a lake or ocean (noun); to move your hand back and forth (verb)",
    "example": "We saw a big wave.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 3",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 37,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit3.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of wave",
    "cardRounds": 3,
    "check": {
      "prompt": "We saw a big ___.",
      "form": "wave"
    }
  },
  {
    "id": "vwp3-9",
    "collection": "vwp-unit3",
    "unit": 3,
    "word": "wonder",
    "partOfSpeech": "verb",
    "meaning": "to be curious about something",
    "example": "I wonder what is inside the box.",
    "synonyms": [
      "be curious"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 3",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 37,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit3.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of wonder",
    "cardRounds": 3,
    "check": {
      "prompt": "I ___ what is inside the box.",
      "form": "wonder"
    }
  },
  {
    "id": "vwp4-0",
    "collection": "vwp-unit4",
    "unit": 4,
    "word": "arrive",
    "partOfSpeech": "verb",
    "meaning": "to reach the place you set out for",
    "example": "We arrive at camp before lunch.",
    "synonyms": [
      "reach"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 4",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 52,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit4.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of arrive",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ at camp before lunch.",
      "form": "arrive"
    }
  },
  {
    "id": "vwp4-1",
    "collection": "vwp-unit4",
    "unit": 4,
    "word": "clear",
    "partOfSpeech": "adjective",
    "meaning": "not cloudy or dark; easy to see through",
    "example": "The water is so clear that I can see the fish.",
    "synonyms": [],
    "antonyms": [
      "cloudy"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 4",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 52,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit4.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of clear",
    "cardRounds": 3,
    "check": {
      "prompt": "The water is so ___ that I can see the fish.",
      "form": "clear"
    }
  },
  {
    "id": "vwp4-2",
    "collection": "vwp-unit4",
    "unit": 4,
    "word": "enormous",
    "partOfSpeech": "adjective",
    "meaning": "very big",
    "example": "We saw an enormous whale.",
    "synonyms": [
      "huge"
    ],
    "antonyms": [
      "tiny"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 4",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 52,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit4.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of enormous",
    "cardRounds": 3,
    "check": {
      "prompt": "We saw an ___ whale.",
      "form": "enormous"
    }
  },
  {
    "id": "vwp4-3",
    "collection": "vwp-unit4",
    "unit": 4,
    "word": "exactly",
    "partOfSpeech": "adverb",
    "meaning": "in the same way; with no difference",
    "example": "The two flowers look exactly the same.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 4",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 52,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit4.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of exactly",
    "cardRounds": 3,
    "check": {
      "prompt": "The two flowers look ___ the same.",
      "form": "exactly"
    }
  },
  {
    "id": "vwp4-4",
    "collection": "vwp-unit4",
    "unit": 4,
    "word": "float",
    "partOfSpeech": "verb",
    "meaning": "to stay on top of water or in the air",
    "example": "Leaves float on the pond.",
    "synonyms": [],
    "antonyms": [
      "sink"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 4",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 53,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit4.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of float",
    "cardRounds": 3,
    "check": {
      "prompt": "Leaves ___ on the pond.",
      "form": "float"
    }
  },
  {
    "id": "vwp4-5",
    "collection": "vwp-unit4",
    "unit": 4,
    "word": "midnight",
    "partOfSpeech": "noun",
    "meaning": "twelve o'clock at night",
    "example": "The clock struck midnight.",
    "synonyms": [],
    "antonyms": [
      "noon"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 4",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 53,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit4.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of midnight",
    "cardRounds": 3,
    "check": {
      "prompt": "The clock struck ___.",
      "form": "midnight"
    }
  },
  {
    "id": "vwp4-6",
    "collection": "vwp-unit4",
    "unit": 4,
    "word": "rainbow",
    "partOfSpeech": "noun",
    "meaning": "stripes of color that appear in the sky after rain",
    "example": "A rainbow appeared after the rain.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 4",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 53,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit4.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of rainbow",
    "cardRounds": 3,
    "check": {
      "prompt": "A ___ appeared after the rain.",
      "form": "rainbow"
    }
  },
  {
    "id": "vwp4-7",
    "collection": "vwp-unit4",
    "unit": 4,
    "word": "snowstorm",
    "partOfSpeech": "noun",
    "meaning": "a storm with a lot of snow",
    "example": "The snowstorm covered the road.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 4",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 53,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit4.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of snowstorm",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ covered the road.",
      "form": "snowstorm"
    }
  },
  {
    "id": "vwp4-8",
    "collection": "vwp-unit4",
    "unit": 4,
    "word": "weekend",
    "partOfSpeech": "noun",
    "meaning": "the two days of the week called Saturday and Sunday",
    "example": "We go hiking on the weekend.",
    "synonyms": [],
    "antonyms": [
      "weekday"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 4",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 54,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit4.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of weekend",
    "cardRounds": 3,
    "check": {
      "prompt": "We go hiking on the ___.",
      "form": "weekend"
    }
  },
  {
    "id": "vwp4-9",
    "collection": "vwp-unit4",
    "unit": 4,
    "word": "whisper",
    "partOfSpeech": "verb",
    "meaning": "to speak in a very soft and quiet voice",
    "example": "Please whisper in the library.",
    "synonyms": [],
    "antonyms": [
      "shout"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 4",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 54,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit4.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of whisper",
    "cardRounds": 3,
    "check": {
      "prompt": "Please ___ in the library.",
      "form": "whisper"
    }
  },
  {
    "id": "vwp5-0",
    "collection": "vwp-unit5",
    "unit": 5,
    "word": "bright",
    "partOfSpeech": "adjective",
    "meaning": "giving off a lot of light; shiny",
    "example": "The lantern is bright.",
    "synonyms": [
      "shiny"
    ],
    "antonyms": [
      "dim"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 5",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 68,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit5.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of bright",
    "cardRounds": 3,
    "check": {
      "prompt": "The lantern is ___.",
      "form": "bright"
    }
  },
  {
    "id": "vwp5-1",
    "collection": "vwp-unit5",
    "unit": 5,
    "word": "chew",
    "partOfSpeech": "verb",
    "meaning": "to break food into small pieces with your teeth",
    "example": "Please chew your food well.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 5",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 68,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit5.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of chew",
    "cardRounds": 3,
    "check": {
      "prompt": "Please ___ your food well.",
      "form": "chew"
    }
  },
  {
    "id": "vwp5-2",
    "collection": "vwp-unit5",
    "unit": 5,
    "word": "flour",
    "partOfSpeech": "noun",
    "meaning": "grain that is ground into powder and used for baking",
    "example": "Mom used flour to bake bread.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 5",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 68,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit5.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of flour",
    "cardRounds": 3,
    "check": {
      "prompt": "Mom used ___ to bake bread.",
      "form": "flour"
    }
  },
  {
    "id": "vwp5-3",
    "collection": "vwp-unit5",
    "unit": 5,
    "word": "forest",
    "partOfSpeech": "noun",
    "meaning": "a large area with many trees",
    "example": "We walked through the forest.",
    "synonyms": [
      "woods"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 5",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 68,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit5.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of forest",
    "cardRounds": 3,
    "check": {
      "prompt": "We walked through the ___.",
      "form": "forest"
    }
  },
  {
    "id": "vwp5-4",
    "collection": "vwp-unit5",
    "unit": 5,
    "word": "hour",
    "partOfSpeech": "noun",
    "meaning": "a unit of time that is sixty minutes long",
    "example": "The class lasts one hour.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 5",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 69,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit5.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of hour",
    "cardRounds": 3,
    "check": {
      "prompt": "The class lasts one ___.",
      "form": "hour"
    }
  },
  {
    "id": "vwp5-5",
    "collection": "vwp-unit5",
    "unit": 5,
    "word": "inn",
    "partOfSpeech": "noun",
    "meaning": "a small place where people can rent rooms and stay for the night",
    "example": "We stayed at a cozy inn.",
    "synonyms": [
      "lodge"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 5",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 69,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit5.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of inn",
    "cardRounds": 3,
    "check": {
      "prompt": "We stayed at a cozy ___.",
      "form": "inn"
    }
  },
  {
    "id": "vwp5-6",
    "collection": "vwp-unit5",
    "unit": 5,
    "word": "island",
    "partOfSpeech": "noun",
    "meaning": "land that has water all around it",
    "example": "We took a boat to the island.",
    "synonyms": [],
    "antonyms": [
      "mainland"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 5",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 69,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit5.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of island",
    "cardRounds": 3,
    "check": {
      "prompt": "We took a boat to the ___.",
      "form": "island"
    }
  },
  {
    "id": "vwp5-7",
    "collection": "vwp-unit5",
    "unit": 5,
    "word": "nibble",
    "partOfSpeech": "verb",
    "meaning": "to eat with very small bites",
    "example": "The rabbit likes to nibble lettuce.",
    "synonyms": [],
    "antonyms": [
      "gobble"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 5",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 69,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit5.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of nibble",
    "cardRounds": 3,
    "check": {
      "prompt": "The rabbit likes to ___ lettuce.",
      "form": "nibble"
    }
  },
  {
    "id": "vwp5-8",
    "collection": "vwp-unit5",
    "unit": 5,
    "word": "pale",
    "partOfSpeech": "adjective",
    "meaning": "having little color",
    "example": "The flower looked pale in the shade.",
    "synonyms": [],
    "antonyms": [
      "colorful"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 5",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 70,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit5.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of pale",
    "cardRounds": 3,
    "check": {
      "prompt": "The flower looked ___ in the shade.",
      "form": "pale"
    }
  },
  {
    "id": "vwp5-9",
    "collection": "vwp-unit5",
    "unit": 5,
    "word": "warn",
    "partOfSpeech": "verb",
    "meaning": "to tell someone about possible danger",
    "example": "Adults warn children about fire.",
    "synonyms": [
      "alert"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 5",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 70,
    "sourceFile": "purple_1_14 (1)-1.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit5.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of warn",
    "cardRounds": 3,
    "check": {
      "prompt": "Adults ___ children about fire.",
      "form": "warn"
    }
  },
  {
    "id": "vwp6-0",
    "collection": "vwp-unit6",
    "unit": 6,
    "word": "agree",
    "partOfSpeech": "verb",
    "meaning": "to think the same way someone else thinks",
    "example": "I agree with your idea.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 6",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 2,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit6.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of agree",
    "cardRounds": 3,
    "check": {
      "prompt": "I ___ with your idea.",
      "form": "agree"
    }
  },
  {
    "id": "vwp6-1",
    "collection": "vwp-unit6",
    "unit": 6,
    "word": "bare",
    "partOfSpeech": "adjective",
    "meaning": "not covered",
    "example": "His bare feet touched the grass.",
    "synonyms": [],
    "antonyms": [
      "covered"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 6",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 2,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit6.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of bare",
    "cardRounds": 3,
    "check": {
      "prompt": "His ___ feet touched the grass.",
      "form": "bare"
    }
  },
  {
    "id": "vwp6-2",
    "collection": "vwp-unit6",
    "unit": 6,
    "word": "famous",
    "partOfSpeech": "adjective",
    "meaning": "well-known by many people",
    "example": "The famous athlete waved to the crowd.",
    "synonyms": [
      "well-known"
    ],
    "antonyms": [
      "unknown"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 6",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 2,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit6.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of famous",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ athlete waved to the crowd.",
      "form": "famous"
    }
  },
  {
    "id": "vwp6-3",
    "collection": "vwp-unit6",
    "unit": 6,
    "word": "feast",
    "partOfSpeech": "noun",
    "meaning": "a very large meal on a special day",
    "example": "We shared a feast on the holiday.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 6",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 2,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit6.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of feast",
    "cardRounds": 3,
    "check": {
      "prompt": "We shared a ___ on the holiday.",
      "form": "feast"
    }
  },
  {
    "id": "vwp6-4",
    "collection": "vwp-unit6",
    "unit": 6,
    "word": "gentle",
    "partOfSpeech": "adjective",
    "meaning": "soft and mild",
    "example": "Please use a gentle touch with the kitten.",
    "synonyms": [
      "soft"
    ],
    "antonyms": [
      "rough"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 6",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 3,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit6.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of gentle",
    "cardRounds": 3,
    "check": {
      "prompt": "Please use a ___ touch with the kitten.",
      "form": "gentle"
    }
  },
  {
    "id": "vwp6-5",
    "collection": "vwp-unit6",
    "unit": 6,
    "word": "hero",
    "partOfSpeech": "noun",
    "meaning": "a person who is brave and does good things",
    "example": "The hero helped the family.",
    "synonyms": [],
    "antonyms": [
      "villain"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 6",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 3,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit6.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of hero",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ helped the family.",
      "form": "hero"
    }
  },
  {
    "id": "vwp6-6",
    "collection": "vwp-unit6",
    "unit": 6,
    "word": "leader",
    "partOfSpeech": "noun",
    "meaning": "a person who shows people where to go or how to do something",
    "example": "Our leader showed us the trail.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 6",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 3,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit6.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of leader",
    "cardRounds": 3,
    "check": {
      "prompt": "Our ___ showed us the trail.",
      "form": "leader"
    }
  },
  {
    "id": "vwp6-7",
    "collection": "vwp-unit6",
    "unit": 6,
    "word": "notice",
    "partOfSpeech": "verb / noun",
    "meaning": "to see something or become aware of it for the first time (verb); a sign put up for people to read (noun)",
    "example": "I notice the bird in the tree.",
    "synonyms": [
      "see (verb)"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 6",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 3,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit6.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of notice",
    "cardRounds": 3,
    "check": {
      "prompt": "I ___ the bird in the tree.",
      "form": "notice"
    }
  },
  {
    "id": "vwp6-8",
    "collection": "vwp-unit6",
    "unit": 6,
    "word": "search",
    "partOfSpeech": "verb",
    "meaning": "to look for or try to find",
    "example": "We search for shells on the beach.",
    "synonyms": [
      "look for"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 6",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 4,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit6.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of search",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ for shells on the beach.",
      "form": "search"
    }
  },
  {
    "id": "vwp6-9",
    "collection": "vwp-unit6",
    "unit": 6,
    "word": "weak",
    "partOfSpeech": "adjective",
    "meaning": "not strong",
    "example": "After the long hike, my legs felt weak.",
    "synonyms": [],
    "antonyms": [
      "strong"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 6",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 4,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit6.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of weak",
    "cardRounds": 3,
    "check": {
      "prompt": "After the long hike, my legs felt ___.",
      "form": "weak"
    }
  },
  {
    "id": "vwp7-0",
    "collection": "vwp-unit7",
    "unit": 7,
    "word": "alarm",
    "partOfSpeech": "noun",
    "meaning": "something that wakes people or warns them of danger, such as a bell or buzzer",
    "example": "The alarm rang when it was time to wake up.",
    "synonyms": [
      "alert"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 7",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 19,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit7.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of alarm",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ rang when it was time to wake up.",
      "form": "alarm"
    }
  },
  {
    "id": "vwp7-1",
    "collection": "vwp-unit7",
    "unit": 7,
    "word": "collect",
    "partOfSpeech": "verb",
    "meaning": "to gather things together",
    "example": "We collect leaves in a basket.",
    "synonyms": [
      "gather"
    ],
    "antonyms": [
      "scatter"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 7",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 19,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit7.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of collect",
    "cardRounds": 3,
    "check": {
      "prompt": "We ___ leaves in a basket.",
      "form": "collect"
    }
  },
  {
    "id": "vwp7-2",
    "collection": "vwp-unit7",
    "unit": 7,
    "word": "damp",
    "partOfSpeech": "adjective",
    "meaning": "a little wet or moist",
    "example": "The grass felt damp after the rain.",
    "synonyms": [
      "moist"
    ],
    "antonyms": [
      "dry"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 7",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 19,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit7.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of damp",
    "cardRounds": 3,
    "check": {
      "prompt": "The grass felt ___ after the rain.",
      "form": "damp"
    }
  },
  {
    "id": "vwp7-3",
    "collection": "vwp-unit7",
    "unit": 7,
    "word": "insect",
    "partOfSpeech": "noun",
    "meaning": "a small animal with three main body parts, six legs, and no backbone",
    "example": "The insect crawled on the leaf.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 7",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 19,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit7.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of insect",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ crawled on the leaf.",
      "form": "insect"
    }
  },
  {
    "id": "vwp7-4",
    "collection": "vwp-unit7",
    "unit": 7,
    "word": "plant",
    "partOfSpeech": "noun / verb",
    "meaning": "a living thing that grows in soil or water (noun); to put a seed into the ground so it can grow (verb)",
    "example": "The plant has bright green leaves.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 7",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 20,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit7.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of plant",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ has bright green leaves.",
      "form": "plant"
    }
  },
  {
    "id": "vwp7-5",
    "collection": "vwp-unit7",
    "unit": 7,
    "word": "safe",
    "partOfSpeech": "adjective / noun",
    "meaning": "not in danger of being harmed or stolen (adjective); a strong box for locking up valuable things (noun)",
    "example": "The kitten is safe inside the house.",
    "synonyms": [
      "protected (adjective)"
    ],
    "antonyms": [
      "unsafe (adjective)"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 7",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 20,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit7.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of safe",
    "cardRounds": 3,
    "check": {
      "prompt": "The kitten is ___ inside the house.",
      "form": "safe"
    }
  },
  {
    "id": "vwp7-6",
    "collection": "vwp-unit7",
    "unit": 7,
    "word": "scatter",
    "partOfSpeech": "verb",
    "meaning": "to throw things over a large area",
    "example": "The children scatter seeds in the garden.",
    "synonyms": [
      "spread"
    ],
    "antonyms": [
      "collect"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 7",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 20,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit7.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of scatter",
    "cardRounds": 3,
    "check": {
      "prompt": "The children ___ seeds in the garden.",
      "form": "scatter"
    }
  },
  {
    "id": "vwp7-7",
    "collection": "vwp-unit7",
    "unit": 7,
    "word": "soil",
    "partOfSpeech": "noun",
    "meaning": "the dirt or earth that plants grow in",
    "example": "The worm moved through the soil.",
    "synonyms": [
      "dirt"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 7",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 20,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit7.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of soil",
    "cardRounds": 3,
    "check": {
      "prompt": "The worm moved through the ___.",
      "form": "soil"
    }
  },
  {
    "id": "vwp7-8",
    "collection": "vwp-unit7",
    "unit": 7,
    "word": "team",
    "partOfSpeech": "noun",
    "meaning": "a group of people who work together or play a sport together",
    "example": "Our team worked together in the garden.",
    "synonyms": [
      "group"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 7",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 21,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit7.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of team",
    "cardRounds": 3,
    "check": {
      "prompt": "Our ___ worked together in the garden.",
      "form": "team"
    }
  },
  {
    "id": "vwp7-9",
    "collection": "vwp-unit7",
    "unit": 7,
    "word": "tool",
    "partOfSpeech": "noun",
    "meaning": "a piece of equipment used to do a certain job",
    "example": "A shovel is a useful tool for digging.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 7",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 21,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit7.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of tool",
    "cardRounds": 3,
    "check": {
      "prompt": "A shovel is a useful ___ for digging.",
      "form": "tool"
    }
  },
  {
    "id": "vwp8-0",
    "collection": "vwp-unit8",
    "unit": 8,
    "word": "dive",
    "partOfSpeech": "verb",
    "meaning": "to go head first into water with your arms stretched out in front",
    "example": "The swimmer will dive into the pool.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 8",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 36,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit8.webp",
    "pictureIndex": 0,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of dive",
    "cardRounds": 3,
    "check": {
      "prompt": "The swimmer will ___ into the pool.",
      "form": "dive"
    }
  },
  {
    "id": "vwp8-1",
    "collection": "vwp-unit8",
    "unit": 8,
    "word": "enemy",
    "partOfSpeech": "noun",
    "meaning": "an animal or person who wants to harm another animal or person",
    "example": "The rabbit ran from its enemy.",
    "synonyms": [],
    "antonyms": [
      "friend"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 8",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 36,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit8.webp",
    "pictureIndex": 1,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of enemy",
    "cardRounds": 3,
    "check": {
      "prompt": "The rabbit ran from its ___.",
      "form": "enemy"
    }
  },
  {
    "id": "vwp8-2",
    "collection": "vwp-unit8",
    "unit": 8,
    "word": "frighten",
    "partOfSpeech": "verb",
    "meaning": "to scare someone",
    "example": "Loud thunder can frighten a baby.",
    "synonyms": [
      "scare"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 8",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 36,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit8.webp",
    "pictureIndex": 2,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of frighten",
    "cardRounds": 3,
    "check": {
      "prompt": "Loud thunder can ___ a baby.",
      "form": "frighten"
    }
  },
  {
    "id": "vwp8-3",
    "collection": "vwp-unit8",
    "unit": 8,
    "word": "herd",
    "partOfSpeech": "noun",
    "meaning": "a group of animals that may feed or travel together",
    "example": "A herd of cows moved across the field.",
    "synonyms": [
      "group"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 8",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 36,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit8.webp",
    "pictureIndex": 3,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of herd",
    "cardRounds": 3,
    "check": {
      "prompt": "A ___ of cows moved across the field.",
      "form": "herd"
    }
  },
  {
    "id": "vwp8-4",
    "collection": "vwp-unit8",
    "unit": 8,
    "word": "pack",
    "partOfSpeech": "verb / noun",
    "meaning": "to put things into a container such as a bag or suitcase (verb); a group of animals, people, or things (noun)",
    "example": "Please pack your towel in the beach bag.",
    "synonyms": [],
    "antonyms": [
      "unpack (verb)"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 8",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 37,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit8.webp",
    "pictureIndex": 4,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of pack",
    "cardRounds": 3,
    "check": {
      "prompt": "Please ___ your towel in the beach bag.",
      "form": "pack"
    }
  },
  {
    "id": "vwp8-5",
    "collection": "vwp-unit8",
    "unit": 8,
    "word": "prove",
    "partOfSpeech": "verb",
    "meaning": "to show that something is true",
    "example": "These paw prints prove that the dog was here.",
    "synonyms": [
      "show"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 8",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 37,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit8.webp",
    "pictureIndex": 5,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of prove",
    "cardRounds": 3,
    "check": {
      "prompt": "These paw prints ___ that the dog was here.",
      "form": "prove"
    }
  },
  {
    "id": "vwp8-6",
    "collection": "vwp-unit8",
    "unit": 8,
    "word": "seal",
    "partOfSpeech": "noun / verb",
    "meaning": "a sea animal with thick fur and flippers (noun); to close up tightly (verb)",
    "example": "The seal swam in the cold ocean.",
    "synonyms": [],
    "antonyms": [
      "open (verb)"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 8",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 37,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit8.webp",
    "pictureIndex": 6,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of seal",
    "cardRounds": 3,
    "check": {
      "prompt": "The ___ swam in the cold ocean.",
      "form": "seal"
    }
  },
  {
    "id": "vwp8-7",
    "collection": "vwp-unit8",
    "unit": 8,
    "word": "smooth",
    "partOfSpeech": "adjective",
    "meaning": "not rough or bumpy; flat and even",
    "example": "The shell felt smooth in my hand.",
    "synonyms": [
      "even"
    ],
    "antonyms": [
      "rough"
    ],
    "book": "Vocabulary Workshop · Purple · Unit 8",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 37,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit8.webp",
    "pictureIndex": 7,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of smooth",
    "cardRounds": 3,
    "check": {
      "prompt": "The shell felt ___ in my hand.",
      "form": "smooth"
    }
  },
  {
    "id": "vwp8-8",
    "collection": "vwp-unit8",
    "unit": 8,
    "word": "soar",
    "partOfSpeech": "verb",
    "meaning": "to fly very high in the air",
    "example": "We watched the hawk soar above the cliff.",
    "synonyms": [
      "fly"
    ],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 8",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 38,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit8.webp",
    "pictureIndex": 8,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of soar",
    "cardRounds": 3,
    "check": {
      "prompt": "We watched the hawk ___ above the cliff.",
      "form": "soar"
    }
  },
  {
    "id": "vwp8-9",
    "collection": "vwp-unit8",
    "unit": 8,
    "word": "steady",
    "partOfSpeech": "adjective",
    "meaning": "continuing and not changing much",
    "example": "The rain stayed steady all afternoon.",
    "synonyms": [],
    "antonyms": [],
    "book": "Vocabulary Workshop · Purple · Unit 8",
    "source": "Family-supplied Purple workbook",
    "sourcePage": 38,
    "sourceFile": "purple_1_14 (1)-2.pdf",
    "sourceNote": "Extracted from the supplied workbook; wording and sense labels clarified where needed.",
    "pictureAtlas": "purple/unit8.webp",
    "pictureIndex": 9,
    "pictureColumns": 5,
    "pictureRows": 2,
    "imageAlt": "Workbook illustration of steady",
    "cardRounds": 3,
    "check": {
      "prompt": "The rain stayed ___ all afternoon.",
      "form": "steady"
    }
  },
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
