'use strict';
const READING_WORDS = [
  {
    "id": "reading-1-01",
    "collection": "reading-part1",
    "word": "creek",
    "meaning": "a small stream",
    "example": "We followed a creek through the woods.",
    "synonyms": [
      "stream",
      "brook"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 2",
    "pictureAtlas": "reading/part1-1.webp",
    "pictureIndex": 0,
    "imageAlt": "Jiyu by a shallow woodland creek",
    "check": {
      "prompt": "We followed a ___ through the woods.",
      "form": "creek"
    },
    "usage": "Creek sounds like creak. A creek is a small stream."
  },
  {
    "id": "reading-1-creak",
    "collection": "reading-part1",
    "word": "creak",
    "meaning": "to make a long squeaky sound, like an old door moving",
    "example": "The old door began to creak as Jiyu pushed it open.",
    "synonyms": [
      "make a squeaky sound"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "Added for practice with creek",
    "image": "reading/part1-creak.webp",
    "imageAlt": "Jiyu opening an old door that creaks at the hinge",
    "check": {
      "prompt": "The rusty hinge made a long, low sound. The door began to ___.",
      "form": "creak"
    },
    "usage": "Creak sounds like creek. An old door can creak when it opens."
  },
  {
    "id": "reading-1-02",
    "collection": "reading-part1",
    "word": "cupboard",
    "meaning": "a cabinet with a door for keeping things in",
    "example": "Jiyu took a bowl from the cupboard.",
    "synonyms": [
      "cabinet"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 3, 16",
    "pictureAtlas": "reading/part1-1.webp",
    "pictureIndex": 1,
    "imageAlt": "Jiyu opening a kitchen cupboard",
    "check": {
      "prompt": "Jiyu took a bowl from the ___.",
      "form": "cupboard"
    }
  },
  {
    "id": "reading-1-03",
    "collection": "reading-part1",
    "word": "lodge",
    "meaning": "to stay somewhere for a short time",
    "example": "We will lodge in a cabin for two nights.",
    "synonyms": [
      "stay",
      "stay overnight"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 5",
    "pictureAtlas": "reading/part1-1.webp",
    "pictureIndex": 2,
    "imageAlt": "A family arriving to stay at a lodge",
    "check": {
      "prompt": "We will ___ in a cabin for two nights.",
      "form": "lodge"
    }
  },
  {
    "id": "reading-1-04",
    "collection": "reading-part1",
    "word": "depend",
    "meaning": "to be decided by what happens or what something is like",
    "example": "Whether we eat outside will depend on the weather.",
    "synonyms": [
      "be decided by"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 5",
    "pictureAtlas": "reading/part1-1.webp",
    "pictureIndex": 3,
    "imageAlt": "Jiyu checking the weather before a picnic",
    "check": {
      "prompt": "Whether we eat outside will ___ on the weather.",
      "form": "depend"
    },
    "usage": "Whether we go will depend on the weather."
  },
  {
    "id": "reading-1-05",
    "collection": "reading-part1",
    "word": "depend on",
    "meaning": "to trust someone or something to help you",
    "example": "I can depend on my dad to hold the ladder steady.",
    "synonyms": [
      "rely on",
      "count on"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 5",
    "pictureAtlas": "reading/part1-1.webp",
    "pictureIndex": 4,
    "imageAlt": "Jiyu relying on an adult to steady her ladder",
    "check": {
      "prompt": "I can ___ my dad to hold the ladder steady.",
      "form": "depend on"
    },
    "usage": "You can also depend on a person you trust."
  },
  {
    "id": "reading-1-06",
    "collection": "reading-part1",
    "word": "arrange",
    "meaning": "to put things in a certain order or place",
    "example": "Jiyu will arrange the flowers in a vase.",
    "synonyms": [
      "organize",
      "put in order"
    ],
    "antonyms": [
      "mess up"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 5",
    "pictureAtlas": "reading/part1-1.webp",
    "pictureIndex": 5,
    "imageAlt": "Jiyu arranging flowers",
    "check": {
      "prompt": "Jiyu will ___ the flowers in a vase.",
      "form": "arrange"
    }
  },
  {
    "id": "reading-1-07",
    "collection": "reading-part1",
    "word": "hesitate",
    "meaning": "to pause because you are not sure what to do",
    "example": "Jiyu began to hesitate before stepping into the cold pool.",
    "synonyms": [
      "pause",
      "hold back"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 5",
    "pictureAtlas": "reading/part1-1.webp",
    "pictureIndex": 6,
    "imageAlt": "Jiyu pausing at the edge of a pool",
    "check": {
      "prompt": "Jiyu began to ___ before stepping into the cold pool.",
      "form": "hesitate"
    }
  },
  {
    "id": "reading-1-08",
    "collection": "reading-part1",
    "word": "acquire",
    "meaning": "to get something new",
    "example": "The library hopes to acquire more books this year.",
    "synonyms": [
      "get"
    ],
    "antonyms": [
      "lose"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 6",
    "pictureAtlas": "reading/part1-1.webp",
    "pictureIndex": 7,
    "imageAlt": "Jiyu getting a library book",
    "check": {
      "prompt": "The library hopes to ___ more books this year.",
      "form": "acquire"
    }
  },
  {
    "id": "reading-1-09",
    "collection": "reading-part1",
    "word": "display",
    "meaning": "to put something where people can see it",
    "example": "We will display our paintings in the hallway.",
    "synonyms": [
      "show",
      "put on show"
    ],
    "antonyms": [
      "hide"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 6",
    "pictureAtlas": "reading/part1-1.webp",
    "pictureIndex": 8,
    "imageAlt": "Jiyu displaying a painting",
    "check": {
      "prompt": "We will ___ our paintings in the hallway.",
      "form": "display"
    }
  },
  {
    "id": "reading-1-10",
    "collection": "reading-part1",
    "word": "import",
    "meaning": "to bring goods into your country from another country",
    "example": "Stores often import oranges from warmer countries.",
    "synonyms": [
      "bring in"
    ],
    "antonyms": [
      "export"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 6",
    "pictureAtlas": "reading/part1-2.webp",
    "pictureIndex": 0,
    "imageAlt": "A box of fruit arriving from overseas",
    "check": {
      "prompt": "Stores often ___ oranges from warmer countries.",
      "form": "import"
    }
  },
  {
    "id": "reading-1-11",
    "collection": "reading-part1",
    "word": "export",
    "meaning": "to send goods to another country to sell them",
    "example": "The growers export apples to shops overseas.",
    "synonyms": [
      "send out"
    ],
    "antonyms": [
      "import"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · Related to question 6",
    "pictureAtlas": "reading/part1-2.webp",
    "pictureIndex": 1,
    "imageAlt": "Fruit crates being loaded onto a ship",
    "check": {
      "prompt": "The growers ___ apples to shops overseas.",
      "form": "export"
    }
  },
  {
    "id": "reading-1-12",
    "collection": "reading-part1",
    "word": "prefer",
    "meaning": "to like one thing better than another",
    "example": "I prefer apples to pears.",
    "synonyms": [
      "like better",
      "favor"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 6",
    "pictureAtlas": "reading/part1-2.webp",
    "pictureIndex": 2,
    "imageAlt": "Jiyu choosing an apple over a pear",
    "check": {
      "prompt": "I ___ apples to pears.",
      "form": "prefer"
    }
  },
  {
    "id": "reading-1-13",
    "collection": "reading-part1",
    "word": "faint",
    "meaning": "to pass out for a short time",
    "example": "Someone who feels very weak might faint.",
    "synonyms": [
      "pass out"
    ],
    "antonyms": [
      "wake up"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 8",
    "pictureAtlas": "reading/part1-2.webp",
    "pictureIndex": 3,
    "imageAlt": "Someone helping a person who fainted",
    "check": {
      "prompt": "Someone who feels very weak might ___.",
      "form": "faint"
    },
    "usage": "Word forms: faint, fainting, fainted."
  },
  {
    "id": "reading-1-14",
    "collection": "reading-part1",
    "word": "match",
    "meaning": "to be the same in color, shape, or pattern",
    "example": "These two socks match because they have the same red stripes.",
    "synonyms": [
      "go together",
      "be alike"
    ],
    "antonyms": [
      "be different"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 8",
    "pictureAtlas": "reading/part1-2.webp",
    "pictureIndex": 4,
    "imageAlt": "Jiyu holding two matching socks",
    "check": {
      "prompt": "These two socks ___ because they have the same red stripes.",
      "form": "match"
    },
    "usage": "Word forms: match, matching, matched. Matching socks look alike."
  },
  {
    "id": "reading-1-15",
    "collection": "reading-part1",
    "word": "stamp",
    "meaning": "to bring your foot down hard",
    "example": "Jiyu made a splash when she stamped in the puddle.",
    "synonyms": [
      "stomp"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 8, 26",
    "pictureAtlas": "reading/part1-2.webp",
    "pictureIndex": 5,
    "imageAlt": "Jiyu stamping in a puddle",
    "check": {
      "prompt": "Jiyu made a splash when she ___ in the puddle.",
      "form": "stamped"
    },
    "usage": "Stamping is an action. A stamp can also be a small piece of paper you put on a letter."
  },
  {
    "id": "reading-1-16",
    "collection": "reading-part1",
    "word": "button",
    "meaning": "to close clothing by pushing buttons through their holes",
    "example": "Jiyu stopped to button her coat before going outside.",
    "synonyms": [
      "fasten"
    ],
    "antonyms": [
      "unbutton"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 8",
    "pictureAtlas": "reading/part1-2.webp",
    "pictureIndex": 6,
    "imageAlt": "Jiyu fastening a coat button",
    "check": {
      "prompt": "Jiyu stopped to ___ her coat before going outside.",
      "form": "button"
    },
    "usage": "Word forms: button, buttoning, buttoned. A button is also the small piece you fasten."
  },
  {
    "id": "reading-1-17",
    "collection": "reading-part1",
    "word": "wavy",
    "meaning": "shaped like a series of soft curves",
    "example": "The wavy ribbon curled up and down across the table.",
    "synonyms": [
      "curvy"
    ],
    "antonyms": [
      "straight"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 9",
    "pictureAtlas": "reading/part1-2.webp",
    "pictureIndex": 7,
    "imageAlt": "A wavy ribbon",
    "check": {
      "prompt": "The ___ ribbon curled up and down across the table.",
      "form": "wavy"
    }
  },
  {
    "id": "reading-1-18",
    "collection": "reading-part1",
    "word": "store",
    "meaning": "to keep something so you can use it later",
    "example": "Squirrels store nuts to eat in winter.",
    "synonyms": [
      "save",
      "put away"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 16",
    "pictureAtlas": "reading/part1-2.webp",
    "pictureIndex": 8,
    "imageAlt": "Jiyu storing nuts in a jar",
    "check": {
      "prompt": "Squirrels ___ nuts to eat in winter.",
      "form": "store"
    }
  },
  {
    "id": "reading-1-19",
    "collection": "reading-part1",
    "word": "apron",
    "meaning": "something you wear over your clothes to keep them clean",
    "example": "Jiyu tied on an apron before mixing the batter.",
    "synonyms": [],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 17",
    "pictureAtlas": "reading/part1-3.webp",
    "pictureIndex": 0,
    "imageAlt": "Jiyu wearing an apron while baking",
    "check": {
      "prompt": "Jiyu tied on an ___ before mixing the batter.",
      "form": "apron"
    }
  },
  {
    "id": "reading-1-20",
    "collection": "reading-part1",
    "word": "outing",
    "meaning": "a short trip for fun",
    "example": "Our class went on an outing to see a waterfall.",
    "synonyms": [
      "short trip",
      "day trip"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 18",
    "pictureAtlas": "reading/part1-3.webp",
    "pictureIndex": 1,
    "imageAlt": "Jiyu and Grandma on a waterfall outing",
    "check": {
      "prompt": "Our class went on an ___ to see a waterfall.",
      "form": "outing"
    }
  },
  {
    "id": "reading-1-21",
    "collection": "reading-part1",
    "word": "entire",
    "meaning": "all of something from beginning to end",
    "example": "Jiyu finished the entire book before dinner.",
    "synonyms": [
      "whole",
      "complete"
    ],
    "antonyms": [
      "partial"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 19",
    "pictureAtlas": "reading/part1-3.webp",
    "pictureIndex": 2,
    "imageAlt": "Jiyu finishing the entire book",
    "check": {
      "prompt": "Jiyu finished the ___ book before dinner.",
      "form": "entire"
    }
  },
  {
    "id": "reading-1-22",
    "collection": "reading-part1",
    "word": "whole",
    "meaning": "all of something with no part missing",
    "example": "We put the whole pizza on the table before cutting it.",
    "synonyms": [
      "entire",
      "complete"
    ],
    "antonyms": [
      "partial"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 19, 24",
    "pictureAtlas": "reading/part1-3.webp",
    "pictureIndex": 3,
    "imageAlt": "A whole uncut pizza",
    "check": {
      "prompt": "We put the ___ pizza on the table before cutting it.",
      "form": "whole"
    }
  },
  {
    "id": "reading-1-23",
    "collection": "reading-part1",
    "word": "squeak",
    "meaning": "to make a short, high sound",
    "example": "The rubber duck will squeak when you squeeze it.",
    "synonyms": [
      "make a high sound"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 20",
    "pictureAtlas": "reading/part1-3.webp",
    "pictureIndex": 4,
    "imageAlt": "Jiyu squeezing a rubber duck",
    "check": {
      "prompt": "The rubber duck will ___ when you squeeze it.",
      "form": "squeak"
    }
  },
  {
    "id": "reading-1-24",
    "collection": "reading-part1",
    "word": "expect",
    "meaning": "to think something will probably happen",
    "example": "I expect my friend to arrive soon.",
    "synonyms": [
      "think will happen"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 20",
    "pictureAtlas": "reading/part1-3.webp",
    "pictureIndex": 5,
    "imageAlt": "Jiyu watching for an expected guest",
    "check": {
      "prompt": "I ___ my friend to arrive soon.",
      "form": "expect"
    }
  },
  {
    "id": "reading-1-25",
    "collection": "reading-part1",
    "word": "predict",
    "meaning": "to say what you think will happen before it does",
    "example": "The dark clouds helped Jiyu predict that it would rain.",
    "synonyms": [
      "make a guess",
      "forecast"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · Added for practice",
    "pictureAtlas": "reading/part1-3.webp",
    "pictureIndex": 6,
    "imageAlt": "Rain clouds prompting Jiyu to take an umbrella",
    "check": {
      "prompt": "The dark clouds helped Jiyu ___ that it would rain.",
      "form": "predict"
    }
  },
  {
    "id": "reading-1-26",
    "collection": "reading-part1",
    "word": "hand down",
    "meaning": "to pass something from an older person to a younger person",
    "example": "Grandma will hand down her favorite quilt to Jiyu.",
    "synonyms": [
      "pass on",
      "pass down"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 22",
    "pictureAtlas": "reading/part1-3.webp",
    "pictureIndex": 7,
    "imageAlt": "Grandma handing down a quilt",
    "check": {
      "prompt": "Grandma will ___ her favorite quilt to Jiyu.",
      "form": "hand down"
    }
  },
  {
    "id": "reading-1-27",
    "collection": "reading-part1",
    "word": "legend",
    "meaning": "an old story people have told for many years",
    "example": "Grandma told a legend about a creature in the lake.",
    "synonyms": [
      "old tale",
      "traditional story"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 22",
    "pictureAtlas": "reading/part1-3.webp",
    "pictureIndex": 8,
    "imageAlt": "Grandma telling Jiyu an old legend",
    "check": {
      "prompt": "Grandma told a ___ about a creature in the lake.",
      "form": "legend"
    }
  },
  {
    "id": "reading-1-28",
    "collection": "reading-part1",
    "word": "legendary",
    "meaning": "very famous and remembered by many people",
    "example": "The legendary runner's medals were on display at the museum.",
    "synonyms": [
      "famous",
      "well-known"
    ],
    "antonyms": [
      "unknown"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · Related to question 22",
    "pictureAtlas": "reading/part1-4.webp",
    "pictureIndex": 0,
    "imageAlt": "A museum display about a famous runner",
    "check": {
      "prompt": "The ___ runner's medals were on display at the museum.",
      "form": "legendary"
    }
  },
  {
    "id": "reading-1-29",
    "collection": "reading-part1",
    "word": "earn",
    "meaning": "to get money by doing work",
    "example": "Jiyu helped a neighbor water plants to earn a little money.",
    "synonyms": [
      "make money",
      "get paid"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 26",
    "pictureAtlas": "reading/part1-4.webp",
    "pictureIndex": 1,
    "imageAlt": "Jiyu earning coins by helping with plants",
    "check": {
      "prompt": "Jiyu helped a neighbor water plants to ___ a little money.",
      "form": "earn"
    }
  },
  {
    "id": "reading-1-30",
    "collection": "reading-part1",
    "word": "metal",
    "meaning": "a material such as gold, iron, or steel",
    "example": "The spoon is made of metal, so it shines.",
    "synonyms": [],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 27",
    "pictureAtlas": "reading/part1-4.webp",
    "pictureIndex": 2,
    "imageAlt": "A shiny metal spoon and bowl",
    "check": {
      "prompt": "The spoon is made of ___, so it shines.",
      "form": "metal"
    }
  },
  {
    "id": "reading-1-31",
    "collection": "reading-part1",
    "word": "memorize",
    "meaning": "to learn something so well you can say it without looking",
    "example": "Jiyu read the poem aloud to memorize it.",
    "synonyms": [
      "learn by heart"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · Related to question 28",
    "pictureAtlas": "reading/part1-4.webp",
    "pictureIndex": 3,
    "imageAlt": "Jiyu practicing lines to remember them",
    "check": {
      "prompt": "Jiyu read the poem aloud to ___ it.",
      "form": "memorize"
    }
  },
  {
    "id": "reading-1-32",
    "collection": "reading-part1",
    "word": "memory",
    "meaning": "the ability to remember things, or something you remember",
    "example": "Jiyu can say the alphabet from memory.",
    "synonyms": [
      "ability to remember"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 28",
    "pictureAtlas": "reading/part1-4.webp",
    "pictureIndex": 4,
    "imageAlt": "Jiyu remembering ballet class",
    "check": {
      "prompt": "Jiyu can say the alphabet from ___.",
      "form": "memory"
    },
    "usage": "From memory means without looking at what you learned."
  },
  {
    "id": "reading-1-33",
    "collection": "reading-part1",
    "word": "rough",
    "meaning": "scratchy or uneven when you touch it",
    "example": "The rough bark scratched my fingers.",
    "synonyms": [
      "scratchy",
      "coarse"
    ],
    "antonyms": [
      "smooth"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 32",
    "pictureAtlas": "reading/part1-4.webp",
    "pictureIndex": 5,
    "imageAlt": "Jiyu feeling rough tree bark",
    "check": {
      "prompt": "The ___ bark scratched my fingers.",
      "form": "rough"
    }
  },
  {
    "id": "reading-1-34",
    "collection": "reading-part1",
    "word": "tough",
    "meaning": "strong and hard to tear or break",
    "example": "This piece of leather is too tough to tear by hand.",
    "synonyms": [
      "strong",
      "sturdy"
    ],
    "antonyms": [
      "easy to break"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · Related to question 32",
    "pictureAtlas": "reading/part1-4.webp",
    "pictureIndex": 6,
    "imageAlt": "Jiyu trying to bend tough leather",
    "check": {
      "prompt": "This piece of leather is too ___ to tear by hand.",
      "form": "tough"
    }
  },
  {
    "id": "reading-1-35",
    "collection": "reading-part1",
    "word": "bumpy",
    "meaning": "covered with lots of little bumps",
    "example": "The bike shook as we rode along the bumpy path.",
    "synonyms": [
      "uneven"
    ],
    "antonyms": [
      "smooth",
      "even"
    ],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 32",
    "pictureAtlas": "reading/part1-4.webp",
    "pictureIndex": 7,
    "imageAlt": "Jiyu cycling over a bumpy path",
    "check": {
      "prompt": "The bike shook as we rode along the ___ path.",
      "form": "bumpy"
    }
  },
  {
    "id": "reading-1-36",
    "collection": "reading-part1",
    "word": "tailor",
    "meaning": "a person who makes or changes clothes to fit people",
    "example": "The tailor measured the sleeve before sewing the jacket.",
    "synonyms": [
      "clothes maker"
    ],
    "antonyms": [],
    "cardRounds": 3,
    "book": "Word From Reading · Part 1",
    "source": "SR Reading Practice · 34",
    "pictureAtlas": "reading/part1-4.webp",
    "pictureIndex": 8,
    "imageAlt": "A tailor measuring a jacket sleeve",
    "check": {
      "prompt": "The ___ measured the sleeve before sewing the jacket.",
      "form": "tailor"
    }
  }
];
