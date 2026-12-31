// Build demo/seed.js for the Vesparia demo. This is a development tool.
// Run: node demo/tools/build-seed.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'demo/tools/seed-manifest.json'), 'utf8'));

const PROFILES = {
  alex: {
    name: 'Alex', handle: 'alex', bio: 'Looking for quieter corners of the internet.',
    joined: 'March 2024', avatar: null, kind: 'me', reach: 34,
    texts: [
      'Trying to make the quiet parts of the interface feel intentional instead of empty.',
      'Walked home the long way. Saw a cat, a good door, and a sunset.',
      'Trying this out. Quiet feed, no videos, just words and the occasional photo.'
    ]
  },
  andrei: {
    name: 'Andrei Popescu', handle: 'andrei.p', bio: 'Photographs, city light, long walks.',
    joined: 'January 2022', avatar: '0018', kind: 'photo', reach: 104,
    texts: ['The city is a different colour at six.']
  },
  ioana: {
    name: 'Ioana Mureșan', handle: 'ioanam', bio: 'Hills, weather, film. Usually outside.',
    joined: 'May 2022', avatar: '0057', kind: 'photo', reach: 92,
    texts: ['The ridge was worth the cold.']
  },
  mihai: {
    name: 'Mihai Dobre', handle: 'mihaidobre', bio: 'Bread, markets, early mornings.',
    joined: 'June 2023', avatar: '0074', kind: 'photo', reach: 63,
    texts: [
      'The starter is alive and slightly dramatic.',
      'Too many plums. Jam it is.',
      'Sunday bread, cooling by the window.'
    ]
  },
  sorina: {
    name: 'Sorina Pavel', handle: 'sorinapavel', bio: 'Interiors, light, quiet rooms.',
    joined: 'October 2021', avatar: '0040', kind: 'photo', reach: 58,
    texts: [
      'A room is mostly light.',
      'The chair is wrong. The light is right.',
      'Measuring twice, painting once.'
    ]
  },
  vlad: {
    name: 'Vlad Constantin', handle: 'vladc', bio: 'Film, street, waiting.',
    joined: 'February 2022', avatar: '0152', kind: 'photo', reach: 51,
    texts: [
      'Waited twenty minutes for a bus and got the frame.',
      'The lab smells like the past.',
      'One roll, two keepers.'
    ]
  },
  elena: {
    name: 'Elena Ionescu', handle: 'elenaionescu', bio: 'Bookseller. Slow reader.',
    joined: 'November 2021', avatar: '0173', kind: 'text', reach: 47,
    texts: [
      'A customer asked for a book by mood. We found it.',
      'The best shelf is the one you keep rearranging.',
      'Reading outside until the light goes.',
      'A book returned with a note inside. Page 84, if you get here.',
      'Recommending by mood, not genre. It works more often than it should.',
      'The shop was empty except for the radiator and me.',
      'Everything is a draft. The shelf, the week, the sentence.'
    ]
  },
  raluca: {
    name: 'Raluca Stan', handle: 'ralucastan', bio: 'Radio producer. Always listening.',
    joined: 'April 2022', avatar: '0177', kind: 'text', reach: 44,
    texts: [
      'The best interview was twenty minutes of silence and one good question.',
      'Editing audio is mostly deciding what to leave out.',
      'A good pause is not empty.',
      'Recorded the market at six. The fishmonger has better rhythm than most drummers.',
      'The interview went quiet for eleven seconds. Kept all of it.',
      'A voice is a room you can hear.',
      'The tape is not the story. The cut is.'
    ]
  },
  catalin: {
    name: 'Cătălin Marin', handle: 'catalinmarin', bio: 'Software, slow tools, too much coffee.',
    joined: 'August 2023', avatar: '0184', kind: 'text', reach: 39,
    texts: [
      'Deleted 400 lines today. The feature still works.',
      'The fastest loading state is the one you designed out.',
      'Shipping is a feature. So is stopping.',
      'A demo is a promise. Keep it on the slow laptop too.',
      'One button, one sentence, no guessing.',
      'The bug was a missing await. It is always a missing await.',
      'Spent an hour on a margin. Worth it.'
    ]
  },
  tudor: {
    name: 'Tudor Sava', handle: 'tudorsava', bio: 'Essays, libraries, marginalia.',
    joined: 'March 2021', avatar: '0036', kind: 'text', reach: 36,
    texts: [
      'A margin is a conversation with the book.',
      'The library was warm and almost empty.',
      'Found a catalog card from 1978: ask again in spring. I am asking.',
      'The essay is mostly the part I cut.',
      'Old paper has a sound when you turn it.',
      'A pencil is still the best editing tool.',
      'The footnote was better than the chapter.'
    ]
  },
  kenji: {
    name: 'Kenji Watanabe', handle: 'kenji.w', bio: 'Retired teacher. Film and patience.',
    joined: 'April 2020', avatar: '0004', kind: 'text', reach: 55,
    texts: [
      'The last frame is always the one you forget you took.',
      'Grain, dust, light leaks. The imperfections are honest.',
      'A student asked why the sky is grey in old photos. We talked for an hour.',
      'Waiting is part of the exposure.',
      'The school darkroom still smells the same.',
      'A camera is a reason to walk slower.',
      'The roll ran out. We kept walking.'
    ]
  },
  teodora: {
    name: 'Teodora Varga', handle: 'teo.varga', bio: 'Trains, maps, new cities.',
    joined: 'July 2023', avatar: '0083', kind: 'mixed', reach: 46,
    texts: ['Three trains, one missed connection, a good day.']
  },
  bianca: {
    name: 'Bianca Șerban', handle: 'biancas', bio: 'Plants, tea, small rooms.',
    joined: 'February 2023', avatar: '0118', kind: 'mixed', reach: 31,
    texts: ['Repotted everything. My hands smell like soil.']
  },
  daria: {
    name: 'Daria Moldovan', handle: 'dariam', bio: 'Ceramics, hands, kiln.',
    joined: 'September 2022', avatar: '0112', kind: 'mixed', reach: 35,
    texts: ['The kiln was kind this week.']
  },
  ana: {
    name: 'Ana Petrescu', handle: 'anapet', bio: 'Music, field recordings, late buses.',
    joined: 'December 2022', avatar: '0157', kind: 'mixed', reach: 40,
    texts: ['Recorded the market at six. The rhythm is everywhere.']
  },
  mirela: {
    name: 'Mirela Pop', handle: 'mirelapop', bio: 'Food, markets, feeding people.',
    joined: 'October 2023', avatar: '0189', kind: 'mixed', reach: 29,
    texts: ['The market had the first good tomatoes.']
  },
  radu: {
    name: 'Radu Ionescu', handle: 'radui', bio: 'Cycling, maps, hills.',
    joined: 'May 2021', avatar: '0048', kind: 'mixed', reach: 33,
    texts: ['The hill route is clear. Legs disagree.']
  },
  dan: {
    name: 'Dan Voicu', handle: 'danvoicu', bio: 'Architecture, concrete, shade.',
    joined: 'January 2023', avatar: '0107', kind: 'mixed', reach: 27,
    texts: ['Shade is infrastructure.']
  },
  paul: {
    name: 'Paul Enache', handle: 'paule', bio: 'Woodwork, old tools.',
    joined: 'June 2021', avatar: '0210', kind: 'mixed', reach: 24,
    texts: ['A shelf from a fallen branch. Three books and a lot of pride.']
  },
  rares: {
    name: 'Rareș Popa', handle: 'rares', bio: 'Student, coffee, too many tabs.',
    joined: 'October 2024', avatar: '0087', kind: 'mixed', reach: 18,
    texts: ['Two tabs left. Maybe.']
  },
  dragos: {
    name: 'Dragoș Ilie', handle: 'dragos', bio: 'Radio, sound, the city at night.',
    joined: 'February 2024', avatar: '0162', kind: 'mixed', reach: 22,
    texts: ['The city sounds different after rain.', 'A good night is mostly the walk home.']
  },
  sorin: {
    name: 'Sorin Bălan', handle: 'sorinb', bio: 'Bookshop, poetry, rain.',
    joined: 'November 2022', avatar: '0050', kind: 'mixed', reach: 26,
    texts: ['Poetry section reorganized by mood.', 'Rain, a chair, a book.']
  },
  sasha: {
    name: 'Sasha Luca', handle: 'sasha', bio: 'Design, type, in-between.',
    joined: 'August 2022', avatar: '0181', kind: 'mixed', reach: 38,
    texts: ['The space between two letters is doing the work.']
  },
  nico: {
    name: 'Nico Ardelean', handle: 'nico', bio: 'Sound, clubs, mornings after.',
    joined: 'March 2023', avatar: '0205', kind: 'mixed', reach: 21,
    texts: ['A club is just a room with better bass.']
  },
  luca: {
    name: 'Luca Munteanu', handle: 'luca', bio: 'Film, photos, quiet.',
    joined: 'July 2024', avatar: '0024', kind: 'mixed', reach: 19,
    texts: ['Quiet film, loud city.']
  },
  priya: {
    name: 'Priya Nair', handle: 'priyanair', bio: 'Product designer. Trains, rain, margins.',
    joined: 'April 2024', avatar: '0001', kind: 'mixed', reach: 42,
    texts: ['One button, one sentence, no guessing.']
  },
  yuki: {
    name: 'Yuki Sato', handle: 'yukisato', bio: 'Illustrator. Ink, paper, small observations.',
    joined: 'March 2024', avatar: '0051', kind: 'mixed', reach: 37,
    texts: ['A small drawing of the window.']
  },
  amara: {
    name: 'Amara Okafor', handle: 'amara', bio: 'Radio producer. Field recordings and late buses.',
    joined: 'January 2024', avatar: '0013', kind: 'mixed', reach: 41,
    texts: ['The interview was eleven seconds of silence.']
  },
  aylin: {
    name: 'Aylin Demir', handle: 'aylin', bio: 'Designer. Margins, tea, good light.',
    joined: 'September 2023', avatar: '0009', kind: 'mixed', reach: 44,
    texts: ['Margins are not empty.']
  },
  rosa: {
    name: 'Rosa Quispe', handle: 'rosaq', bio: 'Archivist. Old buildings, newer questions.',
    joined: 'October 2023', avatar: '0037', kind: 'mixed', reach: 32,
    texts: ['The old map had a courtyard nobody uses.']
  },
  arjun: {
    name: 'Arjun Mehta', handle: 'arjun', bio: 'Data journalist. Maps and public records.',
    joined: 'February 2024', avatar: '0028', kind: 'mixed', reach: 28,
    texts: ['Public records are a kind of memory.']
  },
  brian: {
    name: 'Brian Otieno', handle: 'brian', bio: 'Music producer. Drums, field recordings, late buses.',
    joined: 'June 2023', avatar: '0016', kind: 'mixed', reach: 34,
    texts: ['The last bus recording is up.']
  },
  rashid: {
    name: 'Rashid Al-Balushi', handle: 'rashid', bio: 'Architect. Courtyards, shade, stone.',
    joined: 'December 2023', avatar: '0119', kind: 'mixed', reach: 30,
    texts: ['A courtyard is a room without a roof.']
  },
  darnell: {
    name: 'Darnell Brooks', handle: 'darnell', bio: 'Photographer. Portraits, light, patience.',
    joined: 'May 2023', avatar: '0138', kind: 'mixed', reach: 45,
    texts: ['The light was enough.']
  },
  mara: {
    name: 'Mara Voss', handle: 'maravoss', bio: 'Private. Reading more than posting.',
    joined: 'Unknown', avatar: null, kind: 'quiet', reach: 3, texts: ['Reading.']
  },
  stefan: {
    name: 'Ștefan Barbu', handle: 'stefanb', bio: 'Offline mostly.',
    joined: 'Unknown', avatar: null, kind: 'quiet', reach: 2, texts: ['Still here.']
  },
  irina: {
    name: 'Irina Toma', handle: 'irinatoma', bio: 'Here to read.',
    joined: 'Unknown', avatar: null, kind: 'quiet', reach: 4, texts: ['A quiet week.']
  },
  viktor: {
    name: 'Viktor Nagy', handle: 'viktor', bio: 'Seldom posts.',
    joined: 'Unknown', avatar: null, kind: 'quiet', reach: 2, texts: ['Winter.']
  },
  lena: {
    name: 'Lena Fodor', handle: 'lenaf', bio: 'Small account.',
    joined: 'Unknown', avatar: null, kind: 'quiet', reach: 5, texts: ['Small things.']
  },
  marius: {
    name: 'Marius Țăran', handle: 'marius', bio: 'Private.',
    joined: 'Unknown', avatar: null, kind: 'quiet', reach: 2, texts: ['Private.']
  }
};

const USER_IDS = Object.keys(PROFILES).map((id) => id === 'alex' ? 'me' : id);

const CAROUSEL_CAPTIONS = [
  'Three corners of the same walk. The route stayed in my head.',
  'A whole street in four frames. I could not pick one.',
  'Five minutes of light, five frames.',
  'The same hill, four ways of looking at it.',
  'A short sequence from the coast. The wind did the rest.',
  'Market morning, in four parts.',
  'A room, its light, and the objects that stayed.',
  'Street corners I keep returning to.',
  'A travel day, one frame at a time.',
  'Small things from the garden. A study in green.'
];

const CAPTIONS = {
  city: [
    'The city is a different colour at six.',
    'Morning light on the kitchen table. Nothing else happening, which is the point.',
    'Two corners of the same city, ten minutes apart.',
    'A reading room that smells like paper and rain. I stayed until they turned the lights off.',
    'Good signage does not make you feel smart. It makes you feel like you are already where you should be.',
    'Took the long bus home to see the city slowly. Recommended.',
    'Blue hour, same street, different weather.',
    'A city is mostly transitions. The parts between places are the parts I remember.',
    'The bridge was doing all the work.',
    'An empty street is a rare kind of quiet.',
    'The old door has outlived three shops.',
    'Concrete, shade, and a bench. A complete public room.',
    'The building was ugly in a way I kept looking at.',
    'A city block can be a whole essay.',
    'Last light on the rooftops.'
  ],
  nature: [
    'Walked until the film ran out. Then walked a little more.',
    'The ridge was worth the cold.',
    'The best kind of morning has no signal.',
    'A path, a lake, and no reason to hurry.',
    'The light changed and the whole field changed with it.',
    'The forest was quieter than the city at night.',
    'A small waterfall, a long walk.',
    'The view was the reward. The climb was the receipt.',
    'The grass was taller than the fence.',
    'The hills kept going after the map stopped.',
    'A bench, a view, and twenty minutes.',
    'The sky was the colour of an old postcard.',
    'The trail was muddy and worth it.',
    'A lake with no one on it.',
    'The trees were doing the composition.'
  ],
  coast: [
    'The sea was loud enough to stop the conversation.',
    'A boat, a rock, a horizon.',
    'The coast in winter is the honest version.',
    'The tide left a clean line.',
    'The pier was empty, which was the point.',
    'Salt on the lens, a good frame.',
    'The water was doing that green thing.',
    'A beach walk with no destination.',
    'The lighthouse was smaller than I remembered.',
    'The coast road, the long way home.'
  ],
  food: [
    'The starter survived the weekend.',
    'The market had the first good tomatoes.',
    'Bread, butter, and a sharp knife. Enough.',
    'Too many plums. Jam it is.',
    'The corner piece is the reward.',
    'A table, a bowl, a quiet hour.',
    'Coffee is a small ceremony.',
    'The grapes were better than the wine.',
    'The market at six is a different city.',
    'The loaf was gone before it cooled.',
    'A recipe is a letter to the next cook.',
    'The kitchen smelled like the whole weekend.'
  ],
  interior: [
    'A room is mostly light.',
    'The chair is wrong. The light is right.',
    'A table, a window, and a reason to stay.',
    'Measuring twice, painting once.',
    'The shelf is a small argument about what matters.',
    'The room got quieter after the rug.',
    'A corner that finally makes sense.',
    'The lamp is doing the heavy lifting.',
    'An empty room is still full of decisions.',
    'The old table has a good scar.',
    'A room can be a portrait.',
    'The light moved and the room changed.'
  ],
  street: [
    'Waited twenty minutes for a bus and got the frame.',
    'The city at night is a different film.',
    'A stranger, a doorway, a reflection.',
    'One roll, two keepers.',
    'The street was empty for exactly one second.',
    'A bicycle against a wall is a whole story.',
    'The rain made the pavement useful.',
    'The shop window did the framing.',
    'The bus was late. The light was on time.',
    'A small scene I almost missed.',
    'The corner was doing the work.',
    'The city is a sequence, not a still.'
  ],
  travel: [
    'Three trains, one missed connection, a good day.',
    'The hostel window had the best view.',
    'A map, a coffee, no plan.',
    'The station clock was wrong in a charming way.',
    'A new city is mostly walking.',
    'The canal looked better in the rain.',
    'I packed too much and walked anyway.',
    'The old town was worth the climb.',
    'A ticket, a platform, a small adventure.',
    'The train was late and the light was perfect.',
    'A city is a list of corners.',
    'The view from the last stop.'
  ],
  mixed: [
    'A small scene from the walk home.',
    'The light was doing that thing again.',
    'A quiet corner, a good chair.',
    'Collected a few links on slow software and lost them immediately.',
    'The room, the window, the same chair. A whole day can be this small.',
    'Found a note in a returned book. Page 84, if you get here.',
    'A found object, a small story.',
    'The desk at three times of day.',
    'A plant, a page, a pause.',
    'The street was quieter than usual.',
    'A good door is a small gift.',
    'The kettle, the window, the rain.',
    'A detail I would have missed yesterday.',
    'The city and the room, in one frame.',
    'A small archive of the week.'
  ]
};

const COMMENT_POOL = {
  city: [
    'That light is unreal.', 'I know this corner.', 'The city looks better in your frames.',
    'That building has been there forever.', 'I walked past this last week.',
    'The best kind of quiet.', 'This is a whole mood.', 'The composition is doing the work.',
    'I miss this part of town.', 'That view never gets old.', 'The light is perfect.',
    'Concrete and shade, yes.', 'The details are the best part.', 'I would frame this too.',
    'That street is a time machine.'
  ],
  nature: [
    'The ridge is worth it every time.', 'I can smell this photo.', 'No signal is the best signal.',
    'This is where I want to be.', 'The light on the water is perfect.', 'The trail looks muddy and great.',
    'I need this walk.', 'The quiet is visible.', 'That view is a reward.',
    'The trees are doing the work.', 'I would sit there for an hour.', 'The field looks like a painting.',
    'That path is calling me.', 'The sky is unreal.', 'A good day outside.'
  ],
  coast: [
    'The sea is the best soundtrack.', 'I want to be on that pier.', 'The water is that green?',
    'The coast in winter is the honest version.', 'This is a deep breath.', 'The horizon is perfect.',
    'I can hear this photo.', 'The empty beach is the point.', 'That boat is a whole story.',
    'Salt and light, yes.'
  ],
  food: [
    'Save me the corner piece.', 'The starter is a family member now.', 'This is the good kind of flour.',
    'I can smell the bread.', 'The market is the best part of the week.', 'That loaf looks serious.',
    'I need the recipe.', 'The plums are worth it.', 'A table and a bowl, enough.',
    'The coffee is doing the work.', 'That crust is perfect.', 'I would eat this immediately.'
  ],
  interior: [
    'The light is the whole room.', 'This is a good chair.', 'The shelf is doing a lot.',
    'I want to sit here.', 'The rug changed everything.', 'That corner is perfect.',
    'The lamp is the hero.', 'A room can be a portrait.', 'The old table has character.',
    'This is the quiet I need.', 'The window is the best part.', 'The proportions are right.'
  ],
  street: [
    'The bus was late for a reason.', 'This is a film still.', 'The reflection is perfect.',
    'I know that corner.', 'The city at night is better.', 'That bicycle is a whole story.',
    'You caught the second.', 'The pavement makes it.', 'This is why I walk.',
    'The shop window is the frame.'
  ],
  travel: [
    'The missed connection was worth it.', 'This is a good day.', 'I want to take this train.',
    'The hostel window wins.', 'A map and no plan, perfect.', 'The old town is worth the climb.',
    'The canal in rain is better.', 'I packed too much too.', 'This is a postcard.',
    'The last stop is the best one.'
  ],
  mixed: [
    'A small scene, a big feeling.', 'The light again.', 'This is the good kind of quiet.',
    'I would have missed this.', 'The detail is the story.', 'A good door, yes.',
    'The kettle and the rain.', 'This is a whole week.', 'The room, the window, the pause.',
    'I love a found object.', 'The small archive grows.', 'This is why I follow you.',
    'The quiet parts are the best parts.', 'A perfect corner.', 'This made my day quieter.'
  ],
  generic: [
    'This is lovely.', 'A good one.', 'I needed this today.', 'The light is perfect.',
    'This stays with me.', 'Small and exact.', 'Yes, this.', 'A quiet win.',
    'I keep coming back to this.', 'The best kind of post.', 'This is why I am here.',
    'A small thing, done well.', 'I felt this.', 'The details are everything.',
    'This is the mood.'
  ]
};

const CHATS = [
  {
    id: 'ch01', userId: 'andrei', target: 70, unread: 0,
    replies: ['The east side works. I will bring the 35mm.', 'Six is better for the light.', 'I will send the pin tonight.'],
    lines: [
      ['them', 'Are we still doing the photo walk on Saturday?'],
      ['me', 'Yes. I was thinking the old market first, then the bridge.'],
      ['them', 'The market is good before eight. After that the light gets flat.'],
      ['me', 'Eight is early but the market is worth it.'],
      ['them', 'I walked it yesterday. The fish hall has a new roof and the light comes in from the north side.'],
      ['me', 'That sounds like a completely different room.'],
      ['them', 'It is. The old roof was dark. Now the whole floor is silver.'],
      ['me', 'I will bring the 35mm and the small tripod.'],
      ['them', 'Bring the 50 too. The bridge is long and the compression helps.'],
      ['me', 'You are going to make me carry both.'],
      ['them', 'I will carry the coffee.'],
      ['me', 'Deal.'],
      ['them', 'One more thing: the north entrance is closed for repairs. Use the side door by the flower stalls.'],
      ['me', 'Noted. What time do you want to meet?'],
      ['them', 'Seven forty at the flower stalls. We can be inside before the crowd.'],
      ['me', 'I will be there.'],
      ['them', 'Weather says clear until noon. Then rain.'],
      ['me', 'Then we should finish at the bridge before the rain.'],
      ['them', 'Exactly. The bridge in rain is a different series.'],
      ['me', 'Let us save that for another day.'],
      ['them', 'Agreed. I want the clean version first.'],
      ['me', 'Do you want to get breakfast after?'],
      ['them', 'The place on the corner does a good omelette. It is not fancy.'],
      ['me', 'That is the best kind.'],
      ['them', 'I will send you the route tonight. It is about four kilometres.'],
      ['me', 'Perfect. I need the walk.'],
      ['them', 'Bring a jacket. The bridge is windy even when it is warm.'],
      ['me', 'I remember.'],
      ['them', 'Also, the lab has my last roll ready. I will bring the contact sheet.'],
      ['me', 'I want to see the market frames.'],
      ['them', 'The one with the fish crates is the keeper. I think.'],
      ['me', 'You always say that before you change your mind.'],
      ['them', 'This time I mean it.'],
      ['me', 'Sure.'],
      ['them', 'I will bring the small notebook too. The route notes are a mess.'],
      ['me', 'A mess is a map with personality.'],
      ['them', 'That is the nicest thing anyone has said about my handwriting.'],
      ['me', 'Do not let it go to your head.'],
      ['them', 'Too late.'],
      ['me', 'See you Saturday.'],
      ['them', 'Saturday. Do not be late.'],
      ['me', 'I am never late.'],
      ['them', 'You were late in March.'],
      ['me', 'The tram was late.'],
      ['them', 'The tram is always late. That is why we walk.'],
      ['me', 'Fair.'],
      ['them', 'I am sending the pin now.'],
      ['me', 'Got it.'],
      ['them', 'The flower stalls are the ones with the yellow awning.'],
      ['me', 'I know the place.'],
      ['them', 'Good. I will get the coffee.'],
      ['me', 'Two sugars?'],
      ['them', 'One. You always forget.'],
      ['me', 'I do.'],
      ['them', 'It is fine. I will remember for both of us.'],
      ['me', 'That is the whole friendship, honestly.'],
      ['them', 'I am putting that in the notebook.'],
      ['me', 'Please do not.'],
      ['them', 'Too late.'],
      ['me', 'What if it rains early?'],
      ['them', 'Then we do the market and the cafe, and the bridge waits.'],
      ['me', 'That works.'],
      ['them', 'I will text you if the weather changes.'],
      ['me', 'I will be up.'],
      ['them', 'You are never up before eight.'],
      ['me', 'I will make an exception for the fish hall.'],
      ['them', 'The fish hall is worth it.'],
      ['me', 'See you there.'],
      ['them', 'Goodnight.'],
      ['me', 'Goodnight.']
    ],
    fillers: [['them', 'Still on for tomorrow?'], ['me', 'Yes.'], ['them', 'Good.'], ['me', 'I will charge the batteries tonight.'], ['them', 'Bring the spare.'], ['me', 'Always.']]
  },
  {
    id: 'ch02', userId: 'mihai', target: 70, unread: 4,
    replies: ['I will save you a loaf.', 'The market closes at two.', 'Bring the blue bowl.'],
    lines: [
      ['them', 'I have too many plums.'],
      ['me', 'That is not a problem. That is jam.'],
      ['them', 'I was hoping you would say that.'],
      ['me', 'How many kilos are we talking about?'],
      ['them', 'Six. Maybe seven. The tree went completely mad this year.'],
      ['me', 'Seven kilos is a small factory.'],
      ['them', 'I have jars. I have sugar. I have a free afternoon.'],
      ['me', 'I can come by after four.'],
      ['them', 'Bring the big pot. The one with the dent.'],
      ['me', 'The dent is the best part.'],
      ['them', 'The jam tastes better in it. I am sure.'],
      ['me', 'Do we have lemons?'],
      ['them', 'Two. I will get more at the market tomorrow.'],
      ['me', 'Get the good ones. Not the waxed ones.'],
      ['them', 'I know the stall. The woman with the scale.'],
      ['me', 'Exactly.'],
      ['them', 'I also have a new loaf experiment. Rye and a little honey.'],
      ['me', 'That sounds like a winter loaf.'],
      ['them', 'It is October. Close enough.'],
      ['me', 'How did the crumb come out?'],
      ['them', 'Open. Maybe too open. The honey made it soft.'],
      ['me', 'Soft is not a crime.'],
      ['them', 'I wanted a little more chew.'],
      ['me', 'Add more rye next time. And a longer cold proof.'],
      ['them', 'You are turning into a baker.'],
      ['me', 'I am turning into someone who eats bread.'],
      ['them', 'That is the first step.'],
      ['me', 'What time should I come?'],
      ['them', 'Four is good. The kitchen is already warm.'],
      ['me', 'I will bring the pot and the lemons.'],
      ['them', 'I will have the jars ready.'],
      ['me', 'Do you have enough lids?'],
      ['them', 'Probably not. We can improvise.'],
      ['me', 'Improvising jam lids is how we got the sticky shelf last year.'],
      ['them', 'The shelf has character now.'],
      ['me', 'The shelf is a hazard.'],
      ['them', 'A delicious hazard.'],
      ['me', 'Fine. I will bring extra lids.'],
      ['them', 'You are a good friend.'],
      ['me', 'I am a friend who does not want plum juice on the floor.'],
      ['them', 'Fair.'],
      ['me', 'What about the market on Sunday?'],
      ['them', 'I am going early. The tomato man has the last of the good ones.'],
      ['me', 'What time?'],
      ['them', 'Seven. Before the crowd.'],
      ['me', 'That is two early mornings in a row.'],
      ['them', 'You will survive.'],
      ['me', 'I will need coffee.'],
      ['them', 'The stall by the entrance does a decent one.'],
      ['me', 'Decent is enough before eight.'],
      ['them', 'Bring a bag. The tomatoes are heavy.'],
      ['me', 'How heavy?'],
      ['them', 'You will see.'],
      ['me', 'That is not an answer.'],
      ['them', 'It is the honest one.'],
      ['me', 'I will bring the big bag.'],
      ['them', 'Good. And the blue bowl for the jam.'],
      ['me', 'The blue bowl is at the studio.'],
      ['them', 'Bring it. It is the right size.'],
      ['me', 'You have a bowl obsession.'],
      ['them', 'I have a good bowl. There is a difference.'],
      ['me', 'I will bring it.'],
      ['them', 'See you at four.'],
      ['me', 'I will be there.'],
      ['them', 'Do not eat lunch.'],
      ['me', 'Why?'],
      ['them', 'I made too much soup.'],
      ['me', 'Of course you did.'],
      ['them', 'It is a good soup.'],
      ['me', 'I am on my way.'],
      ['them', 'The door is open.'],
      ['me', 'Coming in.']
    ],
    fillers: [['them', 'Did you find the lemons?'], ['me', 'Yes.'], ['them', 'Good.'], ['me', 'The pot is in the hall.'], ['them', 'Perfect.'], ['me', 'I can smell the bread from here.']]
  },
  {
    id: 'ch03', userId: 'ioana', target: 38, unread: 0,
    replies: ['The ridge is clear. Bring a jacket.', 'Seven at the trailhead.', 'I will send the route.'],
    lines: [
      ['them', 'The ridge is clear on Saturday.'],
      ['me', 'How clear?'],
      ['them', 'No rain until four. Maybe.'],
      ['me', 'That is a strong maybe.'],
      ['them', 'It is the mountains.'],
      ['me', 'What time?'],
      ['them', 'Seven at the trailhead.'],
      ['me', 'That is early.'],
      ['them', 'The light is worth it.'],
      ['me', 'How long is the route?'],
      ['them', 'Fourteen kilometres. Six hours with stops.'],
      ['me', 'That is a proper walk.'],
      ['them', 'Bring water. The spring is dry.'],
      ['me', 'Noted.'],
      ['them', 'And a jacket. The top is cold.'],
      ['me', 'I remember.'],
      ['them', 'Do you have the boots?'],
      ['me', 'The good ones.'],
      ['them', 'Good. The last section is rocky.'],
      ['me', 'Are we doing the loop?'],
      ['them', 'Yes. Down by the lake.'],
      ['me', 'The lake is the best part.'],
      ['them', 'That is why I saved it for the end.'],
      ['me', 'You are a good planner.'],
      ['them', 'I am a good walker. The plan is mostly weather.'],
      ['me', 'Fair.'],
      ['them', 'I will send the route tonight.'],
      ['me', 'I will charge my headlamp.'],
      ['them', 'Good idea.'],
      ['me', 'See you Saturday.'],
      ['them', 'Saturday.'],
      ['me', 'Do not forget the map.'],
      ['them', 'The map is in the bag already.'],
      ['me', 'Of course it is.'],
      ['them', 'Bring a thermos.'],
      ['me', 'Tea?'],
      ['them', 'Tea.'],
      ['me', 'Deal.']
    ],
    fillers: [['them', 'Check the weather tonight.'], ['me', 'I will.'], ['them', 'Good.'], ['me', 'The boots are by the door.'], ['them', 'Perfect.']]
  },
  {
    id: 'ch04', userId: 'sorina', target: 38, unread: 7,
    replies: ['The light is better after four.', 'Bring the samples.', 'The chair can wait.'],
    lines: [
      ['them', 'The room is finally empty.'],
      ['me', 'How does it feel?'],
      ['them', 'Bigger. And quieter.'],
      ['me', 'The light?'],
      ['them', 'North light all afternoon. It is exactly what I wanted.'],
      ['me', 'The wall colour?'],
      ['them', 'Warm white. Not yellow.'],
      ['me', 'Good.'],
      ['them', 'The chair is still wrong.'],
      ['me', 'Which chair?'],
      ['them', 'The wooden one by the window. It is too small for the room.'],
      ['me', 'Small can be good.'],
      ['them', 'Not this small. It looks like a waiting room.'],
      ['me', 'A waiting room with good light.'],
      ['them', 'That is the problem.'],
      ['me', 'Do you want to try the other one?'],
      ['them', 'The one from the studio?'],
      ['me', 'Yes. It has more presence.'],
      ['them', 'It might be too heavy.'],
      ['me', 'Heavy is fine. The room can take it.'],
      ['them', 'I will bring it Saturday.'],
      ['me', 'I can help.'],
      ['them', 'Please.'],
      ['me', 'What about the shelf?'],
      ['them', 'The shelf stays. It is the only thing that works.'],
      ['me', 'The shelf is the anchor.'],
      ['them', 'Exactly.'],
      ['me', 'Do you need the samples?'],
      ['them', 'The paint samples?'],
      ['me', 'Yes.'],
      ['them', 'Bring the two warm ones.'],
      ['me', 'The ones from the studio?'],
      ['them', 'Yes.'],
      ['me', 'Saturday.'],
      ['them', 'Saturday.'],
      ['me', 'Do not buy another chair before then.'],
      ['them', 'I make no promises.'],
      ['me', 'Sorina.'],
      ['them', 'Fine.']
    ],
    fillers: [['them', 'The light is good today.'], ['me', 'Of course it is.'], ['them', 'Bring the samples.'], ['me', 'I will.'], ['them', 'Good.']]
  },
  {
    id: 'ch05', userId: 'elena', target: 38, unread: 0,
    replies: ['I will hold a copy.', 'The essay is the one.', 'Come by after six.'],
    lines: [
      ['them', 'I finished the essay collection.'],
      ['me', 'Which one stayed with you?'],
      ['them', 'The one about the house by the sea. Obviously.'],
      ['me', 'The last paragraph is the whole book.'],
      ['them', 'I read it three times.'],
      ['me', 'I did the same.'],
      ['them', 'The way she writes about the light in the hallway. It is almost unfair.'],
      ['me', 'It is the kind of sentence that makes you put the book down.'],
      ['them', 'I had to.'],
      ['me', 'The one about the mother is also good.'],
      ['them', 'The mother is the engine.'],
      ['me', 'Yes.'],
      ['them', 'I have a customer who would like this.'],
      ['me', 'The one who asks by mood?'],
      ['them', 'Exactly. She asked for something like a long afternoon.'],
      ['me', 'That is the perfect way to ask.'],
      ['them', 'I am holding a copy for her.'],
      ['me', 'Can you hold one for me too?'],
      ['them', 'Already did.'],
      ['me', 'You are a good bookseller.'],
      ['them', 'I am a good reader who happens to have a shop.'],
      ['me', 'Same thing.'],
      ['them', 'Not quite.'],
      ['me', 'What are you reading now?'],
      ['them', 'A book about maps that is secretly about memory.'],
      ['me', 'That sounds like your whole shelf.'],
      ['them', 'It is.'],
      ['me', 'I will come by after six.'],
      ['them', 'The kettle will be on.'],
      ['me', 'The good tea?'],
      ['them', 'The good tea.'],
      ['me', 'See you then.'],
      ['them', 'Bring the essay if you are done.'],
      ['me', 'I am not done.'],
      ['them', 'Good. Take your time.'],
      ['me', 'I will.'],
      ['them', 'That is the whole point.'],
      ['me', 'Yes.']
    ],
    fillers: [['them', 'The shop is quiet today.'], ['me', 'The best kind.'], ['them', 'Come by.'], ['me', 'After six.'], ['them', 'Good.']]
  },
  {
    id: 'ch06', userId: 'teodora', target: 38, unread: 12,
    replies: ['I missed the connection again.', 'The hostel has a window.', 'I will send the photos.'],
    lines: [
      ['them', 'I am on the train.'],
      ['me', 'Which one?'],
      ['them', 'The slow one. The one with the windows that open.'],
      ['me', 'That is the right one.'],
      ['them', 'I missed the first connection.'],
      ['me', 'Of course you did.'],
      ['them', 'The next one is in an hour.'],
      ['me', 'Coffee?'],
      ['them', 'Already. It is bad in a useful way.'],
      ['me', 'That is the station coffee.'],
      ['them', 'The station coffee is a genre.'],
      ['me', 'Where are you going?'],
      ['them', 'The old town. The one with the bridge.'],
      ['me', 'The pretty one?'],
      ['them', 'The one that looks like a postcard and smells like a river.'],
      ['me', 'That is a good description.'],
      ['them', 'I will send a photo.'],
      ['me', 'Please do.'],
      ['them', 'The hostel has a window over the square.'],
      ['me', 'That is the whole trip.'],
      ['them', 'I know.'],
      ['me', 'How long are you staying?'],
      ['them', 'Three nights. Maybe four.'],
      ['me', 'You always say that.'],
      ['them', 'The trains are a suggestion.'],
      ['me', 'The map is a suggestion.'],
      ['them', 'The map is a rumour.'],
      ['me', 'What are you seeing first?'],
      ['them', 'The market. Then the bridge. Then a nap.'],
      ['me', 'A perfect order.'],
      ['them', 'I learned from you.'],
      ['me', 'You learned the nap from me.'],
      ['them', 'The most important part.'],
      ['me', 'Send the photos.'],
      ['them', 'I will.'],
      ['me', 'And the train times.'],
      ['them', 'Those are less photogenic.'],
      ['me', 'Still useful.']
    ],
    fillers: [['them', 'The window is open.'], ['me', 'Good.'], ['them', 'The river smells like rain.'], ['me', 'Send a photo.'], ['them', 'In a minute.']]
  },
  {
    id: 'ch07', userId: 'aylin', target: 38, unread: 0,
    replies: ['The margin is the layout.', 'I will send the file.', 'One more round.'],
    lines: [
      ['them', 'The client wants the headline bigger.'],
      ['me', 'Of course they do.'],
      ['them', 'They also want more white space.'],
      ['me', 'At the same time?'],
      ['them', 'Yes.'],
      ['me', 'Classic.'],
      ['them', 'I moved the margin by eight pixels and it changed everything.'],
      ['me', 'Eight pixels is a whole argument.'],
      ['them', 'The margin is the layout.'],
      ['me', 'That is the sentence.'],
      ['them', 'I am putting it in the deck.'],
      ['me', 'They will not read it.'],
      ['them', 'I know.'],
      ['me', 'What is the real fix?'],
      ['them', 'Fewer things.'],
      ['me', 'Always.'],
      ['them', 'I cut one column and the page breathed.'],
      ['me', 'Did they notice?'],
      ['them', 'They said it felt calmer.'],
      ['me', 'So they noticed.'],
      ['them', 'They noticed the feeling, not the column.'],
      ['me', 'That is the job.'],
      ['them', 'I sent the file.'],
      ['me', 'I will look tonight.'],
      ['them', 'The type is not final.'],
      ['me', 'It never is.'],
      ['them', 'One more round.'],
      ['me', 'One more.'],
      ['them', 'Then tea.'],
      ['me', 'Then tea.'],
      ['them', 'The good place?'],
      ['me', 'The one with the windows.'],
      ['them', 'Yes.'],
      ['me', 'Six?'],
      ['them', 'Six.'],
      ['me', 'Bring the deck.'],
      ['them', 'I will bring the calm version.']
    ],
    fillers: [['them', 'Did you see the file?'], ['me', 'Not yet.'], ['them', 'No rush.'], ['me', 'Tonight.'], ['them', 'Good.']]
  },
  {
    id: 'ch08', userId: 'vlad', target: 22, unread: 0,
    replies: ['The lab has it.', 'One keeper.', 'Thursday.'],
    lines: [
      ['them', 'The roll is at the lab.'],
      ['me', 'Which one?'],
      ['them', 'The street roll.'],
      ['me', 'The one with the bus?'],
      ['them', 'Yes.'],
      ['me', 'Did you get the frame?'],
      ['them', 'One. Maybe two.'],
      ['me', 'That is a good roll.'],
      ['them', 'The light was good.'],
      ['me', 'When do you pick it up?'],
      ['them', 'Thursday.'],
      ['me', 'Send the contact sheet.'],
      ['them', 'I will.'],
      ['me', 'The lab is slow.'],
      ['them', 'The lab is patient.'],
      ['me', 'Same thing.'],
      ['them', 'Different.'],
      ['me', 'Fine.'],
      ['them', 'The corner was empty for one second.'],
      ['me', 'That is the frame.'],
      ['them', 'I hope.']
    ],
    fillers: [['them', 'Still waiting.'], ['me', 'Thursday.'], ['them', 'Yes.'], ['me', 'Send it when you have it.'], ['them', 'I will.']]
  },
  {
    id: 'ch09', userId: 'radu', target: 22, unread: 3,
    replies: ['The hill route is clear.', 'Sunday at eight.', 'I will send the map.'],
    lines: [
      ['them', 'The hill route is clear.'],
      ['me', 'Legs say no.'],
      ['them', 'The view says yes.'],
      ['me', 'The view is persuasive.'],
      ['them', 'Sunday at eight.'],
      ['me', 'That is early.'],
      ['them', 'The road is empty then.'],
      ['me', 'How long?'],
      ['them', 'Forty kilometres.'],
      ['me', 'That is a lot of yes.'],
      ['them', 'The downhill is the reward.'],
      ['me', 'The downhill is the apology.'],
      ['them', 'Same thing.'],
      ['me', 'Send the map.'],
      ['them', 'I will.'],
      ['me', 'The map lied last time.'],
      ['them', 'It apologised.'],
      ['me', 'Fine.'],
      ['them', 'Bring water.'],
      ['me', 'Always.'],
      ['them', 'Sunday.'],
      ['me', 'Sunday.']
    ],
    fillers: [['them', 'Check the tires.'], ['me', 'Tonight.'], ['them', 'Good.'], ['me', 'The map?'], ['them', 'Sent.']]
  },
  {
    id: 'ch10', userId: 'bianca', target: 22, unread: 0,
    replies: ['The cuttings are ready.', 'Bring the small pots.', 'Tea is on.'],
    lines: [
      ['them', 'The cuttings are ready.'],
      ['me', 'All of them?'],
      ['them', 'The pothos and the two small ones.'],
      ['me', 'The ones from the kitchen?'],
      ['them', 'Yes. They rooted.'],
      ['me', 'Good.'],
      ['them', 'Do you want one?'],
      ['me', 'Yes.'],
      ['them', 'Bring a pot.'],
      ['me', 'I have one.'],
      ['them', 'The small one?'],
      ['me', 'The small blue one.'],
      ['them', 'That is the right size.'],
      ['me', 'When?'],
      ['them', 'Sunday afternoon?'],
      ['me', 'Tea?'],
      ['them', 'Tea.'],
      ['me', 'I will bring the pot.'],
      ['them', 'And the plant will be happy.'],
      ['me', 'We will see.'],
      ['them', 'It will.'],
      ['me', 'Sunday.']
    ],
    fillers: [['them', 'The leaves are opening.'], ['me', 'Good.'], ['them', 'Sunday.'], ['me', 'Tea.'], ['them', 'Yes.']]
  },
  {
    id: 'ch11', userId: 'brian', target: 22, unread: 0,
    replies: ['The mix is up.', 'Headphones.', 'I will send the stems.'],
    lines: [
      ['them', 'The last bus recording is up.'],
      ['me', 'The one from the depot?'],
      ['them', 'Yes.'],
      ['me', 'How is the engine?'],
      ['them', 'In A.'],
      ['me', 'Of course it is.'],
      ['them', 'The city is the sample pack.'],
      ['me', 'That is the whole album.'],
      ['them', 'Maybe.'],
      ['me', 'The doors?'],
      ['them', 'The doors are the drums.'],
      ['me', 'Good.'],
      ['them', 'I will send the stems.'],
      ['me', 'Headphones?'],
      ['them', 'Headphones.'],
      ['me', 'The low end?'],
      ['them', 'There is low end.'],
      ['me', 'Good.'],
      ['them', 'Late night mix.'],
      ['me', 'The best kind.'],
      ['them', 'I will send it.'],
      ['me', 'I will listen.']
    ],
    fillers: [['them', 'Still mixing.'], ['me', 'Take your time.'], ['them', 'The bus is stubborn.'], ['me', 'Good.'], ['them', 'Sent.']]
  },
  {
    id: 'ch12', userId: 'catalin', target: 14, unread: 0,
    replies: ['The patch is up.', 'Try the slow laptop.', 'Roll it back if needed.'],
    lines: [
      ['them', 'The patch is up.'],
      ['me', 'Any errors?'],
      ['them', 'A warning about a warning.'],
      ['me', 'The best kind.'],
      ['them', 'Try the slow laptop.'],
      ['me', 'On it.'],
      ['them', 'I deleted the old path.'],
      ['me', 'Good.'],
      ['them', 'The tests are green.'],
      ['me', 'For now.'],
      ['them', 'For now.'],
      ['me', 'I will report back.'],
      ['them', 'Please do.']
    ],
    fillers: [['them', 'Still green?'], ['me', 'Yes.'], ['them', 'Good.'], ['me', 'Sleep.'], ['them', 'Soon.']]
  },
  {
    id: 'ch13', userId: 'raluca', target: 14, unread: 0,
    replies: ['The tape is ready.', 'I kept the silence.', 'Listen tonight.'],
    lines: [
      ['them', 'The tape is ready.'],
      ['me', 'The interview?'],
      ['them', 'Yes.'],
      ['me', 'How long?'],
      ['them', 'Twenty-two minutes.'],
      ['me', 'The silence?'],
      ['them', 'Kept it.'],
      ['me', 'Good.'],
      ['them', 'It explains more than the answer.'],
      ['me', 'That is the segment.'],
      ['them', 'I think so.'],
      ['me', 'Send it.'],
      ['them', 'Tonight.'],
      ['me', 'I will listen.']
    ],
    fillers: [['them', 'The levels are good.'], ['me', 'Good.'], ['them', 'The pause is the point.'], ['me', 'Yes.'], ['them', 'Tonight.']]
  },
  {
    id: 'ch14', userId: 'mara', target: 14, unread: 0,
    replies: ['I am still here.', 'Reading.', 'Maybe later.'],
    lines: [
      ['them', 'Are you around this week?'],
      ['me', 'Mostly.'],
      ['them', 'I am reading more than posting.'],
      ['me', 'That sounds right.'],
      ['them', 'I finished the book you mentioned.'],
      ['me', 'Which part?'],
      ['them', 'The quiet one.'],
      ['me', 'Good.'],
      ['them', 'I might come by the shop.'],
      ['me', 'I will be there.'],
      ['them', 'Maybe Thursday.'],
      ['me', 'No rush.'],
      ['them', 'Thanks.'],
      ['me', 'Of course.']
    ],
    fillers: [['them', 'Still reading.'], ['me', 'Good.'], ['them', 'Maybe later.'], ['me', 'No rush.'], ['them', 'Thanks.']]
  }
];

const CLUSTERS = {
  photo: ['andrei', 'ioana', 'vlad', 'darnell', 'rosa', 'teodora', 'yuki', 'sorina'],
  design: ['sorina', 'aylin', 'priya', 'sasha', 'nico', 'catalin', 'dan'],
  books: ['elena', 'tudor', 'sorin', 'raluca', 'kenji', 'rosa'],
  music: ['ana', 'dragos', 'brian', 'nico', 'sasha'],
  outdoors: ['ioana', 'radu', 'teodora', 'dan', 'paul'],
  food: ['mihai', 'mirela', 'bianca', 'daria']
};

const PRIMARY = {
  andrei: 'photo', ioana: 'photo', vlad: 'photo', darnell: 'photo', rosa: 'books', teodora: 'outdoors', yuki: 'photo', sorina: 'design',
  aylin: 'design', priya: 'design', sasha: 'design', nico: 'music', catalin: 'design', dan: 'outdoors',
  elena: 'books', tudor: 'books', sorin: 'books', raluca: 'books', kenji: 'books',
  ana: 'music', dragos: 'music', brian: 'music',
  radu: 'outdoors', paul: 'outdoors',
  mihai: 'food', mirela: 'food', bianca: 'food', daria: 'food',
  alex: 'design', rares: 'design', luca: 'photo'
};

const ME_FOLLOWS = ['andrei', 'ioana', 'mihai', 'sorina', 'vlad', 'elena', 'raluca', 'catalin', 'tudor', 'kenji', 'teodora', 'bianca', 'daria', 'ana', 'mirela', 'radu', 'dan', 'priya', 'yuki', 'amara', 'aylin', 'darnell'];
const ME_FOLLOWERS = ['andrei', 'ioana', 'mihai', 'sorina', 'vlad', 'elena', 'raluca', 'catalin', 'teodora', 'bianca', 'ana', 'radu', 'priya', 'yuki', 'amara', 'aylin', 'rosa', 'brian', 'rashid', 'darnell'];

function postCaption(theme, index) {
  const pool = CAPTIONS[theme] || CAPTIONS.mixed;
  return pool[index % pool.length];
}

function buildPosts() {
  const posts = [];
  let n = 0;
  for (const row of manifest.photoPosts) {
    const id = 'p' + String(++n).padStart(3, '0');
    const theme = row.theme;
    const images = row.ids.map((s, i) => ({ s: 's' + s, a: `${theme} photo ${i + 1}` }));
    posts.push({
      id, userId: row.profile, m: 0, likes: 0,
      text: row.kind === 'carousel' ? CAROUSEL_CAPTIONS[(n - 1) % CAROUSEL_CAPTIONS.length] : postCaption(theme, n + row.profile.length),
      tags: themeTags(theme),
      ratio: row.ratio,
      images
    });
  }
  return posts;
}

function themeTags(theme) {
  return {
    city: ['cities', 'light', 'walking'],
    nature: ['outside', 'light', 'quiet'],
    coast: ['coast', 'water', 'quiet'],
    food: ['food', 'market', 'home'],
    interior: ['rooms', 'light', 'home'],
    street: ['street', 'film', 'cities'],
    travel: ['travel', 'trains', 'maps'],
    mixed: ['slow', 'quiet', 'home']
  }[theme] || ['slow', 'quiet'];
}

function buildTextPosts() {
  const posts = [];
  let n = 0;
  for (const [userId, profile] of Object.entries(PROFILES)) {
    if (!profile.texts.length) continue;
    for (const text of profile.texts) {
      const id = 't' + String(++n).padStart(3, '0');
      const author = userId === 'alex' ? 'me' : userId;
      posts.push({ id, userId: author, m: 0, likes: 0, text, tags: textTags(profile.kind), ratio: null, images: [] });
    }
  }
  return posts;
}

function textTags(kind) {
  return kind === 'text' ? ['books', 'quiet'] : ['slow', 'quiet'];
}

function assignTimes(posts) {
  // Spread posts over 21 days, newest first. Keep text and photo posts mixed.
  const total = posts.length;
  posts.forEach((post, i) => {
    post.m = Math.round(4 + (i / total) * 21 * 24 * 60);
    const profile = post.userId === 'me' ? PROFILES.alex : PROFILES[post.userId];
    post.likes = Math.round(profile.reach * (0.55 + ((i * 37) % 90) / 100));
  });
  posts.sort((a, b) => a.m - b.m);
  // Reassign IDs in chronological order for stable reading.
  let pn = 0; let tn = 0;
  for (const post of posts) {
    if (post.images.length) post.id = 'p' + String(++pn).padStart(3, '0');
    else post.id = 't' + String(++tn).padStart(3, '0');
  }
  return posts;
}

const posts = assignTimes([...buildPosts(), ...buildTextPosts()]);
function buildComments() {
  const comments = [];
  let n = 0;
  const add = (post, userId, text, parentId = null, likes = 0) => {
    const id = 'c' + String(++n).padStart(3, '0');
    const m = Math.max(1, post.m - (3 + (n * 7) % 80));
    comments.push({ id, postId: post.id, userId, m, text, likes, parentId });
    return id;
  };
  const postWeight = new Map(posts.map((p) => [p.id, Math.max(1, Math.min(8, Math.round(p.likes / 18) + (p.images.length ? 1 : 0)))]));
  let left = 560;
  const ordered = [...posts].sort((a, b) => b.likes - a.likes);
  // Thread roots on twelve posts.
  const threadPosts = new Set(ordered.filter((p) => p.images.length).slice(0, 12).map((p) => p.id));
  const threadParents = new Map();
  for (const post of ordered) {
    if (left <= 0) break;
    const want = Math.min(postWeight.get(post.id) || 1, 8, left);
    const theme = post.images.length ? (post.tags[0] === 'cities' ? 'city' : post.tags[0] === 'outside' ? 'nature' : post.tags[0] === 'coast' ? 'coast' : post.tags[0] === 'food' ? 'food' : post.tags[0] === 'rooms' ? 'interior' : post.tags[0] === 'street' ? 'street' : post.tags[0] === 'travel' ? 'travel' : 'mixed') : 'mixed';
    const pool = [...COMMENT_POOL[theme], ...COMMENT_POOL.generic];
    const followers = (followerMap.get(post.userId) || []).filter((id) => id !== post.userId);
    const commenters = followers.length ? followers : USER_IDS.filter((id) => id !== post.userId);
    const count = Math.max(1, want);
    for (let i = 0; i < count && left > 0; i++) {
      const userId = i === 0 && post.userId !== 'me' && (n % 7 === 0) ? 'me' : commenters[(n + i * 3) % commenters.length];
      if (userId === post.userId) continue;
      const text = pool[(n + i * 5) % pool.length];
      const parentId = threadPosts.has(post.id) && i === 0 ? null : null;
      const id = add(post, userId, text, parentId, (n * 3) % 19);
      if (threadPosts.has(post.id) && i === 0) threadParents.set(post.id, id);
      left -= 1;
    }
    if (left <= 0) break;
  }
  // Add one threaded reply to the twelve thread posts.
  for (const post of ordered) {
    if (!threadParents.has(post.id)) continue;
    if (left <= 0) break;
    const parentId = threadParents.get(post.id);
    const parent = comments.find((c) => c.id === parentId);
    const userId = USER_IDS.find((id) => id !== post.userId && id !== parent.userId) || 'me';
    add(post, userId, COMMENT_POOL.generic[(n * 5) % COMMENT_POOL.generic.length], parentId, 1);
    left -= 1;
  }
  // Fill any shortfall on the newest posts.
  for (const post of ordered) {
    if (left <= 0) break;
    const userId = USER_IDS.find((id) => id !== post.userId) || 'me';
    add(post, userId, COMMENT_POOL.generic[(n * 3) % COMMENT_POOL.generic.length], null, 1);
    left -= 1;
  }
  return comments;
}

const edges = new Set();
const follows = new Map();
const followerMap = new Map();
function addEdge(a, b) {
  if (!a || !b || a === b) return;
  const key = a + '>' + b;
  if (edges.has(key)) return;
  edges.add(key);
  if (!follows.has(a)) follows.set(a, []);
  follows.get(a).push(b);
  if (!followerMap.has(b)) followerMap.set(b, []);
  followerMap.get(b).push(a);
}
for (const members of Object.values(CLUSTERS)) {
  for (const a of members) for (const b of members) addEdge(a, b);
}
for (const user of Object.keys(PRIMARY)) {
  const uid = user === 'alex' ? 'me' : user;
  if (uid === 'me') continue;
  const pool = Object.values(CLUSTERS).flat().filter((id) => id !== user && id !== uid);
  for (let i = 0; i < 4; i++) {
    const target = pool[(uid.length * 7 + i * 11) % pool.length];
    addEdge(uid, target);
  }
}
for (const id of ME_FOLLOWS) addEdge('me', id);
for (const id of ME_FOLLOWERS) addEdge(id, 'me');
const EXTRA_FOLLOWS = [
  ['rares', 'andrei'], ['rares', 'ioana'], ['luca', 'andrei'], ['luca', 'vlad'],
  ['nico', 'aylin'], ['nico', 'sasha'], ['sasha', 'sorina'], ['sasha', 'aylin'],
  ['priya', 'sorina'], ['priya', 'elena'], ['arjun', 'rosa'], ['arjun', 'elena'],
  ['brian', 'ana'], ['brian', 'nico'], ['darnell', 'andrei'], ['darnell', 'ioana'],
  ['yuki', 'sorina'], ['yuki', 'priya'], ['amara', 'raluca'], ['amara', 'elena'],
  ['mirela', 'mihai'], ['bianca', 'daria'], ['dan', 'rashid'], ['paul', 'dan']
];
for (const [a, b] of EXTRA_FOLLOWS) addEdge(a, b);
const QUIET_FOLLOWS = {
  mara: ['elena', 'sorin'], stefan: ['andrei', 'radu'], irina: ['elena', 'rosa'],
  viktor: ['ioana', 'dan'], lena: ['bianca', 'daria'], marius: ['mihai', 'paul']
};
for (const [a, list] of Object.entries(QUIET_FOLLOWS)) for (const b of list) addEdge(a, b);
if (edges.size < 360) {
  const crossIds = USER_IDS.filter((id) => id !== 'me' && !['mara','stefan','irina','viktor','lena','marius'].includes(id));
  for (let pass = 0; pass < 3 && edges.size < 360; pass++) {
    for (const a of crossIds) {
      for (const b of crossIds) {
        if (edges.size >= 360) break;
        addEdge(a, b);
      }
      if (edges.size >= 360) break;
    }
  }
}
// Quiet accounts get a small, believable number of followers.
for (const quiet of ['mara', 'stefan', 'irina', 'viktor', 'lena', 'marius']) {
  const pool = ['elena', 'tudor', 'sorin', 'raluca', 'mihai', 'andrei'];
  for (let i = 0; i < 2 + (quiet.length % 3); i++) addEdge(pool[(quiet.length + i) % pool.length], quiet);
}
// Trim or add cross edges to land near 360 without touching me or quiet.
let guard = 0;
while (edges.size < 360 && guard++ < 2000) {
  const ids = USER_IDS.filter((id) => id !== 'me' && !['mara','stefan','irina','viktor','lena','marius'].includes(id));
  const a = ids[(guard * 7) % ids.length];
  const b = ids[(guard * 13 + 5) % ids.length];
  addEdge(a, b);
}
while (edges.size > 360) {
  const list = [...edges].filter((key) => !key.startsWith('me>') && !key.endsWith('>me') && !key.includes('mara') && !key.includes('stefan') && !key.includes('irina') && !key.includes('viktor') && !key.includes('lena') && !key.includes('marius'));
  if (!list.length) break;
  edges.delete(list[list.length - 1]);
  const [a, b] = list[list.length - 1].split('>');
  if (follows.has(a)) follows.set(a, follows.get(a).filter((id) => id !== b));
}

const comments = buildComments();
const chatRows = [];
const messages = [];
let chatNo = 0;
for (const chat of CHATS) {
  const cid = 'ch' + String(++chatNo).padStart(2, '0');
  const all = [...chat.lines];
  const fillers = [...chat.fillers];
  let fi = 0;
  while (all.length < chat.target) {
    const filler = fillers[fi % fillers.length];
    all.push(filler);
    fi += 1;
  }
  const count = Math.min(all.length, chat.target);
  const lastM = 12 + (chatNo * 17) % 90;
  let m = 6 * 24 * 60 + (chatNo * 31) % 300;
  const rows = [];
  for (let i = 0; i < count; i++) {
    const [from, text] = all[i];
    m = Math.max(lastM, m - (3 + (i * 11) % 17) - (i % 23 === 0 ? 240 : 0));
    rows.push({ id: 'm' + String(messages.length + 1).padStart(3, '0'), chatId: cid, from, m, text });
    messages.push(rows[rows.length - 1]);
  }
  let lastReadM = Math.max(1, rows[rows.length - 1].m - 1);
  if (chat.unread) {
    const them = rows.filter((r) => r.from === 'them');
    const target = them[Math.max(0, them.length - chat.unread)];
    lastReadM = target ? Math.max(1, target.m + 1) : lastReadM;
  }
  rows.sort((a, b) => a.m - b.m);
  chatRows.push({ id: cid, userId: chat.userId, lastReadM, r: 0, replies: chat.replies });
}

// Build the final tables.
const users = Object.entries(PROFILES)
  .filter(([id]) => id !== 'alex')
  .map(([id, p]) => ({
    id, name: p.name, handle: p.handle, bio: p.bio, joined: p.joined,
    avatar: p.avatar ? { a: p.avatar } : null
  }));
const me = {
  id: 'me', name: PROFILES.alex.name, handle: PROFILES.alex.handle,
  bio: PROFILES.alex.bio, joined: PROFILES.alex.joined,
  avatar: PROFILES.alex.avatar ? { a: PROFILES.alex.avatar } : null
};
const followEdges = [...edges].map((key) => {
  const [followerId, followingId] = key.split('>');
  return { followerId, followingId };
});
const likes = posts.filter((p) => p.likes > 20).slice(0, 22).map((p) => p.id);
const bookmarks = posts.filter((p) => p.images.length).slice(0, 12).map((p) => p.id);
const myComments = comments.filter((c) => c.userId === 'me').slice(0, 6).map((c) => c.id);
const output = `// Demo content for Vesparia. Generated by demo/tools/build-seed.mjs. Everything is local.
const DIM = ${JSON.stringify(Object.fromEntries(manifest.photos.map((p) => ['s' + p.id, (() => {
  const m = { '4:3': [1600, 1200], '3:4': [1200, 1600], '16:9': [1920, 1080], '1:1': [1440, 1440] }[p.ratio];
  return m;
})()])), null, 1)};

const USERS = ${JSON.stringify(users, null, 1)};
const ME = ${JSON.stringify(me, null, 1)};
const POSTS = ${JSON.stringify(posts.map((p) => {
  const row = { id: p.id, userId: p.userId, m: p.m, likes: p.likes, text: p.text, tags: p.tags };
  if (p.ratio) row.ratio = p.ratio;
  if (p.images.length) row.images = p.images;
  return row;
}), null, 1)};
const COMMENTS = ${JSON.stringify(comments, null, 1)};
const CHATS = ${JSON.stringify(chatRows, null, 1)};
const MESSAGES = ${JSON.stringify(messages, null, 1)};
const FOLLOW_EDGES = ${JSON.stringify(followEdges, null, 1)};
const LIKED = ${JSON.stringify(likes)};
const BOOKMARKED = ${JSON.stringify(bookmarks)};
const LIKED_REPLIES = ${JSON.stringify(myComments)};

function seedState() {
  const now = Date.now();
  const t = (m) => now - Math.round(m * 60000);
  const replies = {};
  for (const c of COMMENTS) {
    const row = { ...c, ts: t(c.m) };
    delete row.m;
    delete row.postId;
    (replies[c.postId] || (replies[c.postId] = [])).push(row);
  }
  const messages = {};
  for (const m of MESSAGES) {
    const row = { ...m, ts: t(m.m) };
    delete row.m;
    delete row.chatId;
    (messages[m.chatId] || (messages[m.chatId] = [])).push(row);
  }
  const follows = {};
  for (const e of FOLLOW_EDGES) {
    (follows[e.followerId] || (follows[e.followerId] = [])).push(e.followingId);
  }
  const chats = CHATS.map((c) => {
    const row = { ...c, lastRead: t(c.lastReadM) };
    delete row.lastReadM;
    return row;
  });
  return {
    version: 3,
    theme: 'auto',
    auth: null,
    me: ME,
    users: USERS,
    follows,
    posts: POSTS.map((p) => {
      const row = { ...p, ts: t(p.m) };
      delete row.m;
      if (row.images) row.images = row.images.map((im) => ({ ...im, w: DIM[im.s][0], h: DIM[im.s][1] }));
      return row;
    }),
    replies,
    chats,
    messages,
    liked: LIKED,
    bookmarked: BOOKMARKED,
    likedReplies: LIKED_REPLIES,
    uploaded: {},
    drafts: []
  };
}
`;
fs.writeFileSync(path.join(ROOT, 'demo/seed.js'), output);

// Report.
const photoPosts = posts.filter((p) => p.images.length);
const textPosts = posts.filter((p) => !p.images.length);
const allImages = photoPosts.flatMap((p) => p.images.map((im) => im.s));
const uniq = new Set(allImages);
const chatCounts = chatRows.map((c) => [c.id, c.userId, messages.filter((m) => m.chatId === c.id).length]);
console.log(JSON.stringify({
  users: users.length + 1,
  avatars: users.filter((u) => u.avatar).length + (me.avatar ? 1 : 0),
  posts: posts.length,
  photoPosts: photoPosts.length,
  textPosts: textPosts.length,
  photos: allImages.length,
  uniquePhotos: uniq.size,
  carousels: photoPosts.filter((p) => p.images.length > 1).length,
  comments: comments.length,
  chats: chatRows.length,
  messages: messages.length,
  follows: followEdges.length,
  chatCounts
}, null, 2));
