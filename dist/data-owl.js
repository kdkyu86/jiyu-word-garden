'use strict';
const OWL_WORDS = [
  {
    "id": "owl3-0",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "swamp",
    "meaning": "wet land with shallow water, soft mud, and plants",
    "example": "We walked past a swamp.",
    "visual": "🌿",
    "source": "Practice example",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-1",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "perhaps",
    "meaning": "maybe; something might be true",
    "example": "Perhaps he’s her brother?",
    "visual": "🤔",
    "source": "From your reading notes",
    "note": "perhapa → perhaps.",
    "cardRounds": 2
  },
  {
    "id": "owl3-2",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "chat",
    "meaning": "to talk in a friendly way",
    "example": "We need to stop chatting.",
    "visual": "💬",
    "source": "From your reading notes",
    "note": "stap → stop.",
    "cardRounds": 2
  },
  {
    "id": "owl3-3",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "cage",
    "meaning": "a space with bars or wire that keeps an animal inside",
    "example": "Their cage has a little door.",
    "visual": "cage",
    "source": "Practice example",
    "note": "",
    "cardRounds": 2,
    "image": "assets/cage.svg",
    "imageAlt": "An empty metal bird cage with bars and a door"
  },
  {
    "id": "owl3-4",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "fabulous",
    "meaning": "very, very good; wonderful",
    "example": "Your picture looks fabulous!",
    "visual": "✨",
    "source": "Practice example",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-5",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "critter",
    "meaning": "a small animal; a friendly, informal word",
    "example": "A tiny critter hid under a leaf.",
    "visual": "🐿️",
    "source": "Practice example",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-6",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "treat",
    "meaning": "a special snack or something nice to enjoy",
    "example": "We brought critter treats.",
    "visual": "🍪",
    "source": "Practice example",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-7",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "borrow",
    "meaning": "to use something that belongs to someone else and give it back",
    "example": "May I borrow your pencil?",
    "visual": "✏️",
    "source": "Practice example",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-8",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "suggest",
    "meaning": "to share an idea for someone to think about",
    "example": "I suggest we look near the tree.",
    "visual": "💡",
    "source": "Practice example",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-9",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "suggestion",
    "meaning": "an idea that someone shares for you to think about",
    "example": "Good suggestion!",
    "visual": "💡",
    "source": "From your reading notes",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-10",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "squirrelly",
    "meaning": "acting silly, nervous, or hard to predict",
    "example": "Weddings are so squirrelly!",
    "visual": "🐿️",
    "source": "From your reading notes",
    "note": "Wedings → Weddings. Context meaning; check the book.",
    "cardRounds": 2
  },
  {
    "id": "owl3-11",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "mad",
    "meaning": "angry; upset with someone or something",
    "example": "She got mad when no one wanted to play.",
    "visual": "😠",
    "source": "From your reading notes",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-12",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "disaster",
    "meaning": "something that goes very badly and causes trouble",
    "example": "Disaster! She looks really sad.",
    "visual": "😱",
    "source": "From your reading notes",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-13",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "clue",
    "meaning": "something that helps you find an answer or solve a mystery",
    "example": "We searched for clues.",
    "visual": "🔎",
    "source": "From your reading notes",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-14",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "for ages",
    "meaning": "for a very long time",
    "example": "We searched the forest for ages.",
    "visual": "⏳",
    "source": "From your reading notes",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-15",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "awful",
    "meaning": "very bad, or feeling very sorry or unhappy",
    "example": "I felt awful.",
    "visual": "😞",
    "source": "From your reading notes",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-16",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "garlands",
    "meaning": "long decorations made of flowers, leaves, or paper joined together",
    "example": "We make garlands.",
    "visual": "garlands",
    "source": "From your reading notes",
    "note": "Singular: garland.",
    "cardRounds": 2,
    "image": "assets/garlands.svg",
    "imageAlt": "A long green garland made of leaves and flowers",
    "pictureQuiz": true
  },
  {
    "id": "owl3-17",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "hoot",
    "meaning": "1. The “hoo-hoo” sound an owl makes. 2. A very fun time: “have a hoot” means have lots of fun.",
    "example": "The owl gave a hoot. We had a hoot at the party!",
    "visual": "🦉",
    "source": "Practice example",
    "note": "Both the owl sound and the fun-time expression are included.",
    "cardRounds": 2
  },
  {
    "id": "owl3-18",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "-et",
    "meaning": "a word ending that can mean small or young; owl + -et = owlet, a young owl",
    "example": "An owlet is a young owl.",
    "visual": "🦉",
    "source": "Practice example",
    "note": "Owlet is owl + -et, not owl + -let.",
    "cardRounds": 2
  },
  {
    "id": "owl3-19",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "universe",
    "meaning": "all of space and everything in it, including stars and planets",
    "example": "There are so many stars in the universe.",
    "visual": "🌌",
    "source": "Practice example",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-20",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "sequin",
    "meaning": "a tiny, shiny flat piece sewn onto clothes to make them sparkle",
    "example": "One shiny sequin sparkled on her dress.",
    "visual": "sequin",
    "source": "Practice example",
    "note": "",
    "cardRounds": 2,
    "image": "assets/sequin.jpg",
    "imageAlt": "Close-up photograph of shiny round sequins sewn onto fabric",
    "pictureQuiz": true
  },
  {
    "id": "owl3-21",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "incredible",
    "meaning": "so amazing that it is hard to believe",
    "example": "What an incredible view!",
    "visual": "🤩",
    "source": "Practice example",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-22",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "terrific",
    "meaning": "wonderful; really great",
    "example": "This is a terrific surprise!",
    "visual": "🎉",
    "source": "From your reading notes",
    "note": "",
    "cardRounds": 2
  },
  {
    "id": "owl3-23",
    "collection": "owl3",
    "book": "Owl Diaries #3 · A Woodland Wedding",
    "word": "banner",
    "meaning": "a long piece of cloth or paper with a message or design on it",
    "example": "We hung a banner for the wedding.",
    "visual": "banner",
    "source": "Practice example",
    "note": "",
    "cardRounds": 2,
    "image": "assets/banner.svg",
    "imageAlt": "A single wide pink banner with a wedding message",
    "pictureQuiz": true
  }
];
const OWL_WORDPLAY = [
  {
    "word": "owlifornia",
    "parts": "owl + California",
    "meaning": "A playful owl name for California, a place in the USA."
  },
  {
    "word": "pinephone",
    "parts": "pine + phone",
    "meaning": "A phone with a pine-tree twist!"
  },
  {
    "word": "flaperrific",
    "parts": "flap + terrific",
    "meaning": "Terrific becomes an exciting owl word. Flap means to move wings up and down."
  },
  {
    "word": "hootingly",
    "parts": "hoot + -ing + -ly",
    "meaning": "An owl-style playful ending! Hoot is an owl’s sound. The exact meaning depends on the sentence; it can add a fun owl feeling."
  },
  {
    "word": "owlet",
    "parts": "owl + -et",
    "meaning": "A young owl. This is a real English word! The ending -et means small or young, not -let."
  },
  {
    "word": "flappy-fabulous",
    "parts": "flappy + fabulous",
    "meaning": "An owl-style way to say fabulous! Flappy comes from flap, moving wings up and down."
  },
  {
    "word": "owlsome",
    "parts": "owl + awesome",
    "meaning": "Awesome with an owl twist: really great!"
  },
  {
    "word": "owliverse",
    "parts": "owl + universe",
    "meaning": "The universe imagined as an owl world."
  },
  {
    "word": "wing-credible",
    "parts": "wing + incredible",
    "meaning": "Incredible with a wing twist: amazing!"
  },
  {
    "word": "flap-tastic",
    "parts": "flap + fantastic",
    "meaning": "Fantastic with flapping wings: wonderful!"
  }
];
