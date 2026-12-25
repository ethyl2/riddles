// Add more riddles here.
// Every riddle needs a unique `id`. Give a new riddle the highest existing id + 1.
// Never change or reuse an id (even after deleting a riddle), because saved
// progress and links refer to riddles by id.
const riddles = [
    {
        id: 1,
        question: "What begins with T, ends with T, and has T in it?",
        answer: ["teapot"],
        clueImage: 'images/clue-images/teapot.png'
    },
  {
      id: 2,
      question: "What number other than 2 equals 4 when squared?",
      answer: ["-2", "negative two"]
  },
  {
      id: 3,
      question: "What number other than 3 equals 9 when squared?",
      answer: ["-3", "negative three"]
  },
  {
      id: 4,
      question: "What word starts with 'e' and ends with 'e', but usually has only one letter in it?",
      answer: ['envelope'],
      clueImage: 'images/clue-images/envelope.png'
  },
  {
      id: 5,
      question: "What 5-letter word is pronounced like only one letter?",
      answer: ['queue']
  },
  {
      id: 6,
      question: "What gets wet when drying?",
      answer: ['towel'],
      clueImage: 'images/clue-images/towel.png'
  },
  {
      id: 7,
      question: "What's black when it's clean but white when it's dirty?",
      answer: ['chalkboard', 'blackboard'],
      clueImage: 'images/clue-images/chalkboard.png'
  },
  {
      id: 8,
      question: "Where does today come before yesterday?",
      answer: ['dictionary'],
      clueImage: 'images/clue-images/dictionary.png'
  },
  {
      id: 9,
      question: "What lets you look right through a wall?",
      answer: ['window']
  },
  {
      id: 10,
      question: "What is neither inside or outside a house, but you probably wouldn't see a house without these?",
      answer: ['window', 'windows']
  },
  {
      id: 11,
      question: "What has pains but doesn't ache?",
      answer: ['window', 'windows']
  },
  {
      id: 12,
      question: "What goes up and down but doesn't move?",
      answer: ['staircase', 'stair', 'stairs']
  },
  {
      id: 13,
      question: "What has one eye but can't see?",
      answer: ['needle', 'storm'],
      clueImage: 'images/clue-images/needle.png'
  },
  {
      id: 14,
      question: "What two things are moving left to right, right now?",
      answer: ['eyes', 'my eyes'],
      clueImage: 'images/clue-images/eyes.png'
  },
  {
      id: 15,
      question: "What has many teeth but can't bite?",
      answer: ['comb'],
      clueImage: 'images/clue-images/comb.png'
  },
  {
      id: 16,
      question: "What has many teeth but no mouth?",
      answer: ['comb', 'saw'],
      clueImage: 'images/clue-images/comb.png'
  },
  {
      id: 17,
      question: "What doesn't get very sticky even though it's always used with paste?",
      answer: ['toothbrush'],
      clueImage: 'images/clue-images/toothbrush.png'
  },
    {
        id: 18,
        question: "What has words but never speaks?",
        answer: ['book'],
        clueImage: 'images/clue-images/book.png'
    },
    {
      id: 19,
      question: "What has a spine but not a face?",
      answer: ['book'],
      clueImage: 'images/clue-images/book.png'
    },
    {
        id: 20,
        question: "What hurts without moving, poisons without touching, bears the truth and sometimes lies?",
        answer: ['words']
    },
  {
      id: 21,
      question: "What has a head and a tail but no body?",
      answer: ['coin', 'nickel', 'dime', 'quarter', 'penny'],
      clueImage: 'images/clue-images/money-jar.png'
  },
  {
      id: 22,
      question: "What is the end of everything?",
      answer: ['g']
  },
  {
    id: 23,
    question: "What word in the dictionary is spelled wrong?",
    answer: ['wrong']
  },
  {
    id: 24,
    question: "What word in the dictionary is always pronounced wrong?",
    answer: ['wrong']
  },
  {
    id: 25,
    question: "What travels from person to person but usuallygets bigger instead of smaller?",
    answer: ['rumor', 'gossip']
  },
  {
      id: 26,
      question: "What can go up a chimney down, but can't go down a chimney up?",
      answer: ['umbrella'],
      clueImage: 'images/clue-images/umbrella.png'
  },
  {
      id: 27,
      question: "What is seen in the middle of March and April that can't be seen at the beginning or end of either month?",
      answer: ['r']
  },
  {
      id: 28,
      question: "What would you be sure to find in the middle of Toronto?",
      answer: ['o']
  },
  {
      id: 29,
      question: "What English word has three consecutive double letters?",
      answer: ['bookkeeper']
  },
  {
      id: 30,
      question: "What disappears as soon as you say its name?",
      answer: ['silence']
  },
  {
      id: 31,
      question: "What has a neck but no head?",
      answer: ['bottle'],
      clueImage: 'images/clue-images/bottle.png'
  },
  {
      id: 32,
      question: "What has to be broken before you can use it?",
      answer: ['egg'],
      clueImage: 'images/clue-images/eggs.png'
  },
  {
      id: 33,
      question: "What kind of room has no windows or doors?",
      answer: ['mushroom'],
      clueImage: 'images/clue-images/mushrooms.png'
  },
  {
      id: 34,
      question: "What is the richest nut?",
      answer: ['cashew'],
      clueImage: 'images/clue-images/cashew.png'
  },
  {
      id: 35,
      question: "What is something that the more you take, the more you leave behind?",
      answer: ['footstep' , 'footsteps']
  },
  {
      id: 36,
      question: "What word becomes shorter if you add 2 letters to it?",
      answer: ['short']
  },
  {
    id: 37,
    question: "What would a janitor say if he jumped out of a closet?",
    answer: ['supplies', 'supplies!']
  },
  {
    id: 38,
    question: "What kind of sweets do geologists like best?",
    answer: ['rock candy']
  },
  {
      id: 39,
      question: "Where can you find cities, streets, parks and shops but no people?",
      answer: ['map']
  },
  {
      id: 40,
      question: "What can go through towns and over mountains, but never moves?",
      answer: ['road', 'street']
  },
    {
        id: 41,
        question: "What rock group has four men who don't sing?",
        answer: ['mount rushmore', 'mt rushmore']
    },

  {
    id: 42,
    question: "What can go through a mountain, but never moves?",
    answer: ['tunnel']
  },
  {
      id: 43,
      question: "What has lots of holes but still can hold water?",
      answer: ['sponge'],
      clueImage: 'images/clue-images/sponge.png'
  },
  {
      id: 44,
      question: "What can you put in a wooden barrel to make it lighter?",
      answer: ['holes', 'hole']
  },
  {
      id: 45,
      question: "What gets filled with water but is not a bathtub or a shower?",
      answer: ['vase', 'bucket'],
      clueImage: 'images/clue-images/vase.png'
  },
  {
      id: 46,
      question: "What is something with a plug that doesn't use electricity?",
      answer: ['sink'],
      clueImage: 'images/clue-images/sink.png'
  },
  {
      id: 47,
      question: "What's filled with keys but can't open a lock?",
      answer: ['piano', 'keyboard'],
      clueImage: 'images/clue-images/piano.png'
  },
  {
      id: 48,
      question: "What has an end but no beginning, a home but no family, and a space without a room?",
      answer: ['keyboard'],
      clueImage: 'images/clue-images/keyboard.png'
  },
  {
      id: 49,
      question: "What doesn't bark or bite but still won't let you in a house?",
      answer: ['lock'],
      clueImage: 'images/clue-images/lock.png'
  },
  {
      id: 50,
      question: "There are several different kinds, but the one you pick doesn't do its job. What is it?",
      answer: ['lock'],
      clueImage: 'images/clue-images/lock.png'
  },
  {
      id: 51,
      question: "What contains 26 letters but only has 3 syllables?",
      answer: ['alphabet']
  },
  {
      id: 52,
      question: "What can have lots of eyes but can't see?",
      answer: ['potato']
  },
  {
      id: 53,
      question: "What has branches, but no fruit, trunk or leaves?",
      answer: ['bank', 'git']
  },
  {
      id: 54,
      question: "What has a body with many heads, tails that don't wag, and can be saved for a special occasion?",
      answer: ['piggy bank', 'piggybank', 'piggy banks', 'piggybanks'],
      clueImage: 'images/clue-images/piggy-bank.png'
  },
  {
      id: 55,
      question: "What has hands but can't clap?",
      answer: ['clock'],
      clueImage: 'images/clue-images/clock.png'
  },
    {
      id: 56,
      question: "If you take away one hand, some will remain. What am I?",
      answer: ['handsome']
    },
  {
      id: 57,
      question: "What shows up once in June, twice in November, but never in May?",
      answer: ['e']
  },
  {
      id: 58,
      question: "What can be broken, even if it is never picked up or touched?",
      answer: ['promise']
  },
  {
      id: 59,
      question: "What do you keep after giving it to someone?",
      answer: ['your word', 'word', 'promise', 'love']
  },
  {
      id: 60,
      question: "What can run all around a backyard yet never moves?",
      answer: ['fence']
  },
    {
      id: 61,
      question: "What is always running yet never gets tired or hot?",
      answer: ['fridge, refrigerator']
    },
  {
      id: 62,
      question: "What kind of cup can't hold water?",
      answer: ['hiccup', 'jock strap', 'cupcake'],
      clueImage: 'images/clue-images/cupcake.png'
  },
  {
      id: 63,
      question: "What kind of band doesn't play music?",
      answer: ['headband', 'rubber band', 'hair band']
  },
  {
      id: 64,
      question: "What can be cut and usually grows back, but may disappear forever when you least expect it?",
      answer: ['hair'],
      clueImage: 'images/clue-images/wig.png'
  },
  {
      id: 65,
      question: "What can fill up a room but takes up no space?",
      answer: ['light', 'sound', 'noise', 'air', 'smoke', 'dust', 'fog', 'steam'],
      clueImage: 'images/clue-images/smoke.png'
  },
  {
      id: 66,
      question: "What can you hear but not see or touch?",
      answer: ['sound', 'music', 'voice', 'noise']
  },
  {
      id: 67,
      question: "What runs but doesn't walk, has a mouth but doesn't talk, has a head but never weeps, and has a bed but never sleeps?",
      answer: ['river']
  },
  {
      id: 68,
      question: "What five-letter word has one left when two are removed?",
      answer: ['stone', 'toner', 'loner', 'alone']
  },
  {
      id: 69,
      question: "I am a solitary word, 5 letters long. Behead me once, I am the same. Behead me again, I am still the same. What am I?",
      answer: ['alone']
  },
  {
      id: 70,
      question: "What thing ceases to exist when you share it?",
      answer: ['secret']
  },
  {
      id: 71,
      question: "What can fill a room or just one heart, but can't be shared?",
      answer: ['loneliness']
  },
  {
      id: 72,
      question: "What kind of coat is always wet when you put it on?",
      answer: ['paint']
  },
  {
      id: 73,
      question: "What makes you young?",
      answer: ['ng']
  },
  {
      id: 74,
      question: "What looks the same upside-down?",
      answer: ['swims']
  },
  {
      id: 75,
      question: "What kind of dress can't be worn?",
      answer: ['address']
  },
  {
      id: 76,
      question: "I live in your head, travel through your heart, and might come true if you chase me. What am I?",
      answer: ['dream']
  },
  {
      id: 77,
      question: 'What gets more rings as it gets older?',
      answer: ['tree', 'tree trunk'],
      clueImage: 'images/clue-images/tree.png'
  },
  {
      id: 78,
      question: 'What has a bark but no bite, and is rarely still but never wanders?',
      answer: ['tree'],
      clueImage: 'images/clue-images/tree.png'
  },
  {
    id: 79,
    question: "What has rings made o rock and ice that can't be worn?",
    answer: [ 'saturn'],
    clueImage: 'images/clue-images/saturn.png'
  },
  {
    id: 80,
    question: "What lives in winter, dies in summer, and grows with its roots upward?",
    answer: [ 'icicle']
  },
  {
      id: 81,
      question: 'What is at the end of a rainbow?',
      answer: ['w']
  },
  {
      id: 82,
      question: 'What has 3 letters and starts with gas?',
      answer: ['car']
  },
  {
      id: 83,
      question: "What can travel around the world while staying in a corner?",
      answer: ["stamp"]
 },
  {
      id: 84,
      question: `What has a heart that doesn't beat?`,
      answer: ['artichoke']
  },
  {
      id: 85,
      question: "What is something we do everyday, but backwards is something most people hate?",
      answer: ['live']
  },
  {
      id: 86,
      question: "What only lies down once -- when it dies?",
      answer: ['tree'],
      clueImage: 'images/clue-images/tree.png'
  },
  {
      id: 87,
      question: "What musical instrument doesn't tell the truth?",
      answer: ['lyre']
  },
  {
      id: 88,
      question: "What has some remain, when you take away the whole?",
      answer: ['wholesome']
  },
  {
      id: 89,
      question: "What five-letter word stays the same if you take away the first, third, and last letter?",
      answer: ['empty']
  },
  {
      id: 90,
      question: "What is the word that even in plain sight remains hidden?",
      answer: ['hidden']
  },
  {
      id: 91,
      question: "What starts off dry and light but comes out wet and heavy?",
      answer: ['teabag']
  },
  {
      id: 92,
      question: "What has blades but isn't used for cutting?",
      answer: ['fan']
  },
  {
      id: 93,
      question: "What is found in Saturn, Venus, Uranus, and Mars, but not Earth?",
      answer: ['s']
  },
  {
      id: 94,
      question: "What is bought for eating but never eaten?",
      answer: ['plate', 'silverware', 'cutlery', 'utensils', 'spoon', 'fork', 'knife', 'bowl']
  },
  {
      id: 95,
      question: "What has a tail but no wings and can fly?",
      answer: ['kite']
  },
  {
      id: 96,
      question: "What has many needles but can't stitch?",
      answer: ['pine', 'conifer', 'pine tree', 'porcupine'],
      clueImage: 'images/clue-images/pine.png'
  },
  {
      id: 97,
      question: "What has four wheels and flies?",
      answer: ["garbage truck", "trash truck"]
  },
  {
      id: 98,
      question: "What cut in half is nothing, but turned on its side is everything?",
      answer: ['eight', '8']
  },
  {
      id: 99,
      question: "What animal is named after the animal it eats?",
      answer: ['anteater']
  },
  {
      id: 100,
      question: "What flies when it's born, lies when it's alive, and runs when it's dead?",
      answer: ['snowflake', 'snow'],
      clueImage: 'images/clue-images/snowflake.png'
  },
  {
      id: 101,
      question: "What is heavy forwards but not backwards?",
      answer: ['ton']
  },
  {
      id: 102,
      question: "What tastes better than it smells?",
      answer: ['tongue']
  },
  {
      id: 103,
      question: "What grows when it eats but dies when it drinks?",
      answer: ['fire'],
      clueImage: 'images/clue-images/fire.png'
  },
  {
    id: 104,
    question: "I am always hungry; I must always be fed. The finger I touch, will soon turn red. What am I?",
    answer: ['fire'],
    clueImage: 'images/clue-images/fire.png'
  },
  {
    id: 105,
    question: "What has a stem but not a flower, and has a foot but cannot hop?",
    answer: ['wine glass', 'goblet', 'flute']
  },
  {
      id: 106,
      question: "What spends a lot of time on the ground but never gets dirty?",
      answer: ['shadow']
  },
  {
    id: 107,
    question: "What has no content, yet you can see it?",
    answer: ['shadow', 'hole']
  },
  {
    id: 108,
    question: "What has is bigger when new and grows smaller with use?",
    answer: ['pencil', 'eraser', 'sucker', 'lollipop', 'soap', 'popsicle', 'ice cube'],
    clueImage: 'images/clue-images/ice.png'
  },
  {
      id: 109,
      question: "How many months in a year have twenty-eight days?",
      answer: ['twelve', '12', 'all', 'all of them']
  },
  {
      id: 110,
      question: "What part of a chicken has the most feathers?",
      answer: ['outside']
  },
  {
      id: 111,
      question: "What part of a cat has the most fur?",
      answer: ['outside']
  },
  {
      id: 112,
      question: "If two is company and three a crowd, what is four and five?",
      answer: ['nine', '9']
  },
  {
      id: 113,
      question: "What can you give a bald man that he will never part with?",
      answer: ['comb'],
      clueImage: 'images/clue-images/comb.png'
  },
  {
      id: 114,
      question: "What kind of vegetable needs a plumber?",
      answer: ['leek']
  },
  {
    id: 115,
    question: "What's the worst vegetable to have on a ship?",
    answer: ['leek'],
    clueImage: 'images/clue-images/leeks.png'
  },
  {
      id: 116,
      question: "What weightless thing makes a bucket lighter?",
      answer: ['hole']
  },
  {
      id: 117,
      question: "What has only 2 words but many, many letters?",
      answer: ['post office']
  },
  {
      id: 118,
      question: "What has only 1 word but can have many, many letters?",
      answer: ['mailbox']
  },
  {
      id: 119,
      question: "What can you see in water that never gets wet?",
      answer: ['reflection']
  },
  {
    id: 120,
    question: "What is a lifeguard's favorite game?",
    answer: ['pool']
  },
  {
      id: 121,
      question: "Where can you finish a book without finishing a sentence?",
      answer: ['prison', 'jail']
  },
  {
      id: 122,
      question: "If Apple made a house, what would be missing?",
      answer: ['windows']
  },
  {
      id: 123,
      question: "What can't be burned in a fire or drowned in water?",
      answer: ['ice'],
      clueImage: 'images/clue-images/ice.png'
  },
  {
      id: 124,
      question: "What part of a boat does a shopaholic like the most?",
      answer: ['sail', 'sale']
  },
  {
      id: 125,
      question: "What can fly but has no wings and can cry but has no eyes?",
      answer: ['cloud']
  },
  {
      id: 126,
      question: "What kind of flowers can be found between the nose and chin?",
      answer: ['tulips', 'two lips', '2 lips']
  },
  {
      id: 127,
      question: "What item is considered by many to be dirty, yet few people want to live without it?",
      answer: ['toilet', 'potty']
  },
  {
    id: 128,
    question: "I am a word of letters three, add two and fewer there will be. What am I?",
    answer: ['few']
  },
  {
    id: 129,
    question: "What seven letter word becomes longer when the third letter is removed?",
    answer: ['lounger']
  },
  {
      id: 130,
      question: "What can you hold in your left hand but not your right?",
      answer: ['right elbow']
  },
  {
      id: 131,
      question: "What can a child make that no one can see?",
      answer: ['noise', 'sound']
  },
  {
      id: 132,
      question: "What is an insect's favorite sport?",
      answer: ['cricket']
  },
  {
      id: 133,
      question: "What has no life, yet can die?",
      answer: ['battery', 'fire']
  },
  {
      id: 134,
      question: 'What comes once in a minute, twice in a moment, but never in a thousand years?',
      answer: ['m']
  },
  {
      id: 135,
      question: "What's starts out black, turns red when used, and white when you're all through with it?",
      answer: ['charcoal', 'coal']
  },
  {
      id: 136,
      question: "What's the most curious letter?",
      answer: ['y']
  },
  {
    id: 137,
    question: "What starts off temporary but ends permanent?",
    answer: ['t']
  },
  {
      id: 138,
      question: "What kind of cheese is made backwards?",
      answer: ['edam']
  },
  {
      id: 139,
      question: "What has a head but no body, leaves but no branches?",
      answer: ['lettuce', 'cabbage']
  },
  {
      id: 140,
      question: "What does December have that other months don't have?",
      answer: ['d']
  },
  {
      id: 141,
      question: "What do you add to make one disappear?",
      answer: ['g', 'n']
  },
  {
      id: 142,
      question: "How many cats can you put in an empty box?",
      answer: ['one', 'zero', '1', '0']
  },
  {
      id: 143,
      question: "What can have one head, one foot, and four legs?",
      answer: ['bed']
  },
  {
      id: 144,
      question: "What has a bottom at the top?",
      answer: ['legs', 'pants', 'trousers', 'tights']
  },
    {
      id: 145,
      question: "What do you call a bear without an ear?",
      answer: ['b', 'bee']
    },
    {
      id: 146,
      question: "What has hundreds of ears but can't hear a thing?",
      answer: ['cornfield'],
      clueImage: 'images/clue-images/corn.png'
    },
    {
      id: 147,
      question: "What has ears but cannot hear?",
      answer: ["corn"],
      clueImage: 'images/clue-images/corn.png'
    },
    {
        id: 148,
        question: "What do you call a bear without teeth?",
        answer: ['gummy bear', 'gummybear', 'gummi bear', 'gummibear']
    },
    {
        id: 149,
        question: "What do you throw out to use it, but take in when you don't want to use it?",
        answer: ['anchor']
    },
    {
        id: 150,
        question: "Who shaves several times a day but still has a beard?",
        answer: ['barber']
    },
    {
      id: 151,
      question: "What's the first thing a gardener puts in their garden at the beginning of the year?",
      answer: ['foot']
    },
    {
        id: 152,
        question: "What can you hold without ever touching it?",
        answer: ['conversation']
    },
    {
        id: 153,
        question: "What can answer in any language?",
        answer: ['echo']
    },
    {
        id: 154,
        question: "What speaks without a mouth?",
        answer: ['echo']
    },
    {
      id: 155,
      question: "What hears without ears?",
      answer: ['echo']
  },
    {
        id: 156,
        question: "Many have heard me; no one has seen me. I won't speak back until spoken to. What am I?",
        answer: ['echo']
    },
    {
      id: 157,
      question: "What falls down from great heights but is never hurt?",
      answer: ['rain']
    },
     {
      id: 158,
      question: "What falls but doesn't come up?",
      answer: ['rain']
    },
  {
      id: 159,
      question: "What can you see twice in a week or once in a year – but not once in a million months?",
      answer: ['e']
  },
  {
      id: 160,
      question: "Where does Friday come before Thursday?",
      answer: ['dictionary'],
      clueImage: 'images/clue-images/dictionary.png'
  },
  {
      id: 161,
      question: "What goes up when water comes down?",
      answer: ['umbrella'],
      clueImage: 'images/clue-images/umbrella.png'
  },
  {
      id: 162,
      question: "What kind of table can you eat?",
      answer: ['vegetable']
  },
  {
      id: 163,
      question: "What is put on a table, cut, but never eaten?",
      answer: ['deck of cards', 'deck', 'pack of cards', 'cards']
  },
  {
      id: 164,
      question: "What has 13 hearts but no other organs?",
      answer: ['deck of cards', 'deck', 'pack of cards', 'cards'],
      clueImage: 'images/clue-images/deck-of-cards.png'
  },
  {
      id: 165,
      question: "What might have feathers but never any wings?",
      answer: ['pillow', 'quill', 'quill pen'],
      clueImage: 'images/clue-images/pillow.png'
  },
  {
    id: 166,
    question: "What has toes but no feet or legs?",
    answer: ['tomatoes', 'potatoes']
  },
  {
      id: 167,
      question: "What kind of nail is a pain to hammer into wood?",
      answer: ['fingernail', 'toenail']
  },
  {
      id: 168,
      question: "What piece of wood is like a king?",
      answer: ['ruler']
  },
  {
      id: 169,
      question: "What is higher than a king?",
      answer: ['crown']
  },
  {
      id: 170,
      question: "What has a foot on each side and one in the middle?",
      answer: ['yardstick'],
      clueImage: 'images/clue-images/yardstick.png'
  },
  {
    id: 171,
    question: "What can point in every direction but can't reach a destination by itself?",
    answer: ['finger', 'compass']
  },
  {
    id: 172,
    question: "What doesn't have flesh, feathers, scales, or bone, but have fingers & thumbs of their own?",
    answer: ['glove', 'gloves'],
    clueImage: 'images/clue-images/gloves.png'
  },
  {
    id: 173,
    question: "What do you fill with empty hands?",
    answer: ['glove', 'gloves'],
    clueImage: 'images/clue-images/gloves.png'
  },
  {
      id: 174,
      question: "What is at the center of Earth?",
      answer: ['r']
  },
  {
      id: 175,
      question: "What type of building has the most stories?",
      answer: ['library']
  },
  {
      id: 176,
      question: "What word has kst in the middle, in the beginning, and at the end?",
      answer: ['inkstand']
  },
  {
      id: 177,
      question: "What is always in front of you but cannot be seen?",
      answer: ['future']
  },
  {
      id: 178,
      question: "What is as light as a feather but the strongest man cannot hold for long?",
      answer: ['breath']
  },
  {
    id: 179,
    question: "What is harder to catch the faster you run?",
    answer: ['breath', 'your breath']
  },
  {
      id: 180,
      question: "Take one out and scratch my head I am now black but once was red. What am I?",
      answer: ['match'],
      clueImage: 'images/clue-images/matches.png'
  },
    {
      id: 181,
      question: "What is shorter than the rest, but when you're happy, you raise it like it's the best?",
      answer: ['thumb']
  },
  {
      id: 182,
      question: "The more there is, the less you see. What am I?",
      answer: ['darkness']
  },
  {
      id: 183,
      question: "A word I know, six letters it contains, removes one letter, and twelve remains. What am I?",
      answer: ['dozens']
  },
  {
      id: 184,
      question: "What is it that no one wants, but no one wants to lose?",
      answer: ['lawsuit']
  },
  {
      id: 185,
      question: "I have many faces, expressions, and emotions, and I am usually right at your fingertips. What am I?",
      answer: ['emojis', 'emoji'],
      clueImage: 'images/clue-images/emoji.png'
  },
  {
      id: 186,
      question: "What is full of holes but can be as strong as steel?",
      answer: ['chain'],
      clueImage: 'images/clue-images/chain.png'
  },
  {
      id: 187,
      question: "What will always come, but never arrives today?",
      answer: ['tomorrow']
  },
  {
      id: 188,
      question: "What breaks but never falls?",
      answer: ['day']
  },
  {
      id: 189,
      question: "What falls but never breaks?",
      answer: ['night', 'rain', 'snow'],
      clueImage: 'images/clue-images/snowflakes.png'
  },
  {
      id: 190,
      question: "What has 88 teeth but never brushes them?",
      answer: ['piano'],
      clueImage: 'images/clue-images/piano.png'
  },
    {
      id: 191,
      question: "What has lots of hammers but no nails?",
      answer: ['piano'],
      clueImage: 'images/clue-images/piano.png'
    },
    {
      id: 192,
      question: "What gets picked at, has a small head and a long neck?",
      answer: ['guitar', 'banjo'],
      clueImage: 'images/clue-images/guitar.png'
    },
  {
      id: 193,
      question: "What grows up at the same time it grows down?",
      answer: ['goose', 'gosling', 'duck', 'duckling', 'bird', 'dinosaur'],
      clueImage: 'images/clue-images/ducks.png'
  },
  {
      id: 194,
      question: "What has three feet but can't walk?",
      answer: ['yardstick'],
      clueImage: 'images/clue-images/yardstick.png'
  },
  {
      id: 195,
      question: "What has a ring but no finger?",
      answer: ['telephone', 'phone', 'doorbell', 'Saturn', 'bell', 'circus', 'key ring', 'ring tone', 'tree'],
      clueImage: 'images/clue-images/telephone.png'
  },
  {
      id: 196,
      question: "What is the center of gravity?",
      answer: ['v']
  },
  {
      id: 197,
      question: "What letter has the most water?",
      answer: ['c']
  },
  {
      id: 198,
      question: "What can you see even though it's usually clear?",
      answer: ['water']
  },
  {
      id: 199,
      question: "What loses its head in the morning but gets it back at night?",
      answer: ['pillow'],
      clueImage: 'images/clue-images/pillow.png'
  },
  {
      id: 200,
      question: "What gets bigger the more you take away?",
      answer: ['hole']
  },
  {
      id: 201,
      question: "What could a pants pocket have and still be empty?",
      answer: ['hole']
  },
  {
      id: 202,
      question: "What does a house wear?",
      answer: ['address']
  },
  {
      id: 203,
      question: "What can be cracked, made, told, and played?",
      answer: ['joke']
  },
  {
      id: 204,
      question: "What 3-letter seed sounds the same if you take away two letters?",
      answer: ['pea'],
      clueImage: 'images/clue-images/peas.png'
  },
  {
      id: 205,
      question: "What is lighter than air but can't be successfully lifted by a hundred people?",
      answer: ['bubble'],
      clueImage: 'images/clue-images/bubbles.png'
  },
  {
      id: 206,
      question: "What is always around you but often forgotten, pure and clean but sometimes rotten?",
      answer: ['air']
  },
  {
      id: 207,
      question: "What can run while standing still?",
      answer: ['hourglass', 'timer'],
      clueImage: 'images/clue-images/hourglass.png'
  },
  {
      id: 208,
      question: "What non-living thing has fangs and like to bite?",
      answer: ['stapler'],
      clueImage: 'images/clue-images/stapler.png'
  },
  {
      id: 209,
      question: "What reindeer might be seen on Feb 14?",
      answer: ['cupid']
  },
  {
      id: 210,
      question: "What kind of key doesn't open doors but might fill your stomach?",
      answer: ['turkey'],
      clueImage: 'images/clue-images/turkey.png'
  },
  {
      id: 211,
      question: "What's at the end of Christmas?",
      answer: ['s']
  },
  {
      id: 212,
      question: "What's at the head of an elephant and at the tail of a squirrel?",
      answer: ['el']
  },
  {
      id: 213,
      question: "What gets rid of its neighbor's mistakes?",
      answer: ['eraser', 'pencil eraser']
  },
  {
      id: 214,
      question: "What shrinks each time it takes a bath?",
      answer: ['soap', 'bar of soap'],
      clueImage: 'images/clue-images/soap.png'
  },
  {
    id: 215,
    question: "What can be given, or taken, but usually not moved?",
    answer: ['bath', 'shower', 'advice']
  },
  {
      id: 216,
      question: "What is round on both sides and high in the middle?",
      answer: ['ohio', 'onto', 'oleo', 'outgo', 'ovolo', 'ortho', 'outdo', 'outro', 'overdo', 'ossobuco', 'ocotillo', 'obbligato']
  },
  {
      id: 217,
      question: "What takes off its clothes when you put on your clothes?",
      answer: ['hanger'],
      clueImage: 'images/clue-images/hanger.png'
  },
  {
      id: 218,
      question: "What is born in the ocean but disappears when it falls back into water?",
      answer: ['salt'],
      clueImage: 'images/clue-images/salt.png'
  },
  {
      id: 219,
      question: "What is gentle enough to soothe skin, light enough to fly in the sky, yet strong enough to crack rocks?",
      answer: ['water']
  },
  {
    id: 220,
    question: "What washes up on tiny beaches?",
    answer: ['microwaves']
  },
  {
    id: 221,
    question: "What appliance sounds like a small hand movement?",
    answer: ['microwave']
  },
  {
      id: 222,
      question: "What can turn everything around but can't move?",
      answer: ['mirror'],
      clueImage: 'images/clue-images/mirror.png'
  },
  {
      id: 223,
      question: "What is used to see what's right there?",
      answer: ['mirror'],
      clueImage: 'images/clue-images/mirror.png'
  },
  {
    id: 224,
    question: "What makes two people out of one?",
    answer: ['mirror'],
    clueImage: 'images/clue-images/mirror.png'
  },
  {
    id: 225,
    question: "What is somebody if you look in its face, but is nobody if you look at its back?",
    answer: ['mirror'],
    clueImage: 'images/clue-images/mirror.png'
  },
  {
      id: 226,
      question: "What causes damage yet is used by small children?",
      answer: ['scissors'],
      clueImage: 'images/clue-images/scissors.png'
  },
  {
      id: 227,
      question: "What is easy to get into but hard to get out of?",
      answer: ['trouble', 'quicksand', 'trap']
  },
  {
      id: 228,
      question: "What item is called a pair when you only have one?",
      answer: ['scissors', 'pear', 'pants', 'trousers', 'tights'],
      clueImage: 'images/clue-images/scissors.png'
  },
    {
        id: 229,
        question: "Poke your fingers in my eyes and I will open wide my jaws. What am I?",
        answer: ['scissors'],
        clueImage: 'images/clue-images/scissors.png'
    },
  {
      id: 230,
      question: "If there are four apples and you take away three, how many do you have?",
      answer: ['three', '3']
  },
  {
      id: 231,
      question: "What should you do with a dead chemist?",
      answer: ['barium']
  },
  {
      id: 232,
      question: "What's the best name for a lawyer?",
      answer: ['sue']
  },
  {
      id: 233,
      question: "On what type of road does a ghost linger?",
      answer: ['dead end']
  },
  {
      id: 234,
      question: "Covered in stone and sometimes in sun, it's home to many but also to none. What is it?",
      answer: ['cemetery', 'graveyard']
  },
  {
      id: 235,
      question: "What is a body with a leg, an arm, and a head, but looks naked and bare?",
      answer: ['skeleton'],
      clueImage: 'images/clue-images/skeleton.png'
  },
    {
      id: 236,
      question: "What is a skeleton's favorite musical instrument?",
      answer: ['trombone'],
      clueImage: 'images/clue-images/trombone.png'
    },
    {
      id: 237,
      question: "What do skeletons buy at grocery stores?",
      answer: ['spare ribs']
    },
  {
    id: 238,
    question: "What kind of monster loves to disco?",
    answer: ['boogieman']
  },
  {
    id: 239,
    question: "What can you use to fix a jack-o-lantern?",
    answer: ['pumpkin patch']
  },
  {
      id: 240,
      question: "What is round and violent?",
      answer: ['vicious circle']
  },
  {
      id: 241,
      question: "What do you find in the middle of nowhere?",
      answer: ['h']
  },
  {
      id: 242,
      question: "How long is the answer to this question?",
      answer: ['how long']
  },
    {
        id: 243,
        question: "What do you call 2 witches who live together?",
        answer: ['broommates']
    },
    {
      id: 244,
      question: "What does a witch use to tell the time?",
      answer: ['witch watch', 'witchwatch']
    },
    {
      id: 245,
      question: "What do take away to make a witch itch?",
      answer: ['w']
    },
    {
      id: 246,
      question: "What do you call a nervous witch?",
      answer: ['twitch']
    },
    {
      id: 247,
      question: "What do witches call for in hotel rooms?",
      answer: ['broom service']
    },
    {
      id: 248,
      question: "What do birds give out on Halloween?",
      answer: ['tweets', 'tweet']
    },
  {
      id: 249,
      question: "What type of dance event do cows attend?",
      answer: ['meatball']
  },
  {
    id: 250,
    question: "How do you spell 'cow' with 13 letters?",
    answer: ['see o double you', 'seeodoubleyou']
  },
  {
      id: 251,
      question: "What do you serve but you can't eat?",
      answer: ['tennis ball', 'ball', 'volleyball', 'birdie', 'shuttlecock'],
      clueImage: 'images/clue-images/tennis-ball.png'
  },
  {
    id: 252,
    question: "What type of person scares Snap, Crackle, & Pop?",
    answer: ['cereal killer']
  },
  {
      id: 253,
      question: "With what does the sky pay its bills?",
      answer: ['raincheck']
  },
  {
      id: 254,
      question: "What is spelled incorrectly in every dictionary?",
      answer: ['incorrectly']
  },
  {
      id: 255,
      question: "What question can you never say yes to?",
      answer: ['are you asleep?', 'are you dead?', 'are you awake?']
  },
  {
    id: 256,
    question: "What has no feet, hands, or wings, yet climbs to the sky?",
    answer: ['smoke'],
    clueImage: 'images/clue-images/smoke.png'
  },
  {
      id: 257,
      question: "What do you call a broken can opener?",
      answer: ["can't opener", 'cannot opener']
  },
  {
      id: 258,
      question: "What do elves do after school?",
      answer: ['gnomework']
  },
  {
      id: 259,
      question: "What is cheese that doesn't belong to you?",
      answer: ['nacho cheese'],
      clueImage: 'images/clue-images/nachos.png'
  },
  {
      id: 260,
      question: "What is a cow that picks on other cows?",
      answer: ['bully']
  },
  {
      id: 261,
      question: "How do you put an astronaut baby to sleep?",
      answer: ['rocket'],
      clueImage: 'images/clue-images/rocket.png'
  },
  {
      id: 262,
      question: "What kind of tree fits in your hand?",
      answer: ['palm tree', 'palm'],
      clueImage: 'images/clue-images/palm-tree.png'
  },
  {
      id: 263,
      question: "Where do vans go when it gets hot?",
      answer: ['carpool']
  },
  {
      id: 264,
      question: "What do you use as bait to catch a school of fish?",
      answer: ['bookworm'],
      clueImage: 'images/clue-images/bookworm.png'
  },
  {
      id: 265,
      question: "What has a net but doesn't catch?",
      answer: ['basketball hoop']
  },
  {
      id: 266,
      question: "What do ghosts put on their bagels?",
      answer: ['scream cheese']
  },
    {
      id: 267,
      question: "Where do young ghosts go during the day?",
      answer: ['dayscare']
    },
  {
      id: 268,
      question: "What room do ghosts avoid?",
      answer: ['living room']
  },
  {
      id: 269,
      question: "In a house, where is the safest place to be to avoid zombies?",
      answer: ['living room']
  },
  {
      id: 270,
      question: "How many ants are needed to fill an apartment?",
      answer: ['tenants', 'ten ants']
  },
  {
      id: 271,
      question: "What type of key opens a banana?",
      answer: ['monkey'],
      clueImage: 'images/clue-images/monkey.png'
  },
  {
      id: 272,
      question: "What's the strongest creature in the sea?",
      answer: ['mussel']
  },
  {
      id: 273,
      question: "What do snowmen eat for breakfast?",
      answer: ['snowflakes', 'frosted flakes'],
      clueImage: 'images/clue-images/snowflakes.png'
  },
  {
    id: 274,
    question: "What do you call a snowman in the summer?",
    answer: ['puddle', 'water']
  },
  {
    id: 275,
    question: "What do you get when you cross a snowman & a vampire?",
    answer: ['frostbite']
  },
  {
    id: 276,
    question: "What is a vampire's favorite thing to draw in art class?",
    answer: ['blood'],
    clueImage: 'images/clue-images/blood.png'
  },
  {
    id: 277,
    question: "What does an artist draw before bed?",
    answer: ['curtains']
  },
  {
    id: 278,
    question: "What do you call a mom that can't draw?",
    answer: ['tracy']
  },
  {
    id: 279,
    question: "When a band plays in a thunderstorm, who's most likely to get hit by lightning?",
    answer: ['conductor']
  },
  {
    id: 280,
    question: "What is a mummy's favorite type of music?",
    answer: ['wrap', 'rap']
  },
  {
    id: 281,
    question: "What is a wrapped but is not a gift?",
    answer: ['mummy'],
    clueImage: 'images/clue-images/mummy.png'
  },
  {
    id: 282,
    question: "What do you call a piano-playing goat?",
    answer: ['billy joel']
  },
  {
    id: 283,
    question: "What's the most musical part of a fish'?",
    answer: ['scales', 'scale'],
    clueImage: 'images/clue-images/scale.png'
  },
  {
    id: 284,
    question: "What do you call a musical pickle?",
    answer: ['piccolo'],
    clueImage: 'images/clue-images/piccolo.png'
  },
  {
    id: 285,
    question: "What can you catch but not throw?",
    answer: ['cold', 'head cold', 'flu', 'sickness', 'a cold']
  },
  {
      id: 286,
      question: "Where do ghosts, mummies, & zombies like to swim?",
      answer: ['dead sea', 'the dead sea', 'erie', 'lake erie']
 },
  {
      id: 287,
      question: "Who works when they play, and play when they work?",
      answer: ['musician', 'musicians', 'athletes', 'athlete', 'baseball player', 'baseball players', 'soccer player', 'soccer players', 'player', 'players']
    },
  {
    id: 288,
    question: "What is a rabbit's favorite type of music?",
    answer: ['hip hop']
  },
  {
      id: 289,
      question: "What do nuts say when they sneeze?",
      answer: ['cashew'],
      clueImage: 'images/clue-images/cashew.png'
  },
  {
      id: 290,
      question: "What does a shark eat with peanut butter?",
      answer: ['jellyfish'],
      clueImage: 'images/clue-images/jellyfish.png'
  },
  {
      id: 291,
      question: "What do you call a fairy who needs a bath?",
      answer: ['stinkerbell']
  },
  {
    id: 292,
    question: "What kind of ship has 2 mates but no captain?",
    answer: ['relationship', 'friendship']
  },
  {
    id: 293,
    question: "What kind of river can you cross without a boat or bridge, & without getting wet?",
    answer: ['frozen', 'frozen river', 'river that is frozen', 'river that\'s frozen']
  },
  {
    id: 294,
    question: "You go at red and stop at green. What am I?",
    answer: ['watermelon'],
    clueImage: 'images/clue-images/watermelon.png'
  },
  {
    id: 295,
    question: "What is higher without a head?",
    answer: ['pillow'],
    clueImage: 'images/clue-images/pillow.png'
  },
  {
    id: 296,
    question: "What is easy to lift but hard to throw?",
    answer: ['feather', 'paper', 'leaf'],
    clueImage: 'images/clue-images/feathers.png'
  },
  {
    id: 297,
    question: "What doesn't get put on a bed even though it is a sheet?",
    answer: ['paper'],
    clueImage: 'images/clue-images/paper.png'
  },
  {
    id: 298,
    question: "What is a sheet but has no bed, and can cut you but not bite?",
    answer: ['paper'],
    clueImage: 'images/clue-images/paper.png'
  },
  {
    id: 299,
    question: "What is the one thing that everyone can agree is between heaven and earth?",
    answer: ['and']
  },
  {
      id: 300,
      question: "What never stays full for long, has a dark side, and is rarely visited?",
      answer: ['moon'],
      clueImage: 'images/clue-images/moon.png'
  },
  {
      id: 301,
      question: "What can be full without eating, have a quarter without money, and be new without being born?",
      answer: ['moon'],
      clueImage: 'images/clue-images/moon.png'
  },
  {
      id: 302,
      question: "I am born when light and shadow meet, and I can turn day into night. What am I?",
      answer: ['eclipse', 'solar eclipse', 'lunar eclipse']
  },
  {
    id: 303,
    question: "If you drop a yellow hat in the Red Sea, what does it become?",
    answer: ['wet']
  },
  {
    id: 304,
    question: "What color is the wind?",
    answer: ['blew', 'blue']
  },
  {
    id: 305,
    question: "What do you answer, though it doesn't ask you questions?",
    answer: ['telephone', 'phone'],
    clueImage: 'images/clue-images/telephone.png'
  },
  {
    id: 306,
    question: "If fish lived on land, in which country would they reside?",
    answer: ['finland']
  },
  {
    id: 307,
    question: "What is full during the day but empty at night?",
    answer: ['shoes', 'shoe'],
    clueImage: 'images/clue-images/shoes.png'
  },
  {
    id: 308,
    question: "What are stepped on all day but they don't complain?",
    answer: ['shoes', 'stairs', 'floor', 'carpet', 'mat'],
    clueImage: 'images/clue-images/shoes.png'
  },
  {
    id: 309,
    question: "What has a tongue, and though it cannot walk, it's known to get around?",
    answer: ['shoe'],
    clueImage: 'images/clue-images/shoes.png'
  },
  {
    id: 310,
    question: "What might Sir Lancelot wear to bed?",
    answer: ['knight gown', 'knightgown', 'nightgown', 'night gown']
  },
  {
    id: 311,
    question: "What is the oldest tree named?",
    answer: ['elder']
  },
  {
    id: 312,
    question: "What belongs to you but is used more by others?",
    answer: ['name'],
    clueImage: 'images/clue-images/name-tag.png'
  },
  {
    id: 313,
    question: "What does a stone become when you put it in water?",
    answer: ['whetstone', 'stone soup'],
    clueImage: 'images/clue-images/whetstone.png'
  },
  {
    id: 314,
    question: "What type of drum can't be played?",
    answer: ['eardrum', 'conundrum']
  },
  {
    id: 315,
    question: "What name has six letters, but if you take a letter away, it becomes seven?",
    answer: ['steven']
  },
  {
    id: 316,
    question: "What has 18 legs and catches flies?",
    answer: ['baseball team']
  },
  {
    id: 317,
    question: "What position would a feline play in baseball?",
    answer: ['catcher']
  },
  {
    id: 318,
    question: "What is a cat's favorite button on a DVD player?",
    answer: ['paws', 'pause']
  },
  {
    id: 319,
    question: "What is a tiger running a xerox machine called?",
    answer: ['copycat']
  },
  {
    id: 320,
    question: "What place do kittens go to on field trips?",
    answer: ['mewseum', 'museum']
  },
  {
    id: 321,
    question: "How do you spell cat backwards?",
    answer: ['cat backwards', 'catbackwards']
  },
  {
    id: 322,
    question: "What do kittens wear?",
    answer: ['diapurrs', 'diapers']
  },
  {
    id: 323,
    question: "What animal is bad to play games with?",
    answer: ['cheetah'],
    clueImage: 'images/clue-images/cheetah.png'
  },
  {
    id: 324,
    question: "What might you step in when it rains cats & dogs?",
    answer: ['poodle', 'puddle'],
    clueImage: 'images/clue-images/poodle.png'
  },
  {
    id: 325,
    question: "What is a cat's favorite color?",
    answer: ['purrple', 'purr-ple', 'purple'],
    clueImage: 'images/clue-images/purple-paint.png'
  },
  {
    id: 326,
    question: "What color can you eat?",
    answer: ['orange', 'plum', 'peach', 'apricot', 'almond', 'asparagus', 'pink sherbert', 'oatmeal', 'chestnut', 'cool mint', 'eggplant', 'lavender', 'cotton candy', 'macaroni and cheese', 'melon', 'salmon', 'maize', 'granny smith apple', 'mulberry', 'wild strawberry'],
    clueImage: 'images/clue-images/oranges.png'
  },
  {
    id: 327,
    question: "I touch the earth and I touch the sky, but if I touch you, you might die. What am I?",
    answer: ['lightning'],
    clueImage: 'images/clue-images/lightning.png'
  },
  {
    id: 328,
    question: "I can be given but never held, shared but never divided, and made without using your hands. What am I?",
        answer: ['wish'],
        article: 'a',
    categories: ['birthday']
  },
  {
    id: 329,
    question: "I have layers but I'm not clothing. I have frosting but I'm not cold. I may have candles but I'm not a lantern. What am I?",
    answer: ['birthday cake', 'cake'],
        article: 'a',
    categories: ['birthday'],
    clueImage: 'images/clue-images/cake.png'
  },
  {
    id: 330,
    question: "I get bigger every year, but I weigh nothing and take up no space. What am I?",
    answer: ['your age', 'age'],
    categories: ['birthday']
  },
  {
    id: 331,
    question: "I shower without rain, and make a mess without being dirty. What am I?",
    answer: ['confetti'],
    categories: ['birthday'],
    clueImage: 'images/clue-images/party-popper.png'
  },
  {
    id: 332,
    question: "What is a balloon's least favorite type of music?",
    answer: ['pop'],
    categories: ['birthday']
  },
  {
    id: 333,
    question: "You can count me, celebrate me, and sometimes hide me, but you can never get me back once I've passed. What am I?",
    answer: ['time', 'your time'],
    categories: ['birthday']
  },
  {
      id: 334,
      question: "What's tall when it's young and short when it's old?",
      answer: ['candle'],
      article: 'a',
      categories: ['birthday'],
      clueImage: 'images/clue-images/candles.png'
  },
  {
      id: 335,
      question: "What can you break at a party without touching it?",
      answer: ['the ice', 'ice'],
      categories: ['birthday'],
      clueImage: 'images/clue-images/ice.png'
  },
  {
      id: 336,
      question: "What has a bow but no arrow?",
      answer: ['present', 'gift'],
      article: 'a',
      categories: ['birthday'],
      clueImage: 'images/clue-images/presents.png'
  },
  {
      id: 337,
      question: "What goes up but never comes down?",
      answer: ['age', 'your age'],
      categories: ['birthday']
  },
  {
      id: 338,
      question: "What gets older but only celebrates the birthdays of others?",
      answer: ['calendar'],
      article: 'a',
      categories: ['birthday']
  },
  {
      id: 339,
      question: "You cut me at a party, but nobody calls the police. What am I?",
      answer: ['cake', 'birthday cake'],
      article: 'a',
      categories: ['birthday'],
      clueImage: 'images/clue-images/cake.png'
  },
  {
      id: 340,
      question: "I start as a batter, rise to the occasion, and end up in pieces. What am I?",
      answer: ['cake', 'birthday cake'],
      article: 'a',
      categories: ['birthday'],
      clueImage: 'images/clue-images/cake.png'
  },
  {
      id: 341,
      question: "What can you break and not get in trouble?",
      answer: ['piñata', 'pinata', 'the ice', 'ice'],
      article: 'a',
      categories: ['birthday'],
      clueImage: 'images/clue-images/pinata.png'
  },
  {
      id: 342,
      question: "I have a point but I'm not a pencil, I sit on your head but I'm not a crown, and at a party, I can make you look like a clown. What am I?",
      answer: ['party hat', 'hat'],
      article: 'a',
      categories: ['birthday'],
      clueImage: 'images/clue-images/party-hat.png'
  },
  {
      id: 343,
      question: "What has no legs yet leaves a trail, has no arms yet can squeeze?",
      answer: ['snake'],
      article: 'a',
      clueImage: 'images/clue-images/snake.png',
  },
  {
      id: 344,
      question: "I have a wrapper but no present inside. What am I?",
      answer: ['cupcake', 'candy', 'gum', 'chocolate'],
      clueImage: 'images/clue-images/cupcake.png',
      article: 'a',
  },
  {
      id: 345,
      question: "I stand outside all winter but never come inside. What am I?",
      answer: ['snowman'],
      clueImage: 'images/clue-images/snowman.png',
      article: 'a',
  },
  {
      id: 346,
      question: "I'm born from a roll and die in a drip. What am I?",
      answer: ['snowman', 'toothpaste'],
      clueImage: 'images/clue-images/snowman.png',
      article: 'a',
  },
   {
      id: 347,
      question: "I can give you bangs without a pair of scissors. What am I?",
      answer: ['wig'],
      clueImage: 'images/clue-images/wig.png',
      article: 'a',
  },
]

// Catch duplicate or missing ids while developing
;(() => {
  const seen = new Set()
  riddles.forEach((riddle, i) => {
    if (!Number.isInteger(riddle.id)) {
      console.error(`Riddle at position ${i} is missing a numeric id:`, riddle.question)
    } else if (seen.has(riddle.id)) {
      console.error(`Duplicate riddle id ${riddle.id}:`, riddle.question)
    }
    seen.add(riddle.id)
  })
})()

function getRiddleById(id) {
  return riddles.find(riddle => riddle.id === id)
}

// Returns a shuffled list of all riddle ids
function getShuffledRiddleIds() {
  const ids = riddles.map(riddle => riddle.id)
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[ids[i], ids[j]] = [ids[j], ids[i]]
  }
  return ids
}

const RIDDLE_QUEUE_KEY = 'riddle_id_queue'
const LEGACY_RIDDLE_QUEUE_KEY = 'riddles_in_the_dark' // stored array positions, not ids

function loadRiddleQueue() {
  try {
    const queue = JSON.parse(window.localStorage.getItem(RIDDLE_QUEUE_KEY))
    if (Array.isArray(queue)) return queue

    // One-time conversion of the old position-based queue. Riddle ids were
    // first assigned in array order, so position p was riddle id p + 1.
    const legacy = JSON.parse(window.localStorage.getItem(LEGACY_RIDDLE_QUEUE_KEY))
    window.localStorage.removeItem(LEGACY_RIDDLE_QUEUE_KEY)
    if (Array.isArray(legacy)) return legacy.map(position => position + 1)
  } catch (e) {
    // Unreadable storage: start a fresh queue
  }
  return []
}

// Takes the next riddle from the player's shuffled queue (saved in localStorage
// so riddles don't repeat until all have been seen), refilling it when empty.
function takeNextRiddle() {
  let queue = loadRiddleQueue()
  let riddle
  while (!riddle) {
    if (queue.length === 0) queue = getShuffledRiddleIds()
    riddle = getRiddleById(queue.shift()) // skips ids of riddles that were removed
  }
  try {
    window.localStorage.setItem(RIDDLE_QUEUE_KEY, JSON.stringify(queue))
  } catch (e) {
    // Storage unavailable: riddles may repeat, but the game still works
  }
  return riddle
}

// Returns the riddle named by a ?riddle=<id> link, if there is a valid one
function getRiddleFromUrl() {
  const param = new URLSearchParams(window.location.search).get('riddle')
  const id = Number(param)
  return param && Number.isInteger(id) ? getRiddleById(id) : undefined
}

// The current page's URL with ?riddle=<id> set, or removed when id is null
function urlWithRiddle(id) {
  const url = new URL(window.location.href)
  url.hash = ''
  if (id == null) {
    url.searchParams.delete('riddle')
  } else {
    url.searchParams.set('riddle', id)
  }
  return url.toString()
}
