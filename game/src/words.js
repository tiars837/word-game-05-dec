// Vowel Vault — the word list. Every word is 5-9 letters, holds at least
// two vowels, and comes with a one-line hint so the player can hear the
// word in their head before its vowels give themselves away.
'use strict';

const VOWELS = ['A', 'E', 'I', 'O', 'U'];

const WORDS = [
  { word: 'COMPUTER', hint: 'A machine that thinks in ones and zeroes.' },
  { word: 'ELEPHANT', hint: 'The largest land animal, with a trunk.' },
  { word: 'GUITAR', hint: 'Six strings and a hole in the middle.' },
  { word: 'MOUNTAIN', hint: 'You climb it, and the air gets thin.' },
  { word: 'RAINBOW', hint: 'Colour arched across the sky after rain.' },
  { word: 'BUTTERFLY', hint: 'A caterpillar, after a very good makeover.' },
  { word: 'CHOCOLATE', hint: 'Sweet, brown, and hard to stop eating.' },
  { word: 'ADVENTURE', hint: 'A journey with danger and excitement in it.' },
  { word: 'MELODY', hint: 'A tune you can hum.' },
  { word: 'HARMONY', hint: 'Notes that agree with each other.' },
  { word: 'JOURNEY', hint: 'A long trip from one place to another.' },
  { word: 'LANTERN', hint: 'A portable light with a handle.' },
  { word: 'OCTOPUS', hint: 'Eight arms and three hearts.' },
  { word: 'PENGUIN', hint: 'A bird that swims and never flies.' },
  { word: 'POPCORN', hint: 'It explodes in the pan at the movies.' },
  { word: 'SANDWICH', hint: 'Lunch hiding between two slices of bread.' },
  { word: 'TORNADO', hint: 'A spinning funnel that picks up houses.' },
  { word: 'UMBRELLA', hint: 'You open it when the sky falls down.' },
  { word: 'VOLCANO', hint: 'A mountain that sometimes erupts.' },
  { word: 'WATERFALL', hint: 'A river that falls off a cliff.' },
  { word: 'BANANA', hint: 'Yellow, curved, and monkeys love it.' },
  { word: 'CAMERA', hint: 'It keeps a moment forever.' },
  { word: 'DIAMOND', hint: 'The hardest stone, and a best friend.' },
  { word: 'FALCON', hint: 'The fastest bird in a dive.' },
  { word: 'GARDEN', hint: 'Where flowers and vegetables grow.' },
  { word: 'HAMMER', hint: 'You swing it to drive a nail.' },
  { word: 'ISLAND', hint: 'Land with water on every side.' },
  { word: 'JUNGLE', hint: 'A dense, wild forest full of noise.' },
  { word: 'KITTEN', hint: 'A baby cat, small and curious.' },
  { word: 'LEMON', hint: 'A sour yellow fruit for tea.' },
  { word: 'MAGNET', hint: 'It pulls iron towards itself.' },
  { word: 'OCTOBER', hint: 'The tenth month, full of falling leaves.' },
  { word: 'PIANO', hint: 'Eighty-eight keys, black and white.' },
  { word: 'QUEEN', hint: 'She wears the crown.' },
  { word: 'ROCKET', hint: 'It blasts off towards the stars.' },
  { word: 'SUNSET', hint: 'The sky turns gold at the end of the day.' },
  { word: 'TIGER', hint: 'Orange stripes and a very loud roar.' },
  { word: 'UNICORN', hint: 'A horse with a single magic horn.' },
  { word: 'VALLEY', hint: 'Low land between two hills.' },
  { word: 'WINDOW', hint: 'Glass you look through, not through it.' },
  { word: 'CASTLE', hint: 'A king lives behind these stone walls.' },
  { word: 'DRAGON', hint: 'It breathes fire and guards treasure.' },
  { word: 'FOREST', hint: 'Thousands of trees standing together.' },
  { word: 'GOBLIN', hint: 'A small mischievous creature of fairy tales.' },
  { word: 'IGLOO', hint: 'A house built from blocks of ice.' },
  { word: 'JAGUAR', hint: 'A spotted big cat of the Americas.' },
  { word: 'KOALA', hint: 'An Australian bear that hugs trees.' },
  { word: 'MAPLE', hint: 'Its leaf is on the Canadian flag.' },
  { word: 'RIVER', hint: 'Water that never stops running to the sea.' },
  { word: 'VIOLET', hint: 'A purple flower, and a purple colour.' },
  { word: 'WHALE', hint: 'The biggest animal that ever lived.' },
];

/** A shuffled copy of the word list (Fisher-Yates, Math.random). */
function shuffledWords() {
  const list = WORDS.slice();
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = list[i];
    list[i] = list[j];
    list[j] = tmp;
  }
  return list;
}
