/* Curated from the owner's Jokes, Favorite quotes and Interesting facts collections,
   supplemented with classroom puns, secular literary excerpts and sourced facts.
   Only selected classroom content is bundled; no private note metadata is included.
   Facts and literary quotations link to their verification sources. */
window.TTT_DAILY_TOOLS=[
  {key:'jokes',panel:'jokePanel',title:'Joke of the day',tab:'Jokes'},
  {key:'quotes',panel:'quotePanel',title:'Quote of the day',tab:'Quotes'},
  {key:'facts',panel:'factPanel',title:'Interesting fact of the day',tab:'Facts'}
];
window.TTT_DAILY_CONTENT={
  jokes:[
    ['coffee','Why did the hipster burn his tongue?','He drank his coffee before it was cool!'],
    ['luggage','A man sued an airline because his luggage went missing.','He lost his case.'],
    ['sum','Not all math puns are bad.','Just sum.'],
    ['banker','I used to be a banker.','Then I lost interest.'],
    ['hippo','How does a hippopotamus get down from a tree?','It sits on a leaf and waits for the fall.'],
    ['theodore','Knock, knock. Who\'s there? Theodore. Theodore who?','Theodore was locked, so I knocked!'],
    ['geiger','I was having trouble learning how to use a Geiger counter.','Then it just clicked.'],
    ['fridge','I bought my friend a new refrigerator.','When he opened it, his face lit up.'],
    ['koala','Why is a koala not a bear?','It doesn\'t meet the koala-fications!'],
    ['beaver','What did the beaver say to the tree?','It\'s been nice gnawing you.'],
    ['windmill','One windmill asked another, "What kind of music do you like?"','"I\'m a big metal fan."'],
    ['space','How did the astronaut tie his shoes?','In astro-knots.'],
    ['attire','What\'s the difference between a well-dressed bicyclist and a poorly dressed unicyclist?','Attire.'],
    ['cards','Why couldn\'t the sailors play cards?','The captain was standing on the deck.'],
    ['pillows','Have you heard about corduroy pillows?','They\'re making headlines.'],
    ['balance','Why was someone standing on one leg at the ATM?','They were checking their balance.'],
    ['shelf','A book fell on my head.','I have only my shelf to blame.'],
    ['shovel','The invention of the shovel','was groundbreaking.'],
    ['ants','Why do ants never get sick?','They have little anty-bodies.'],
    ['clock','Have you ever eaten a clock?','It\'s too time-consuming.'],
    ['chemistry','What happens when you tell a bad chemistry joke?','No reaction.'],
    ['noodle','What do you call a fake noodle?','An impasta.'],
    ['ocean','What did one ocean say to the other?','Nothing. It just waved.'],
    ['waldo','Why does Waldo wear stripes?','He doesn\'t want to be spotted.']
  ].map(([id,text,answer])=>({id:'joke-'+id,text,answer})),
  quotes:[
    ['perseverance','Great works are performed not by strength, but perseverance.','Samuel Johnson, Rasselas','https://www.gutenberg.org/files/652/652-h/652-h.htm'],
    ['visible','The true mystery of the world is the visible, not the invisible.','Oscar Wilde, The Picture of Dorian Gray','https://www.gutenberg.org/files/174/174-h/174-h.htm'],
    ['kindness','There is no charm equal to tenderness of heart.','Jane Austen, Emma','https://www.gutenberg.org/files/158/158-h/158-h.htm'],
    ['sailing',"I'm not afraid of storms, for I'm learning how to sail my ship.",'Louisa May Alcott, Little Women','https://www.gutenberg.org/files/514/514-h/514-h.htm'],
    ['words','I like good strong words that mean something.','Louisa May Alcott, Little Women','https://www.gutenberg.org/files/514/514-h/514-h.htm'],
    ['failure','We learn from failure, not from success!','Bram Stoker, Dracula','https://www.gutenberg.org/files/345/345-h/345-h.htm'],
    ['curious','Curiouser and curiouser!','Lewis Carroll, Alice\'s Adventures in Wonderland','https://www.gutenberg.org/files/11/11-h/11-h.htm'],
    ['beginning','Begin at the beginning, and go on till you come to the end: then stop.','Lewis Carroll, Alice\'s Adventures in Wonderland','https://www.gutenberg.org/files/11/11-h/11-h.htm']
  ].map(([id,text,credit,source])=>({id:'quote-'+id,text,credit,source})),
  facts:[
    ['hearts','An octopus has three hearts: two pump blood to its gills, and one pumps it around the body.','Smithsonian Ocean','https://ocean.si.edu/ocean-life/invertebrates/octopuses-squids-and-relatives'],
    ['oxford','Teaching existed at Oxford in some form as early as 1096.','University of Oxford','https://www.ox.ac.uk/about/the-university/history'],
    ['nintendo','Nintendo was founded in 1889, long before video games.','Nintendo','https://www.nintendo.co.jp/corporate/en/outline/index.html'],
    ['lightning','Lightning can heat the air it passes through to about 50,000 degrees Fahrenheit, roughly five times the temperature of the Sun\'s surface.','National Weather Service','https://www.weather.gov/safety/lightning-temperature'],
    ['unicorn','Scotland\'s national animal is the unicorn.','Royal Collection Trust','https://www.rct.uk/resources/unicorns'],
    ['park','Wrangell-St. Elias National Park and Preserve covers approximately 13.2 million acres in Alaska.','National Park Service','https://www.nps.gov/wrst/learn/management/index.htm'],
    ['asteroid','Asteroids can have moons. Dactyl, orbiting the asteroid Ida, was discovered in images taken by the Galileo spacecraft.','NASA','https://science.nasa.gov/solar-system/asteroids/243-ida/'],
    ['venus','Venus takes about 243 Earth days to rotate once, but only about 225 Earth days to travel around the Sun.','NASA','https://science.nasa.gov/venus/venus-facts/'],
    ['loofah','A natural loofah sponge comes from the fibrous inside of a plant\'s fruit.','Natural History Museum','https://www.nhm.ac.uk/discover/how-to-grow-a-loofah.html'],
    ['gorilla','Gorillas have unique nose prints, just as people have unique fingerprints.','Smithsonian National Zoo','https://nationalzoo.si.edu/animals/western-lowland-gorilla'],
    ['mammoths','The last woolly mammoths survived on Wrangel Island until about 4,000 years ago.','Finnish Museum of Natural History','https://www.helsinki.fi/en/luomus/news/last-mammoths-died-remote-island'],
    ['oboe','An orchestra usually tunes to an A played by the oboe.','Dallas Symphony Orchestra principal oboist, via Playbill','https://playbill.com/article/instrument-profile-the-oboe']
  ].map(([id,text,credit,source])=>({id:'fact-'+id,text,credit,source}))
};


// Supplementary classroom entries. IDs stay stable so saved selections remain valid.
for(const [kind,entries] of Object.entries({
  "jokes": [
    {
      "id": "joke-extra-001",
      "text": "Why did the math book look worried?",
      "answer": "It had too many problems."
    },
    {
      "id": "joke-extra-002",
      "text": "Why did the student bring a ladder to school?",
      "answer": "To reach high school."
    },
    {
      "id": "joke-extra-003",
      "text": "What is a snake's favorite school subject?",
      "answer": "Hiss-tory."
    },
    {
      "id": "joke-extra-004",
      "text": "What kind of tree fits in your hand?",
      "answer": "A palm tree."
    },
    {
      "id": "joke-extra-005",
      "text": "Why can't a bicycle stand up by itself?",
      "answer": "It's two-tired."
    },
    {
      "id": "joke-extra-006",
      "text": "What do you call a sleeping dinosaur?",
      "answer": "A dino-snore."
    },
    {
      "id": "joke-extra-007",
      "text": "Why did the scarecrow win an award?",
      "answer": "It was outstanding in its field."
    },
    {
      "id": "joke-extra-008",
      "text": "What do you call a bear with no teeth?",
      "answer": "A gummy bear."
    },
    {
      "id": "joke-extra-009",
      "text": "Why did the cookie visit the school nurse?",
      "answer": "It was feeling crummy."
    },
    {
      "id": "joke-extra-010",
      "text": "What do you call cheese that isn't yours?",
      "answer": "Nacho cheese."
    },
    {
      "id": "joke-extra-011",
      "text": "Why was the equal sign so calm?",
      "answer": "It knew both sides were equal."
    },
    {
      "id": "joke-extra-012",
      "text": "What do you call an alligator in a vest?",
      "answer": "An investigator."
    },
    {
      "id": "joke-extra-013",
      "text": "Why did the tomato blush?",
      "answer": "It saw the salad dressing."
    },
    {
      "id": "joke-extra-014",
      "text": "How do you organize a space party?",
      "answer": "You planet."
    },
    {
      "id": "joke-extra-015",
      "text": "What did the zero say to the eight?",
      "answer": "Nice belt!"
    },
    {
      "id": "joke-extra-016",
      "text": "Why are fish so smart?",
      "answer": "They spend their lives in schools."
    },
    {
      "id": "joke-extra-017",
      "text": "What is a pirate's favorite school subject?",
      "answer": "Arrrrt."
    },
    {
      "id": "joke-extra-018",
      "text": "What do you call a boomerang that won't come back?",
      "answer": "A stick."
    },
    {
      "id": "joke-extra-019",
      "text": "Why did the golfer bring an extra pair of socks?",
      "answer": "In case of a hole in one."
    },
    {
      "id": "joke-extra-020",
      "text": "What kind of music do planets enjoy?",
      "answer": "Neptunes."
    },
    {
      "id": "joke-extra-021",
      "text": "What do you call a cow with no legs?",
      "answer": "Ground beef."
    },
    {
      "id": "joke-extra-022",
      "text": "Why was the computer chilly?",
      "answer": "It left its Windows open."
    },
    {
      "id": "joke-extra-023",
      "text": "What do you call a dinosaur with a huge vocabulary?",
      "answer": "A thesaurus."
    },
    {
      "id": "joke-extra-024",
      "text": "What did the big flower say to the little flower?",
      "answer": "Hi, bud!"
    },
    {
      "id": "joke-extra-025",
      "text": "Why did the banana go to the nurse?",
      "answer": "It wasn't peeling well."
    },
    {
      "id": "joke-extra-026",
      "text": "What do you call a fish wearing a bow tie?",
      "answer": "Sofishticated."
    },
    {
      "id": "joke-extra-027",
      "text": "Why did the picture go to jail?",
      "answer": "It was framed."
    },
    {
      "id": "joke-extra-028",
      "text": "What did one wall say to the other?",
      "answer": "I'll meet you at the corner."
    },
    {
      "id": "joke-extra-029",
      "text": "How do trees get onto the internet?",
      "answer": "They log in."
    },
    {
      "id": "joke-extra-030",
      "text": "Why did the student eat the homework?",
      "answer": "The teacher said it was a piece of cake."
    },
    {
      "id": "joke-extra-031",
      "text": "What do you call a factory that makes good products?",
      "answer": "A satisfactory."
    },
    {
      "id": "joke-extra-032",
      "text": "Why did the music teacher need a ladder?",
      "answer": "To reach the high notes."
    },
    {
      "id": "joke-extra-033",
      "text": "How does the Moon cut its hair?",
      "answer": "Eclipse it."
    },
    {
      "id": "joke-extra-034",
      "text": "What has ears but cannot hear?",
      "answer": "A field of corn."
    },
    {
      "id": "joke-extra-035",
      "text": "Why was the broom late?",
      "answer": "It overswept."
    },
    {
      "id": "joke-extra-036",
      "text": "What did the paper say to the pencil?",
      "answer": "Write on!"
    },
    {
      "id": "joke-extra-037",
      "text": "Why did the orange stop rolling?",
      "answer": "It ran out of juice."
    },
    {
      "id": "joke-extra-038",
      "text": "What do you call two birds that stick together?",
      "answer": "Velcrows."
    },
    {
      "id": "joke-extra-039",
      "text": "Why was the stadium so cool?",
      "answer": "It was full of fans."
    },
    {
      "id": "joke-extra-040",
      "text": "What do you call a snowman in summer?",
      "answer": "A puddle."
    },
    {
      "id": "joke-extra-041",
      "text": "How do you make a tissue dance?",
      "answer": "Put a little boogie in it."
    },
    {
      "id": "joke-extra-042",
      "text": "Why did the mushroom get invited to the party?",
      "answer": "It was a fungi."
    },
    {
      "id": "joke-extra-043",
      "text": "What do you call a pile of kittens?",
      "answer": "A meowntain."
    },
    {
      "id": "joke-extra-044",
      "text": "Why are elevator jokes so good?",
      "answer": "They work on many levels."
    },
    {
      "id": "joke-extra-045",
      "text": "Why did the teddy bear skip dessert?",
      "answer": "It was stuffed."
    },
    {
      "id": "joke-extra-046",
      "text": "What do you call a rabbit who tells jokes?",
      "answer": "A funny bunny."
    },
    {
      "id": "joke-extra-047",
      "text": "Why was the calendar so popular?",
      "answer": "It had a lot of dates."
    },
    {
      "id": "joke-extra-048",
      "text": "What did the triangle say to the circle?",
      "answer": "You're pointless!"
    },
    {
      "id": "joke-extra-049",
      "text": "Why did the square win the debate?",
      "answer": "It had four good points."
    },
    {
      "id": "joke-extra-050",
      "text": "Why did the fraction visit the gym?",
      "answer": "To reduce."
    },
    {
      "id": "joke-extra-051",
      "text": "Why was six afraid of seven?",
      "answer": "Because seven eight nine."
    },
    {
      "id": "joke-extra-052",
      "text": "What do you call friends who love math?",
      "answer": "Algebros."
    },
    {
      "id": "joke-extra-053",
      "text": "What do you call a number that won't sit still?",
      "answer": "A roamin' numeral."
    },
    {
      "id": "joke-extra-054",
      "text": "Why did the angle go out in the sunshine?",
      "answer": "It wanted to be a tan-gent."
    },
    {
      "id": "joke-extra-055",
      "text": "What is a robot's favorite snack?",
      "answer": "Computer chips."
    },
    {
      "id": "joke-extra-056",
      "text": "Why did the keyboard ask for a break?",
      "answer": "It needed some space."
    },
    {
      "id": "joke-extra-057",
      "text": "Why did the computer visit the dentist?",
      "answer": "It had a Bluetooth."
    },
    {
      "id": "joke-extra-058",
      "text": "What do you call a very small mother?",
      "answer": "A minimum."
    },
    {
      "id": "joke-extra-059",
      "text": "Why did the scientist bring a pencil to the lab?",
      "answer": "To draw conclusions."
    },
    {
      "id": "joke-extra-060",
      "text": "Do you know a joke about sodium?",
      "answer": "Na."
    },
    {
      "id": "joke-extra-061",
      "text": "Why can you never trust an atom?",
      "answer": "It makes up everything."
    },
    {
      "id": "joke-extra-062",
      "text": "What is a cloud's favorite kind of shorts?",
      "answer": "Thunderwear."
    },
    {
      "id": "joke-extra-063",
      "text": "What did the thermometer say to the measuring cup?",
      "answer": "You may be full, but I've got degrees."
    },
    {
      "id": "joke-extra-064",
      "text": "Why did the geologist bring a bag to class?",
      "answer": "To carry the rock collection. It was a heavy subject."
    },
    {
      "id": "joke-extra-065",
      "text": "What do you call a penguin in the desert?",
      "answer": "Lost."
    },
    {
      "id": "joke-extra-066",
      "text": "What did the duck say when it bought a notebook?",
      "answer": "Put it on my bill."
    },
    {
      "id": "joke-extra-067",
      "text": "Why did the pony speak softly?",
      "answer": "It was a little horse."
    },
    {
      "id": "joke-extra-068",
      "text": "What do you call a dog that can do magic tricks?",
      "answer": "A labracadabrador."
    },
    {
      "id": "joke-extra-069",
      "text": "Why did the bee have sticky hair?",
      "answer": "It used a honeycomb."
    },
    {
      "id": "joke-extra-070",
      "text": "Why do seagulls fly over the sea?",
      "answer": "If they flew over the bay, they'd be bagels."
    },
    {
      "id": "joke-extra-071",
      "text": "What did the left eye say to the right eye?",
      "answer": "Between you and me, something smells."
    },
    {
      "id": "joke-extra-072",
      "text": "What is a cat's favorite color?",
      "answer": "Purr-ple."
    },
    {
      "id": "joke-extra-073",
      "text": "Why did the book join the police?",
      "answer": "It wanted to go undercover."
    },
    {
      "id": "joke-extra-074",
      "text": "Why was the librarian good at gardening?",
      "answer": "They knew how to turn over a new leaf."
    },
    {
      "id": "joke-extra-075",
      "text": "What do you call a potato wearing glasses?",
      "answer": "A spec-tater."
    },
    {
      "id": "joke-extra-076",
      "text": "What did the stamp say to the envelope?",
      "answer": "Stick with me and we'll go places."
    }
  ],
  "quotes": [
    {
      "id": "quote-extra-001",
      "text": "Brevity is the soul of wit.",
      "credit": "William Shakespeare, Hamlet",
      "source": "https://www.folger.edu/explore/shakespeares-works/hamlet/read/"
    },
    {
      "id": "quote-extra-002",
      "text": "This above all: to thine own self be true.",
      "credit": "William Shakespeare, Hamlet",
      "source": "https://www.folger.edu/explore/shakespeares-works/hamlet/read/"
    },
    {
      "id": "quote-extra-003",
      "text": "Readiness is all.",
      "credit": "William Shakespeare, Hamlet",
      "source": "https://www.folger.edu/explore/shakespeares-works/hamlet/read/"
    },
    {
      "id": "quote-extra-004",
      "text": "All the world's a stage.",
      "credit": "William Shakespeare, As You Like It",
      "source": "https://www.folger.edu/explore/shakespeares-works/as-you-like-it/read/"
    },
    {
      "id": "quote-extra-005",
      "text": "Sweet are the uses of adversity.",
      "credit": "William Shakespeare, As You Like It",
      "source": "https://www.folger.edu/explore/shakespeares-works/as-you-like-it/read/"
    },
    {
      "id": "quote-extra-006",
      "text": "True is it that we have seen better days.",
      "credit": "William Shakespeare, As You Like It",
      "source": "https://www.folger.edu/explore/shakespeares-works/as-you-like-it/read/"
    },
    {
      "id": "quote-extra-007",
      "text": "Be not afraid of greatness.",
      "credit": "William Shakespeare, Twelfth Night",
      "source": "https://www.folger.edu/explore/shakespeares-works/twelfth-night/read/"
    },
    {
      "id": "quote-extra-008",
      "text": "Better a witty fool than a foolish wit.",
      "credit": "William Shakespeare, Twelfth Night",
      "source": "https://www.folger.edu/explore/shakespeares-works/twelfth-night/read/"
    },
    {
      "id": "quote-extra-009",
      "text": "The fault, dear Brutus, is not in our stars, but in ourselves.",
      "credit": "William Shakespeare, Julius Caesar",
      "source": "https://www.folger.edu/explore/shakespeares-works/julius-caesar/read/"
    },
    {
      "id": "quote-extra-010",
      "text": "There is a tide in the affairs of men",
      "credit": "William Shakespeare, Julius Caesar",
      "source": "https://www.folger.edu/explore/shakespeares-works/julius-caesar/read/"
    },
    {
      "id": "quote-extra-011",
      "text": "Though she be but little, she is fierce.",
      "credit": "William Shakespeare, A Midsummer Night's Dream",
      "source": "https://www.folger.edu/explore/shakespeares-works/a-midsummer-nights-dream/read/"
    },
    {
      "id": "quote-extra-012",
      "text": "What's past is prologue.",
      "credit": "William Shakespeare, The Tempest",
      "source": "https://www.folger.edu/explore/shakespeares-works/the-tempest/read/"
    },
    {
      "id": "quote-extra-013",
      "text": "Our doubts are traitors, and makes us lose the good we oft might win by fearing to attempt.",
      "credit": "William Shakespeare, Measure for Measure",
      "source": "https://www.folger.edu/explore/shakespeares-works/measure-for-measure/read/"
    },
    {
      "id": "quote-extra-014",
      "text": "How far that little candle throws his beams!",
      "credit": "William Shakespeare, The Merchant of Venice",
      "source": "https://www.folger.edu/explore/shakespeares-works/the-merchant-of-venice/read/"
    },
    {
      "id": "quote-extra-015",
      "text": "All that glisters is not gold.",
      "credit": "William Shakespeare, The Merchant of Venice",
      "source": "https://www.folger.edu/explore/shakespeares-works/the-merchant-of-venice/read/"
    },
    {
      "id": "quote-extra-016",
      "text": "The quality of mercy is not strained.",
      "credit": "William Shakespeare, The Merchant of Venice",
      "source": "https://www.folger.edu/explore/shakespeares-works/the-merchant-of-venice/read/"
    },
    {
      "id": "quote-extra-017",
      "text": "Nothing will come of nothing.",
      "credit": "William Shakespeare, King Lear",
      "source": "https://www.folger.edu/explore/shakespeares-works/king-lear/read/"
    },
    {
      "id": "quote-extra-018",
      "text": "What's done cannot be undone.",
      "credit": "William Shakespeare, Macbeth",
      "source": "https://www.folger.edu/explore/shakespeares-works/macbeth/read/"
    },
    {
      "id": "quote-extra-019",
      "text": "Love all, trust a few, do wrong to none.",
      "credit": "William Shakespeare, All's Well That Ends Well",
      "source": "https://www.folger.edu/explore/shakespeares-works/alls-well-that-ends-well/read/"
    },
    {
      "id": "quote-extra-020",
      "text": "One touch of nature makes the whole world kin.",
      "credit": "William Shakespeare, Troilus and Cressida",
      "source": "https://www.folger.edu/explore/shakespeares-works/troilus-and-cressida/read/"
    },
    {
      "id": "quote-extra-021",
      "text": "Once more unto the breach, dear friends, once more.",
      "credit": "William Shakespeare, Henry V",
      "source": "https://www.folger.edu/explore/shakespeares-works/henry-v/read/"
    },
    {
      "id": "quote-extra-022",
      "text": "My salad days, when I was green in judgment.",
      "credit": "William Shakespeare, Antony and Cleopatra",
      "source": "https://www.folger.edu/explore/shakespeares-works/antony-and-cleopatra/read/"
    },
    {
      "id": "quote-extra-023",
      "text": "Let me be that I am and seek not to alter me.",
      "credit": "William Shakespeare, Much Ado About Nothing",
      "source": "https://www.folger.edu/explore/shakespeares-works/much-ado-about-nothing/read/"
    },
    {
      "id": "quote-extra-024",
      "text": "Know your own happiness.",
      "credit": "Jane Austen, Sense and Sensibility",
      "source": "https://www.gutenberg.org/files/161/161-h/161-h.htm"
    },
    {
      "id": "quote-extra-025",
      "text": "Isn't it nice to think that tomorrow is a new day with no mistakes in it yet?",
      "credit": "L. M. Montgomery, Anne of Green Gables",
      "source": "https://www.gutenberg.org/files/45/45-h/45-h.htm"
    },
    {
      "id": "quote-extra-026",
      "text": "Where you tend a rose, my lad, A thistle cannot grow.",
      "credit": "Frances Hodgson Burnett, The Secret Garden",
      "source": "https://www.gutenberg.org/files/113/113-h/113-h.htm"
    },
    {
      "id": "quote-extra-027",
      "text": "Everything's a story. You are a story—I am a story.",
      "credit": "Frances Hodgson Burnett, A Little Princess",
      "source": "https://www.gutenberg.org/files/146/146-h/146-h.htm"
    },
    {
      "id": "quote-extra-028",
      "text": "There is no place like home.",
      "credit": "L. Frank Baum, The Wonderful Wizard of Oz",
      "source": "https://www.gutenberg.org/files/55/55-h/55-h.htm"
    },
    {
      "id": "quote-extra-029",
      "text": "True courage is in facing danger when you are afraid.",
      "credit": "L. Frank Baum, The Wonderful Wizard of Oz",
      "source": "https://www.gutenberg.org/files/55/55-h/55-h.htm"
    },
    {
      "id": "quote-extra-030",
      "text": "All children, except one, grow up.",
      "credit": "J. M. Barrie, Peter Pan",
      "source": "https://www.gutenberg.org/files/16/16-h/16-h.htm"
    },
    {
      "id": "quote-extra-031",
      "text": "Second to the right, and straight on till morning.",
      "credit": "J. M. Barrie, Peter Pan",
      "source": "https://www.gutenberg.org/files/16/16-h/16-h.htm"
    },
    {
      "id": "quote-extra-032",
      "text": "For the strength of the Pack is the Wolf, and the strength of the Wolf is the Pack.",
      "credit": "Rudyard Kipling, The Second Jungle Book",
      "source": "https://www.gutenberg.org/files/1937/1937-h/1937-h.htm"
    },
    {
      "id": "quote-extra-033",
      "text": "You see, but you do not observe.",
      "credit": "Arthur Conan Doyle, The Adventures of Sherlock Holmes",
      "source": "https://www.gutenberg.org/files/1661/1661-h/1661-h.htm"
    },
    {
      "id": "quote-extra-034",
      "text": "It is a capital mistake to theorise before one has data.",
      "credit": "Arthur Conan Doyle, The Adventures of Sherlock Holmes",
      "source": "https://www.gutenberg.org/files/1661/1661-h/1661-h.htm"
    },
    {
      "id": "quote-extra-035",
      "text": "When you have eliminated the impossible, whatever remains, however improbable, must be the truth.",
      "credit": "Arthur Conan Doyle, The Sign of the Four",
      "source": "https://www.gutenberg.org/files/2097/2097-h/2097-h.htm"
    },
    {
      "id": "quote-extra-036",
      "text": "The world is full of obvious things which nobody by any chance ever observes.",
      "credit": "Arthur Conan Doyle, The Hound of the Baskervilles",
      "source": "https://www.gutenberg.org/files/2852/2852-h/2852-h.htm"
    },
    {
      "id": "quote-extra-037",
      "text": "It was the best of times, it was the worst of times.",
      "credit": "Charles Dickens, A Tale of Two Cities",
      "source": "https://www.gutenberg.org/files/98/98-h/98-h.htm"
    },
    {
      "id": "quote-extra-038",
      "text": "There is nothing in the world so irresistibly contagious as laughter and good-humour.",
      "credit": "Charles Dickens, A Christmas Carol",
      "source": "https://www.gutenberg.org/files/46/46-h/46-h.htm"
    },
    {
      "id": "quote-extra-039",
      "text": "Procrastination is the thief of time.",
      "credit": "Charles Dickens, David Copperfield",
      "source": "https://www.gutenberg.org/files/766/766-h/766-h.htm"
    },
    {
      "id": "quote-extra-040",
      "text": "Take nothing on its looks; take everything on evidence.",
      "credit": "Charles Dickens, Great Expectations",
      "source": "https://www.gutenberg.org/files/1400/1400-h/1400-h.htm"
    },
    {
      "id": "quote-extra-041",
      "text": "There are books of which the backs and covers are by far the best parts.",
      "credit": "Charles Dickens, Oliver Twist",
      "source": "https://www.gutenberg.org/files/730/730-h/730-h.htm"
    },
    {
      "id": "quote-extra-042",
      "text": "Now, what I want is, Facts.",
      "credit": "Charles Dickens, Hard Times",
      "source": "https://www.gutenberg.org/files/786/786-h/786-h.htm"
    },
    {
      "id": "quote-extra-043",
      "text": "What do we live for, if it is not to make life less difficult to each other?",
      "credit": "George Eliot, Middlemarch",
      "source": "https://www.gutenberg.org/files/145/145-h/145-h.htm"
    },
    {
      "id": "quote-extra-044",
      "text": "Our deeds determine us, as much as we determine our deeds.",
      "credit": "George Eliot, Silas Marner",
      "source": "https://www.gutenberg.org/files/550/550-h/550-h.htm"
    },
    {
      "id": "quote-extra-045",
      "text": "Nothing is so painful to the human mind as a great and sudden change.",
      "credit": "Mary Shelley, Frankenstein",
      "source": "https://www.gutenberg.org/files/84/84-h/84-h.htm"
    },
    {
      "id": "quote-extra-046",
      "text": "I am no bird; and no net ensnares me.",
      "credit": "Charlotte Brontë, Jane Eyre",
      "source": "https://www.gutenberg.org/files/1260/1260-h/1260-h.htm"
    },
    {
      "id": "quote-extra-047",
      "text": "Whatever our souls are made of, his and mine are the same.",
      "credit": "Emily Brontë, Wuthering Heights",
      "source": "https://www.gutenberg.org/files/768/768-h/768-h.htm"
    },
    {
      "id": "quote-extra-048",
      "text": "To define is to limit.",
      "credit": "Oscar Wilde, The Picture of Dorian Gray",
      "source": "https://www.gutenberg.org/files/174/174-h/174-h.htm"
    },
    {
      "id": "quote-extra-049",
      "text": "The truth is rarely pure and never simple.",
      "credit": "Oscar Wilde, The Importance of Being Earnest",
      "source": "https://www.gutenberg.org/files/844/844-h/844-h.htm"
    },
    {
      "id": "quote-extra-050",
      "text": "There is grandeur in this view of life.",
      "credit": "Charles Darwin, On the Origin of Species",
      "source": "https://www.gutenberg.org/files/1228/1228-h/1228-h.htm"
    },
    {
      "id": "quote-extra-051",
      "text": "A wise man will make more opportunities, than he finds.",
      "credit": "Francis Bacon, The Essays or Counsels, Civil and Moral",
      "source": "https://www.gutenberg.org/cache/epub/575/pg575-images.html"
    },
    {
      "id": "quote-extra-052",
      "text": "Reading maketh a full man; conference a ready man; and writing an exact man.",
      "credit": "Francis Bacon, The Essays or Counsels, Civil and Moral",
      "source": "https://www.gutenberg.org/cache/epub/575/pg575-images.html"
    },
    {
      "id": "quote-extra-053",
      "text": "Rather than love, than money, than fame, give me truth.",
      "credit": "Henry David Thoreau, Walden",
      "source": "https://www.gutenberg.org/files/205/205-h/205-h.htm"
    },
    {
      "id": "quote-extra-054",
      "text": "Things do not change; we change.",
      "credit": "Henry David Thoreau, Walden",
      "source": "https://www.gutenberg.org/files/205/205-h/205-h.htm"
    },
    {
      "id": "quote-extra-055",
      "text": "Any man more right than his neighbors constitutes a majority of one already.",
      "credit": "Henry David Thoreau, On the Duty of Civil Disobedience",
      "source": "https://www.gutenberg.org/files/71/71-h/71-h.htm"
    },
    {
      "id": "quote-extra-056",
      "text": "We are always getting away from the present moment.",
      "credit": "H. G. Wells, The Time Machine",
      "source": "https://www.gutenberg.org/files/35/35-h/35-h.htm"
    },
    {
      "id": "quote-extra-057",
      "text": "How about if I sleep a little bit longer and forget all this nonsense.",
      "credit": "Franz Kafka, Metamorphosis",
      "source": "https://www.gutenberg.org/files/5200/5200-h/5200-h.htm"
    },
    {
      "id": "quote-extra-058",
      "text": "The beginning is the most important part of any work.",
      "credit": "Plato (Benjamin Jowett translation), The Republic",
      "source": "https://www.gutenberg.org/files/1497/1497-h/1497-h.htm"
    },
    {
      "id": "quote-extra-059",
      "text": "The unexamined life is not worth living.",
      "credit": "Plato (Benjamin Jowett translation), Apology",
      "source": "https://www.gutenberg.org/files/1656/1656-h/1656-h.htm"
    },
    {
      "id": "quote-extra-060",
      "text": "Learning without thought is labour lost; thought without learning is perilous.",
      "credit": "Confucius (James Legge translation), The Analects",
      "source": "https://www.gutenberg.org/cache/epub/3330/pg3330-images.html"
    },
    {
      "id": "quote-extra-061",
      "text": "Is it not pleasant to learn with a constant perseverance and application?",
      "credit": "Confucius (James Legge translation), The Analects",
      "source": "https://www.gutenberg.org/cache/epub/3330/pg3330-images.html"
    },
    {
      "id": "quote-extra-062",
      "text": "Trust thyself: every heart vibrates to that iron string.",
      "credit": "Ralph Waldo Emerson, Essays",
      "source": "https://www.gutenberg.org/cache/epub/2944/pg2944-images.html"
    },
    {
      "id": "quote-extra-063",
      "text": "Whoso would be a man must be a nonconformist.",
      "credit": "Ralph Waldo Emerson, Essays",
      "source": "https://www.gutenberg.org/cache/epub/2944/pg2944-images.html"
    },
    {
      "id": "quote-extra-064",
      "text": "I am large, I contain multitudes.",
      "credit": "Walt Whitman, Leaves of Grass",
      "source": "https://www.gutenberg.org/files/1322/1322-h/1322-h.htm"
    },
    {
      "id": "quote-extra-065",
      "text": "I exist as I am, that is enough.",
      "credit": "Walt Whitman, Leaves of Grass",
      "source": "https://www.gutenberg.org/files/1322/1322-h/1322-h.htm"
    },
    {
      "id": "quote-extra-066",
      "text": "Do I contradict myself?",
      "credit": "Walt Whitman, Leaves of Grass",
      "source": "https://www.gutenberg.org/files/1322/1322-h/1322-h.htm"
    },
    {
      "id": "quote-extra-067",
      "text": "Hope is the thing with feathers",
      "credit": "Emily Dickinson, Poems",
      "source": "https://www.gutenberg.org/files/12242/12242-h/12242-h.htm"
    },
    {
      "id": "quote-extra-068",
      "text": "If I can stop one heart from breaking, I shall not live in vain;",
      "credit": "Emily Dickinson, Poems",
      "source": "https://www.gutenberg.org/files/12242/12242-h/12242-h.htm"
    },
    {
      "id": "quote-extra-069",
      "text": "It is not down in any map; true places never are.",
      "credit": "Herman Melville, Moby Dick",
      "source": "https://www.gutenberg.org/files/2701/2701-h/2701-h.htm"
    },
    {
      "id": "quote-extra-070",
      "text": "Work consists of whatever a body is obliged to do, and that Play consists of whatever a body is not obliged to do.",
      "credit": "Mark Twain, The Adventures of Tom Sawyer",
      "source": "https://www.gutenberg.org/files/74/74-h/74-h.htm"
    },
    {
      "id": "quote-extra-071",
      "text": "Like what you do; then you will do your best.",
      "credit": "Katherine Johnson",
      "source": "https://science.nasa.gov/people/katherine-johnson/"
    },
    {
      "id": "quote-extra-072",
      "text": "One child, one teacher, one book, one pen can change the world.",
      "credit": "Malala Yousafzai",
      "source": "https://www.un.org/sg/en/content/deputy-secretary-general/statements/2023-07-12/deputy-secretary-generals-remarks-the-tenth-anniversary-of-malala-day-abuja-nigeria"
    },
    {
      "id": "quote-extra-073",
      "text": "Education is the most powerful weapon which you can use to change the world.",
      "credit": "Nelson Mandela",
      "source": "https://www.nelsonmandela.org/nm100-education"
    },
    {
      "id": "quote-extra-074",
      "text": "Alone we can do so little, together we can do so much.",
      "credit": "Helen Keller",
      "source": "https://www.afb.org/node/18337"
    },
    {
      "id": "quote-extra-075",
      "text": "The time is always right to do what's right.",
      "credit": "Martin Luther King Jr.",
      "source": "https://www2.oberlin.edu/external/EOG/BlackHistoryMonth/MLK/MLKmainpage.html"
    },
    {
      "id": "quote-extra-076",
      "text": "What you do makes a difference, and you have to decide what kind of difference you want to make.",
      "credit": "Jane Goodall",
      "source": "https://janegoodall.org.au/about/"
    },
    {
      "id": "quote-extra-077",
      "text": "Sometimes people want to limit you because of their own limited imaginations.",
      "credit": "Mae Jemison",
      "source": "https://airandspace.si.edu/stories/editorial/she-had-dream-mae-c-jemison-first-african-american-woman-space"
    },
    {
      "id": "quote-extra-078",
      "text": "The sparrow is sorry for the peacock at the burden of its tail.",
      "credit": "Rabindranath Tagore, Stray Birds",
      "source": "https://www.tagoreweb.in/Verses/stray-birds-199/THE-SPARROW-is-sorry%C2%A0-10658"
    },
    {
      "id": "quote-extra-079",
      "text": "When we try to pick out anything by itself, we find it hitched to everything else in the universe.",
      "credit": "John Muir, My First Summer in the Sierra",
      "source": "https://www.gutenberg.org/files/32540/32540-h/32540-h.htm"
    },
    {
      "id": "quote-extra-080",
      "text": "Lost time is never found again.",
      "credit": "Benjamin Franklin, The Way to Wealth",
      "source": "https://www.gutenberg.org/cache/epub/36151/pg36151-images.html"
    },
    {
      "id": "quote-extra-081",
      "text": "Diligence is the mother of good luck.",
      "credit": "Benjamin Franklin, The Way to Wealth",
      "source": "https://www.gutenberg.org/cache/epub/36151/pg36151-images.html"
    },
    {
      "id": "quote-extra-082",
      "text": "Little strokes fell great oaks.",
      "credit": "Benjamin Franklin, The Way to Wealth",
      "source": "https://www.gutenberg.org/cache/epub/36151/pg36151-images.html"
    },
    {
      "id": "quote-extra-083",
      "text": "Hold fast to dreams",
      "credit": "Langston Hughes, Dreams",
      "source": "https://poets.org/poem/dreams"
    },
    {
      "id": "quote-extra-084",
      "text": "Nothing gold can stay.",
      "credit": "Robert Frost, Nothing Gold Can Stay",
      "source": "https://poets.org/poem/nothing-gold-can-stay"
    },
    {
      "id": "quote-extra-085",
      "text": "A thing of beauty is a joy for ever:",
      "credit": "John Keats, Endymion",
      "source": "https://poets.org/poem/endymion-book-i-thing-beauty-joy-ever"
    },
    {
      "id": "quote-extra-086",
      "text": "The Child is father of the Man;",
      "credit": "William Wordsworth, My Heart Leaps Up",
      "source": "https://poets.org/poem/my-heart-leaps"
    },
    {
      "id": "quote-extra-087",
      "text": "If Winter comes, can Spring be far behind?",
      "credit": "Percy Bysshe Shelley, Ode to the West Wind",
      "source": "https://poets.org/poem/ode-west-wind"
    },
    {
      "id": "quote-extra-088",
      "text": "We wear the mask that grins and lies.",
      "credit": "Paul Laurence Dunbar, We Wear the Mask",
      "source": "https://poets.org/poem/we-wear-mask"
    },
    {
      "id": "quote-extra-089",
      "text": "Life for me ain't been no crystal stair.",
      "credit": "Langston Hughes, Mother to Son",
      "source": "https://poets.org/poem/mother-son"
    },
    {
      "id": "quote-extra-090",
      "text": "The course of true love never did run smooth.",
      "credit": "William Shakespeare, A Midsummer Night's Dream",
      "source": "https://www.folger.edu/explore/shakespeares-works/a-midsummer-nights-dream/read/"
    },
    {
      "id": "quote-extra-091",
      "text": "We are such stuff as dreams are made on.",
      "credit": "William Shakespeare, The Tempest",
      "source": "https://www.folger.edu/explore/shakespeares-works/the-tempest/read/"
    },
    {
      "id": "quote-extra-092",
      "text": "How poor are they that have not patience!",
      "credit": "William Shakespeare, Othello",
      "source": "https://www.folger.edu/explore/shakespeares-works/othello/read/"
    }
  ],
  "facts": [
    {
      "id": "fact-extra-001",
      "text": "Mercury has water-ice deposits inside craters that stay in permanent shadow—even though nearby sunlit ground can be scorching hot.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/photojournal/water-ice-on-mercury/"
    },
    {
      "id": "fact-extra-002",
      "text": "From some places on Mercury, the Sun can appear to rise, briefly set, and then rise again, because Mercury's orbital speed changes during its year.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/mercury/facts/"
    },
    {
      "id": "fact-extra-003",
      "text": "One sunrise-to-sunrise day on Mercury lasts 176 Earth days.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/mercury/facts/"
    },
    {
      "id": "fact-extra-004",
      "text": "Mercury can reach about 430°C in daylight and fall to about −180°C at night.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/mercury/facts/"
    },
    {
      "id": "fact-extra-005",
      "text": "Venus is hotter than Mercury, even though Mercury is closer to the Sun.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/venus/venus-facts/"
    },
    {
      "id": "fact-extra-006",
      "text": "Venus rotates in the opposite direction from most planets.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/venus/venus-facts/"
    },
    {
      "id": "fact-extra-007",
      "text": "The air pressure at Venus's surface is about 93 times Earth's sea-level air pressure.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/venus/venus-facts/"
    },
    {
      "id": "fact-extra-008",
      "text": "Sunlight takes about eight minutes to reach Earth.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/earth/facts/"
    },
    {
      "id": "fact-extra-009",
      "text": "Earth is closest to the Sun in January, during Northern Hemisphere winter. The tilt of Earth's axis—not its distance from the Sun—drives the seasons.",
      "credit": "NASA / NOAA",
      "source": "https://www.nesdis.noaa.gov/about/k-12-education/understanding-our-planet/why-does-earth-have-seasons"
    },
    {
      "id": "fact-extra-010",
      "text": "The solar system's most volcanic world is a moon: Jupiter's Io has hundreds of volcanoes, powered by gravitational stretching and squeezing.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/jupiter/jupiter-moons/io/facts/"
    },
    {
      "id": "fact-extra-011",
      "text": "Mars looks red because iron minerals on its surface have rusted.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/mars/facts/"
    },
    {
      "id": "fact-extra-012",
      "text": "Sunsets on Mars can look blue near the Sun. Fine dust in the atmosphere scatters light differently from Earth's atmosphere.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/solar-system/planets/mars/what-does-a-sunrise-sunset-look-like-on-mars/"
    },
    {
      "id": "fact-extra-013",
      "text": "Mars's volcano Olympus Mons rises nearly three times as high as Mount Everest. It is the tallest volcano in our solar system.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/earth/earth-observatory/scoria-cones-on-earth-and-mars/"
    },
    {
      "id": "fact-extra-014",
      "text": "Jupiter rotates once in about 10 hours, giving it the shortest day of any solar-system planet.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/jupiter/facts/"
    },
    {
      "id": "fact-extra-015",
      "text": "Jupiter's Great Red Spot is an enormous, long-lasting storm.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/jupiter/facts/"
    },
    {
      "id": "fact-extra-016",
      "text": "Jupiter's moon Ganymede is wider than the planet Mercury. Being a moon depends on what an object orbits, not just how big it is.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/jupiter/jupiter-moons/ganymede/facts/"
    },
    {
      "id": "fact-extra-017",
      "text": "Some particles in Saturn's rings are as small as dust; others are as big as houses. The rings are mostly pieces of ice, with rock and dust mixed in.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/saturn/facts/"
    },
    {
      "id": "fact-extra-018",
      "text": "Saturn has a giant six-sided jet stream around its north pole. This atmospheric hexagon is wider than Earth.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/saturn/facts/"
    },
    {
      "id": "fact-extra-019",
      "text": "Uranus is so tilted that it appears to roll around the Sun on its side.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/uranus/facts/"
    },
    {
      "id": "fact-extra-020",
      "text": "The jellyfish Turritopsis dohrnii can reverse its life cycle and return to a younger polyp stage. It can still die from predators or other hazards.",
      "credit": "Natural History Museum",
      "source": "https://www.nhm.ac.uk/discover/immortal-jellyfish-secret-to-cheating-death.html"
    },
    {
      "id": "fact-extra-021",
      "text": "Many of Uranus's moons are named after characters by Shakespeare and Alexander Pope.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/uranus/facts/"
    },
    {
      "id": "fact-extra-022",
      "text": "Neptune was located with the help of mathematical predictions about its position.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/neptune/facts/"
    },
    {
      "id": "fact-extra-023",
      "text": "Saturn's moon Titan has rain, rivers, lakes, and seas—but the liquids are methane and ethane rather than water.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/saturn/moons/titan/facts/"
    },
    {
      "id": "fact-extra-024",
      "text": "A season on Neptune lasts more than 40 Earth years.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/neptune/facts/"
    },
    {
      "id": "fact-extra-025",
      "text": "The Sun contains about 99.8 percent of the mass in our solar system. All the planets, moons, and other objects share the tiny remainder.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/sun/facts/"
    },
    {
      "id": "fact-extra-026",
      "text": "The Sun rotates faster at its equator than at its poles.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/sun/facts/"
    },
    {
      "id": "fact-extra-027",
      "text": "We mostly see the same side of the Moon because it rotates once per orbit around Earth.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/moon/facts/"
    },
    {
      "id": "fact-extra-028",
      "text": "The Moon is slowly moving away from Earth—about 3.8 centimeters per year, roughly the rate at which fingernails grow.",
      "credit": "NASA",
      "source": "https://science.nasa.gov/solar-system/moon/10-things-what-we-learn-about-earth-by-studying-the-moon/"
    },
    {
      "id": "fact-extra-029",
      "text": "An elephant's trunk combines its nose and upper lip and contains no bones.",
      "credit": "Smithsonian's National Zoo",
      "source": "https://nationalzoo.si.edu/animals/asian-elephant"
    },
    {
      "id": "fact-extra-030",
      "text": "Elephants cool themselves in part by flapping their blood-vessel-filled ears.",
      "credit": "Smithsonian's National Zoo",
      "source": "https://nationalzoo.si.edu/animals/asian-elephant"
    },
    {
      "id": "fact-extra-031",
      "text": "Elephants actually walk on their toes, cushioned by thick pads under their feet.",
      "credit": "Smithsonian's National Zoo",
      "source": "https://nationalzoo.si.edu/animals/asian-elephant"
    },
    {
      "id": "fact-extra-032",
      "text": "A cheetah uses its long tail to help balance during sharp turns.",
      "credit": "Smithsonian's National Zoo",
      "source": "https://nationalzoo.si.edu/animals/cheetah"
    },
    {
      "id": "fact-extra-033",
      "text": "Individual cheetahs can be identified by their spot and tail-ring patterns.",
      "credit": "Smithsonian's National Zoo",
      "source": "https://nationalzoo.si.edu/animals/cheetah"
    },
    {
      "id": "fact-extra-034",
      "text": "Wombats produce cube-shaped droppings. Researchers found that regions of different stiffness in the intestine help shape the corners.",
      "credit": "University of Tasmania",
      "source": "https://www.utas.edu.au/about/news-and-stories/articles/2021/1109-scientists-get-to-the-bottom-of-wombat-cubed-poo-mystery"
    },
    {
      "id": "fact-extra-035",
      "text": "A giant panda's extra 'thumb' is actually an enlarged wrist bone.",
      "credit": "Smithsonian's National Zoo",
      "source": "https://nationalzoo.si.edu/animals/giant-panda"
    },
    {
      "id": "fact-extra-036",
      "text": "Giant pandas may spend 10 to 16 hours a day finding and eating food.",
      "credit": "Smithsonian's National Zoo",
      "source": "https://nationalzoo.si.edu/animals/giant-panda"
    },
    {
      "id": "fact-extra-037",
      "text": "Not just insects: naked mole-rats are mammals that live in colonies with a queen and workers.",
      "credit": "Smithsonian's National Zoo",
      "source": "https://nationalzoo.si.edu/animals/naked-mole-rat"
    },
    {
      "id": "fact-extra-038",
      "text": "Naked mole-rats can close their lips behind their front teeth, helping keep dirt out while digging.",
      "credit": "Smithsonian's National Zoo",
      "source": "https://nationalzoo.si.edu/animals/naked-mole-rat"
    },
    {
      "id": "fact-extra-039",
      "text": "Butterflies can taste with their feet. Standing on a leaf helps a female butterfly check whether it is suitable for laying eggs.",
      "credit": "Smithsonian",
      "source": "https://nationalzoo.si.edu/animals/news/8-reasons-bee-awe-pollinators"
    },
    {
      "id": "fact-extra-040",
      "text": "A platypus closes its eyes, ears, and nostrils when hunting underwater, then uses its bill to detect pressure changes and tiny electrical signals from prey.",
      "credit": "Australian Museum",
      "source": "https://australian.museum/learn/animals/mammals/platypus/"
    },
    {
      "id": "fact-extra-041",
      "text": "Wood frogs can survive winter with much of their body water frozen and their hearts stopped. Sugars help protect their cells until they thaw.",
      "credit": "National Park Service",
      "source": "https://home.nps.gov/kova/learn/nature/wood-frog.htm"
    },
    {
      "id": "fact-extra-042",
      "text": "Axolotls can regrow lost limbs.",
      "credit": "Natural History Museum",
      "source": "https://www.nhm.ac.uk/discover/axolotls-amphibians-that-never-grow-up.html"
    },
    {
      "id": "fact-extra-043",
      "text": "Axolotls usually keep their external, feathery gills as adults.",
      "credit": "Natural History Museum",
      "source": "https://www.nhm.ac.uk/discover/axolotls-amphibians-that-never-grow-up.html"
    },
    {
      "id": "fact-extra-044",
      "text": "Flamingos get their pink color from pigments in their food.",
      "credit": "Natural History Museum",
      "source": "https://www.nhm.ac.uk/discover/rainbow-nature-life-in-pink.html"
    },
    {
      "id": "fact-extra-045",
      "text": "Greenland sharks can live for centuries; scientists estimate lifespans of at least 250 years.",
      "credit": "NOAA",
      "source": "https://oceanservice.noaa.gov/facts/greenland-shark.html"
    },
    {
      "id": "fact-extra-046",
      "text": "Ocean organisms produce roughly half of Earth's oxygen, although marine life consumes about as much.",
      "credit": "NOAA",
      "source": "https://oceanservice.noaa.gov/facts/ocean-oxygen.html"
    },
    {
      "id": "fact-extra-047",
      "text": "Corals are animals, not plants.",
      "credit": "NOAA",
      "source": "https://oceanservice.noaa.gov/facts/coral.html"
    },
    {
      "id": "fact-extra-048",
      "text": "Coral bleaching does not automatically mean a coral is dead. A stressed coral loses the tiny algae that help feed it, and can recover if conditions improve.",
      "credit": "NOAA",
      "source": "https://oceanservice.noaa.gov/facts/coral.html"
    },
    {
      "id": "fact-extra-049",
      "text": "Earth's largest waterfall is underwater, beneath the Denmark Strait. Cold, dense seawater sinks under warmer water and flows down a huge drop in the seafloor.",
      "credit": "NOAA",
      "source": "https://oceanservice.noaa.gov/facts/largest-waterfall.html"
    },
    {
      "id": "fact-extra-050",
      "text": "There are 'lakes' on the ocean floor. Extra-salty brine is so dense that it pools beneath ordinary seawater, with a visible boundary between the two.",
      "credit": "NOAA Ocean Exploration",
      "source": "https://oceanexplorer.noaa.gov/edu/materials/what-are-cold-seeps-fact-sheet.pdf"
    },
    {
      "id": "fact-extra-051",
      "text": "About 97 percent of Earth's water is in the ocean.",
      "credit": "NOAA",
      "source": "https://oceanservice.noaa.gov/facts/oceanwater.html"
    },
    {
      "id": "fact-extra-052",
      "text": "Some dung beetles steer by the Milky Way. Experiments showed that they can use its band of light to keep rolling in a straight direction.",
      "credit": "Lund University",
      "source": "https://www.lunduniversity.lu.se/article/when-dung-beetles-dance-they-photograph-firmament"
    },
    {
      "id": "fact-extra-053",
      "text": "Male seahorses carry developing young in a brood pouch and give birth.",
      "credit": "NOAA",
      "source": "https://oceanservice.noaa.gov/facts/seahorse.html"
    },
    {
      "id": "fact-extra-054",
      "text": "Antarctic icefish have no hemoglobin, the protein that makes our blood red. Oxygen travels dissolved in their blood plasma instead.",
      "credit": "British Antarctic Survey",
      "source": "https://www.bas.ac.uk/news/fish-survival-in-the-extreme-cold/"
    },
    {
      "id": "fact-extra-055",
      "text": "Ocean water absorbs red light more strongly than blue light, contributing to its blue appearance.",
      "credit": "NOAA",
      "source": "https://oceanservice.noaa.gov/facts/oceanblue.html"
    },
    {
      "id": "fact-extra-056",
      "text": "Some spiders can launch into the air using silk and electric fields—even without wind. Researchers demonstrated this by switching an electric field on and off.",
      "credit": "University of Bristol",
      "source": "https://www.bristol.ac.uk/news/2018/july/spiders-electric-fields-.html"
    },
    {
      "id": "fact-extra-057",
      "text": "The General Sherman giant sequoia is the world's largest living tree by trunk volume.",
      "credit": "National Park Service",
      "source": "https://www.nps.gov/seki/learn/nature/sherman.htm"
    },
    {
      "id": "fact-extra-058",
      "text": "In a group of just 23 people, the chance that at least two share a birthday is over 50 percent—assuming independent birthdays equally likely across 365 days.",
      "credit": "Wolfram MathWorld",
      "source": "https://mathworld.wolfram.com/BirthdayProblem.html"
    },
    {
      "id": "fact-extra-059",
      "text": "The decimal 0.999... with nines continuing forever is exactly equal to 1, not just very close to it. They are two ways to write the same real number.",
      "credit": "Harvey Mudd College",
      "source": "https://math.hmc.edu/funfacts/why-does-0-999-1/"
    },
    {
      "id": "fact-extra-060",
      "text": "There are just as many positive even numbers as positive whole numbers, in the sense of infinity: pair 1 with 2, 2 with 4, 3 with 6, and so on forever.",
      "credit": "Wolfram MathWorld",
      "source": "https://mathworld.wolfram.com/CountablyInfinite.html"
    },
    {
      "id": "fact-extra-061",
      "text": "A googol is 1 followed by 100 zeroes.",
      "credit": "Wolfram MathWorld",
      "source": "https://mathworld.wolfram.com/Googol.html"
    },
    {
      "id": "fact-extra-062",
      "text": "There are exactly five convex regular polyhedra, known as the Platonic solids.",
      "credit": "Wolfram MathWorld",
      "source": "https://mathworld.wolfram.com/PlatonicSolid.html"
    },
    {
      "id": "fact-extra-063",
      "text": "A Möbius strip has one side and one boundary edge.",
      "credit": "Wolfram MathWorld",
      "source": "https://mathworld.wolfram.com/MoebiusStrip.html"
    },
    {
      "id": "fact-extra-064",
      "text": "A standard chessboard contains 64 small squares, but 204 squares when you count all sizes aligned with its grid.",
      "credit": "Wolfram MathWorld",
      "source": "https://mathworld.wolfram.com/Chessboard.html"
    },
    {
      "id": "fact-extra-065",
      "text": "A 52-card deck has about 8 × 10^67 possible orders. The count is 52 factorial: 52 × 51 × 50 × ... × 1.",
      "credit": "Plus, University of Cambridge",
      "source": "https://plus.maths.org/mathematics-shuffling"
    },
    {
      "id": "fact-extra-066",
      "text": "Multiply 142857 by 2, 3, 4, 5, or 6 and you get the same six digits in a rotated order. This makes 142857 a cyclic number.",
      "credit": "Wolfram MathWorld",
      "source": "https://mathworld.wolfram.com/CyclicNumber.html"
    },
    {
      "id": "fact-extra-067",
      "text": "A triangle drawn on a sphere can have three right angles: join the North Pole to two points 90 degrees apart on the equator, then connect those points along the equator.",
      "credit": "Wolfram MathWorld",
      "source": "https://mathworld.wolfram.com/SphericalTriangle.html"
    },
    {
      "id": "fact-extra-068",
      "text": "Bamboo is a member of the grass family.",
      "credit": "Royal Botanic Gardens, Kew",
      "source": "https://www.kew.org/read-and-watch/bamboo-kew-pandas"
    },
    {
      "id": "fact-extra-069",
      "text": "Vanilla flavoring comes from the pods of an orchid.",
      "credit": "Royal Botanic Gardens, Kew",
      "source": "https://www.kew.org/read-and-watch/vanilla-digitisation"
    },
    {
      "id": "fact-extra-070",
      "text": "A pineapple forms when fruits from many separate flowers fuse together.",
      "credit": "Royal Botanic Gardens, Kew",
      "source": "https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A12322-2/general-information"
    },
    {
      "id": "fact-extra-071",
      "text": "Botanically, a banana is a berry.",
      "credit": "McGill University, Office for Science and Society",
      "source": "https://www.mcgill.ca/oss/article/did-you-know/bananas-are-berries-raspberries-are-not"
    },
    {
      "id": "fact-extra-072",
      "text": "A raspberry is made of many tiny fruit units, rather than being a true botanical berry.",
      "credit": "McGill University, Office for Science and Society",
      "source": "https://www.mcgill.ca/oss/article/did-you-know/bananas-are-berries-raspberries-are-not"
    },
    {
      "id": "fact-extra-073",
      "text": "Skunk cabbage makes its own heat as it flowers in early spring. It can warm itself enough to melt snow around it.",
      "credit": "Cornell University",
      "source": "https://gardening.cornell.edu/homegardening/scene9e3b.html"
    },
    {
      "id": "fact-extra-074",
      "text": "A Venus flytrap usually waits for two touches to its trigger hairs within about 20 seconds before snapping shut, reducing false alarms.",
      "credit": "Royal Botanic Gardens, Kew",
      "source": "https://www.kew.org/read-and-watch/venus-flytrap-creepy-carnivorous-plant"
    },
    {
      "id": "fact-extra-075",
      "text": "Antarctica is a desert because it receives so little precipitation.",
      "credit": "British Antarctic Survey",
      "source": "https://www.bas.ac.uk/about/education-and-schools/antarctic-factsheet/"
    },
    {
      "id": "fact-extra-076",
      "text": "Crows can recognize individual human faces and remember whether those people seem threatening or helpful. Researchers tested this using masks.",
      "credit": "University of Washington",
      "source": "https://www.washington.edu/news/2012/09/10/crows-react-to-threats-in-human-like-way/"
    },
    {
      "id": "fact-extra-077",
      "text": "Snow looks white even though the ice it is made of is clear or translucent. Its many crystal surfaces scatter the colors of light together.",
      "credit": "Met Office",
      "source": "https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/snow/snowflake"
    },
    {
      "id": "fact-extra-078",
      "text": "A rainbow is part of a circle; the ground often hides the lower portion.",
      "credit": "National Weather Service",
      "source": "https://www.weather.gov/fgz/Rainbow"
    },
    {
      "id": "fact-extra-079",
      "text": "In a double rainbow, the outer bow has its colors in the reverse order. Its light has reflected twice inside the raindrops.",
      "credit": "Met Office",
      "source": "https://weather.metoffice.gov.uk/learn-about/weather/optical-effects/rainbows"
    },
    {
      "id": "fact-extra-080",
      "text": "Sea otters have pockets of loose skin under their forearms. They use them to stash food and the rocks they use to crack open shellfish.",
      "credit": "NOAA",
      "source": "https://oceantoday.noaa.gov/seaotteranatomy/"
    },
    {
      "id": "fact-extra-081",
      "text": "The computer running the first Web server carried a handwritten warning: 'This machine is a server. DO NOT POWER IT DOWN!!'",
      "credit": "CERN",
      "source": "https://home.cern/science/computing/the-birth-of-the-web/short-history-web/"
    },
    {
      "id": "fact-extra-082",
      "text": "Louis Braille developed the first version of his tactile reading and writing system by age 15. He later adapted it for music and mathematics.",
      "credit": "Library of Congress",
      "source": "https://www.loc.gov/exhibits/louis-braille/overview.html"
    },
    {
      "id": "fact-extra-083",
      "text": "The Rosetta Stone records a decree in three scripts: hieroglyphic, Demotic, and Greek.",
      "credit": "British Museum",
      "source": "https://www.britishmuseum.org/sites/default/files/2024-06/Museum_explorers_Ancient_Egypt.pdf"
    },
    {
      "id": "fact-extra-084",
      "text": "Marie Curie won Nobel Prizes in two different sciences: physics and chemistry.",
      "credit": "Smithsonian Institution Archives",
      "source": "https://siarchives.si.edu/collections/siris_arc_296535"
    },
    {
      "id": "fact-extra-085",
      "text": "The Wright brothers' first successful powered flight in 1903 lasted just 12 seconds.",
      "credit": "NASA",
      "source": "https://www.nasa.gov/history/120-years-ago-the-first-powered-flight-at-kitty-hawk/"
    },
    {
      "id": "fact-extra-086",
      "text": "Apollo's guidance computer stored its fixed programs in 'core rope' memory: information was built into patterns of wires woven through or around tiny magnetic cores.",
      "credit": "MIT Instrumentation Laboratory",
      "source": "https://web.mit.edu/digitalapollo/Documents/Chapter6/mitsrolevoliii.pdf"
    },
    {
      "id": "fact-extra-087",
      "text": "Jacquard looms used punched cards to control woven patterns, inspiring later ideas in computing.",
      "credit": "National Museums Scotland",
      "source": "https://www.nms.ac.uk/discover-catalogue/the-jacquard-loom-innovation-in-textiles-and-computing"
    },
    {
      "id": "fact-extra-088",
      "text": "'Sea butterflies' are actually tiny sea snails. Instead of crawling along the bottom, they swim by flapping winglike parts of their foot.",
      "credit": "Smithsonian Ocean",
      "source": "https://ocean.si.edu/ocean-life/invertebrates/pair-sea-butterflies"
    }
  ]
}))window.TTT_DAILY_CONTENT[kind].push(...entries);
window.tttPlaylistControls=function(previous,shuffle,next){
  const svg=path=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
  previous.innerHTML=svg('<path d="M6 5v14M19 5 8 12l11 7z"/>');
  next.innerHTML=svg('<path d="M18 5v14M5 5l11 7-11 7z"/>');
  shuffle.innerHTML=svg('<path d="M3 6h3c5 0 7 12 12 12h3m-4-4 4 4-4 4M3 18h3c2 0 4-3 6-6s4-6 6-6h3m-4-4 4 4-4 4"/>');
  for(const [button,label] of [[previous,'Previous'],[shuffle,'Shuffle'],[next,'Next']]){button.type='button';button.title=label;button.setAttribute('aria-label',label);}
};

window.initDailyTools=function(dock){
  const states={},key='ttt-daily-content-state',today=()=>new Date().toLocaleDateString('en-CA');
  try{Object.assign(states,JSON.parse(localStorage.getItem(key)||'{}'));}catch(_){}
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(states));}catch(_){}};
  for(const tool of TTT_DAILY_TOOLS){
    const panel=document.createElement('section');panel.className='tool-card daily-content-tool';panel.id=tool.panel;
    panel.innerHTML='<header><h2></h2><button id="hide'+tool.panel+'" hidden>Hide</button></header><div class="tool-body"><div class="daily-content-copy"><p class="daily-content-text" aria-live="polite"></p><p class="daily-content-answer" hidden></p></div><div class="daily-answer-slot"><button class="btn daily-answer-toggle" hidden>Reveal answer</button></div><p class="daily-content-credit"></p><div class="community-question-actions"><button class="btn" data-daily-previous></button><button class="btn" data-daily-shuffle aria-pressed="false"></button><button class="btn" data-daily-next></button></div></div>';
    panel.querySelector('h2').textContent=tool.title;dock.append(panel);
    const previous=panel.querySelector('[data-daily-previous]'),shuffle=panel.querySelector('[data-daily-shuffle]'),next=panel.querySelector('[data-daily-next]'),answer=panel.querySelector('.daily-content-answer'),reveal=panel.querySelector('.daily-answer-toggle'),credit=panel.querySelector('.daily-content-credit');
    tttPlaylistControls(previous,shuffle,next);
    const raw=states[tool.key],state=states[tool.key]={id:typeof raw?.id==='string'?raw.id:'',date:raw?.date,shuffle:raw?.shuffle===true,history:Array.isArray(raw?.history)?raw.history.filter(id=>typeof id==='string').slice(-100):[]};
    const entries=()=>tttToolPreferences.daily(tool.key);
    function draw(){
      const all=entries();let current=all.find(i=>i.id===state.id);
      if(!current){current=all[0];state.id=current?.id||'';}
      panel.querySelector('.daily-content-text').textContent=current?.text||'No entries selected. Open settings to choose or add some.';
      answer.textContent=current?.answer||'';answer.hidden=true;reveal.hidden=!current?.answer;reveal.textContent='Reveal answer';reveal.setAttribute('aria-expanded','false');credit.replaceChildren();
      if(current?.credit){if(current.source){const link=document.createElement('a');link.href=current.source;link.target='_blank';link.rel='noopener noreferrer';link.textContent=current.credit;credit.append(link);}else credit.textContent=current.credit;}
      previous.disabled=!state.history.some(id=>all.some(i=>i.id===id));next.disabled=all.length<2;shuffle.disabled=!all.length;shuffle.setAttribute('aria-pressed',String(state.shuffle));save();
    }
    function advance(){const all=entries();if(!all.length)return draw();if(state.id)state.history.push(state.id);state.history=state.history.slice(-100);const index=all.findIndex(i=>i.id===state.id);let nextIndex=(index+1)%all.length;if(state.shuffle&&all.length>1){const choices=all.filter(i=>i.id!==state.id);nextIndex=all.indexOf(choices[Math.floor(Math.random()*choices.length)]);}state.id=all[nextIndex].id;state.date=today();draw();}
    next.onclick=advance;previous.onclick=()=>{const enabled=new Set(entries().map(i=>i.id));while(state.history.length){const id=state.history.pop();if(enabled.has(id)){state.id=id;break;}}state.date=today();draw();};shuffle.onclick=()=>{state.shuffle=!state.shuffle;draw();};reveal.onclick=()=>{answer.hidden=!answer.hidden;reveal.textContent=answer.hidden?'Reveal answer':'Hide answer';reveal.setAttribute('aria-expanded',String(!answer.hidden));};
    function daily(){if(state.date!==today()){const all=entries(),d=new Date();state.id=all[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%Math.max(1,all.length)]?.id||'';state.date=today();state.history=[];}draw();}
    daily();window.addEventListener('ttt-tool-settings-changed',draw);window.addEventListener('focus',daily);
  }
};

window.initDailyToolSettings=function(dialog,shortcut){
  const prefs=tttToolPreferences;
  for(const tool of TTT_DAILY_TOOLS){
    const panel=document.createElement('div');
    panel.innerHTML='<p>Select entries to include, or add your own. Save Settings keeps your choices in this browser and cookies.</p><label>Find an entry <input type="search" data-daily-search></label><p data-daily-count role="status"></p><div class="question-selection-actions"><button class="btn" data-daily-all>Select all</button><button class="btn" data-daily-none>Deselect all</button></div><div data-daily-choices></div><form><label>Your entry <textarea data-settings-custom-input rows="3" maxlength="500" required></textarea></label><button class="btn" type="submit">Add entry</button><p>Up to 50 custom entries. Include the author when adding a quote.</p></form>';
    dialog.tttAddTab(tool.key,tool.tab,panel);shortcut(tool.panel,tool.key,tool.title+' settings');
    const search=panel.querySelector('[data-daily-search]'),choices=panel.querySelector('[data-daily-choices]'),input=panel.querySelector('textarea');input.id=tool.key+'CustomText';
    const all=()=>[...TTT_DAILY_CONTENT[tool.key],...prefs.get().dailyCustom[tool.key]];
    function update(disabled,custom){const p=prefs.get();prefs.set({dailyDisabled:{...p.dailyDisabled,[tool.key]:disabled},dailyCustom:{...p.dailyCustom,[tool.key]:custom??p.dailyCustom[tool.key]}});}
    function draw(){
      const p=prefs.get(),active=document.activeElement,id=active?.dataset.dailyEnabled,items=all(),query=search.value.toLowerCase();
      panel.querySelector('[data-daily-count]').textContent=prefs.daily(tool.key,true).length+' of '+items.length+' entries enabled';choices.replaceChildren();
      for(const item of items.filter(i=>[i.text,i.answer,i.credit].join(' ').toLowerCase().includes(query))){
        const row=document.createElement('div');row.className='question-setting-row';const label=document.createElement('label'),box=document.createElement('input');box.type='checkbox';box.dataset.dailyEnabled=item.id;box.checked=!p.dailyDisabled[tool.key].includes(item.id);label.append(box,document.createTextNode(item.text+(item.answer?' '+item.answer:'')+(item.credit?' \u2014 '+item.credit:'')));row.append(label);
        box.onchange=()=>{const disabled=new Set(prefs.get().dailyDisabled[tool.key]);box.checked?disabled.delete(item.id):disabled.add(item.id);update([...disabled]);};
        if(item.id.startsWith('custom-daily-')){const remove=document.createElement('button');remove.type='button';remove.className='btn compact';remove.textContent='Delete';remove.setAttribute('aria-label','Delete custom entry: '+item.text);remove.onclick=()=>update(prefs.get().dailyDisabled[tool.key].filter(id=>id!==item.id),prefs.get().dailyCustom[tool.key].filter(i=>i.id!==item.id));row.append(remove);}
        choices.append(row);
      }
      if(id&&panel.contains(active))choices.querySelector('[data-daily-enabled="'+CSS.escape(id)+'"]')?.focus();
    }
    search.oninput=draw;panel.querySelector('[data-daily-all]').onclick=()=>update([]);panel.querySelector('[data-daily-none]').onclick=()=>update(all().map(i=>i.id));
    panel.querySelector('form').onsubmit=e=>{e.preventDefault();const text=input.value.trim(),p=prefs.get();if(!text)return;if(p.dailyCustom[tool.key].length>=50){input.setCustomValidity('You can save up to 50 custom entries.');input.reportValidity();return;}input.setCustomValidity('');update(p.dailyDisabled[tool.key],[...p.dailyCustom[tool.key],{id:'custom-daily-'+crypto.randomUUID(),text}]);input.value='';};input.oninput=()=>input.setCustomValidity('');
    window.addEventListener('ttt-tool-settings-changed',draw);draw();
  }
};
