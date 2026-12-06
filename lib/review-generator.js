const POOL = {
  openers: {
    5: ["Honestly one of the best dining experiences I've had in a while",
        "Came here with family and everyone loved it",
        "What a place yaar, loved every bit of it",
        "Superb experience from start to finish",
        "Everything was just on point",
        "Absolutely loved the whole experience"],
    4: ["Had a really good time here",
        "Overall a good experience",
        "Pretty good place, enjoyed it",
        "Nice experience overall, would come back",
        "Good place, no complaints as such",
        "Honestly had a pleasant time"],
    3: ["Decent experience overall",
        "It was okay types",
        "Neither great nor bad, just okay",
        "Average experience, nothing much to say",
        "Just about fine",
        "It was an average visit"],
    2: ["Expected better from this place",
        "Slightly disappointed",
        "Not that great honestly",
        "Could have been much better",
        "Didn't meet expectations",
        "Was expecting more honestly"],
    1: ["Sadly this wasn't a good experience",
        "Quite disappointed with the visit",
        "Not worth it yaar",
        "Really expected better from here",
        "Bad experience overall",
        "Very poor experience honestly"]
  },
  food: {
    good: ["The food was fresh and really flavourful",
           "The food was really tasty, loved it",
           "Every dish we tried tasted authentic",
           "Food quality is top notch here",
           "The food was next level honestly",
           "Taste wise no complaints, everything was yummy",
           "Portions were good and so was the taste",
           "Really enjoyed the food, especially starters",
           "Dishes were well made and seasoned properly",
           "Food was the highlight of the visit"],
    average: ["Food was okay, nothing to write home about",
              "The food was fine but could be better",
              "Taste was pretty average",
              "Food was decent, nothing memorable",
              "Not bad but not great either",
              "The food needed a bit more flavour",
              "Food was okay but portion felt a bit small",
              "A few dishes on the menu were missing",
              "Food was passable, no wow factor",
              "Nothing wrong but nothing special"],
    bad: ["Food was quite disappointing honestly",
          "The food was not good, expected better",
          "Taste was completely missing in the food",
          "Food quality really needs improvement",
          "Didn't enjoy the food much",
          "The food came cold and tasteless",
          "Food was pretty bad yaar",
          "Dishes felt rushed and undercooked",
          "Food was bland and needed seasoning",
          "Not something I'd come back for"]
  },
  staff: {
    good: ["Staff was polite and quick to respond",
           "Service was good and staff were friendly",
           "The team made us feel really welcome",
           "Staff behaviour was on point, very courteous",
           "Attentive staff, kept checking on us",
           "Staff behaviour was really good",
           "Service was prompt and the staff polite",
           "Team was helpful with recommendations",
           "Staff made sure we had everything we needed",
           "Quick service and warm team"],
    average: ["Staff was okay, service could be faster",
              "Team was polite but seemed a bit stretched",
              "Service was average, nothing special",
              "Staff was fine but a bit slow",
              "Not very attentive, but not rude either",
              "Staff could use a bit more training",
              "Service was slow during rush hours",
              "Staff tried but seemed understaffed",
              "Polite team but slow response",
              "Nothing to complain, nothing to praise"],
    bad: ["Staff behaviour wasn't up to the mark",
          "Service was really slow, staff inattentive",
          "Staff didn't pay attention at all",
          "Not rude but completely ignoring us",
          "Staff needs to be more courteous and quick",
          "Called the waiter multiple times but no response",
          "Service was painfully slow",
          "Staff seemed disinterested",
          "Had to ask multiple times for basics",
          "Team really needs to step up"]
  },
  clean: {
    good: ["Place was clean and well maintained",
           "Hygiene standards were clearly high",
           "The restaurant was really clean",
           "Cleanliness wise no complaints",
           "Tables and washroom were also clean",
           "Very well kept place, clean and tidy",
           "Clearly they take hygiene seriously",
           "Place felt fresh and clean throughout",
           "Well maintained and spotless",
           "Cleanliness was clearly a priority"],
    average: ["Cleanliness was okay, could be better maintained",
              "Place was reasonably clean but not perfect",
              "Hygiene was acceptable, nothing great",
              "Clean but needed a bit more attention",
              "Cleanliness was average honestly",
              "Tables could have been cleaner",
              "Fine but not spotless",
              "Needs a bit more attention",
              "Not bad, could be better"],
    bad: ["Cleanliness was a concern, needs attention",
          "Place didn't feel hygienic at all",
          "Tables weren't clean properly",
          "Cleanliness really needs improvement",
          "Hygiene needs more attention",
          "Floor and tables felt sticky",
          "Washroom was not clean at all",
          "Visible hygiene issues",
          "Definitely needs a deep clean",
          "Not what you'd expect from this place"]
  },
  ambience: {
    good: ["Ambience was warm and inviting",
           "The vibe was really nice",
           "Loved the decor and the whole setup",
           "Great ambience, made the experience better",
           "Both music and lighting were good",
           "Perfect ambience for a family dinner",
           "Atmosphere was calming and pleasant",
           "Decor really added to the experience",
           "Loved the lighting and music combo",
           "The feel of the place was spot on"],
    average: ["Ambience was fine, could be more lively",
              "The vibe was okay, nothing that stands out",
              "Decor is average",
              "Ambience was fine, could be better",
              "Nothing special about the ambience",
              "Music could have been better",
              "The vibe was a bit flat",
              "Okay but needs more character",
              "Not bad, not great",
              "Average decor and lighting"],
    bad: ["Ambience was dull, could use an upgrade",
          "The vibe wasn't good honestly",
          "Ambience was pretty bad",
          "Too noisy and not at all relaxing",
          "Both decor and vibe are weak",
          "Lighting was harsh and uncomfortable",
          "Music was too loud",
          "Felt cramped and uncomfortable",
          "Needs a complete redesign",
          "Not a place you'd want to linger"]
  },
  closers: {
    5: ["Highly recommend, will definitely come back",
        "Will surely visit again",
        "Must visit place, loved it",
        "Would recommend to friends as well",
        "Will come back here for sure"],
    4: ["Would recommend and visit again",
        "Worth a visit for sure",
        "Good place, do try",
        "Definitely worth a visit",
        "Coming back soon"],
    3: ["Can give it a try once",
        "It's okay, worth one visit",
        "Worth one try",
        "Not bad, not great",
        "Decent enough if you're around"],
    2: ["Hope they improve things going forward",
        "Might give it another chance later",
        "Expecting better next time",
        "Improvement is needed"],
    1: ["Wouldn't really recommend as of now",
        "Hope management looks into this",
        "Not coming back soon",
        "Better to skip honestly"]
  },
  fillers: ["Oh and we had booked a table earlier",
            "Weekend had a bit of rush but manageable",
            "The waiter suggested a dish, so we tried it",
            "Parking was easy to find",
            "Bill was slightly high but okay",
            "Anyway, overall decent",
            "One suggestion - add more variety to the menu",
            "Location is quite convenient"],
  connectors: ["Also", "Plus", "Even", "Btw", "And"]
};

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const chance = (p) => Math.random() < p;

function introduceTypo(text) {
  const typos = [
    ['restaurant', 'resturant'], ['really', 'realy'],
    ['actually', 'actully'], ['definitely', 'definately'],
    ['experience', 'expirience'], ['because', 'bcoz'],
    ['though', 'tho'], ['something', 'smthing']
  ];
  const [from, to] = pick(typos);
  return text.replace(new RegExp('\\b' + from + '\\b', 'i'), to);
}

export function buildReview(s) {
  const parts = [];
  const roll = Math.random();
  const mode = roll < 0.12 ? 'short' : roll < 0.80 ? 'medium' : 'long';

  const cats = shuffle(['food', 'staff', 'clean', 'ambience'].filter((c) => s[c]));
  let chosen;
  if (mode === 'short') chosen = cats.slice(0, 1 + Math.floor(Math.random() * 2));
  else if (mode === 'medium') chosen = cats.slice(0, 2 + Math.floor(Math.random() * 3));
  else chosen = cats.slice(0, 4);

  const openerP = mode === 'short' ? 0.40 : 0.75;
  if (chance(openerP) && POOL.openers[s.overall]) parts.push(pick(POOL.openers[s.overall]));

  chosen.forEach((c, idx) => {
    const arr = POOL[c][s[c]];
    if (!arr || !arr.length) return;
    let sent = pick(arr);
    if (idx > 0 && chance(0.35)) sent = pick(POOL.connectors) + ', ' + sent;
    parts.push(sent);
  });

  const closerP = mode === 'short' ? 0.25 : 0.65;
  if (chance(closerP) && POOL.closers[s.overall]) parts.push(pick(POOL.closers[s.overall]));
  if (mode === 'long' && chance(0.50)) parts.push(pick(POOL.fillers));
  if (!parts.length) parts.push(pick(POOL.food[s.food]));

  let text = parts.map((p) => p + pick(['.', '.', '.', '!', '..'])).join(' ');
  if (chance(0.10)) text = text.charAt(0).toLowerCase() + text.slice(1);
  if (chance(0.12)) text = introduceTypo(text);
  return text;
}