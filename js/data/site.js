/* ==========================================================================
   ZUNB: publication details, sections, writers, ticker and case files.
   ========================================================================== */
window.ZUNB = window.ZUNB || {};

ZUNB.site = {
  name: "Zaibatsu Underground News Bulletin",
  short: "ZUNB",
  city: "Zaibatsu",
  /* The date on the paper is live. It follows the reader's own clock, this
     many years ahead: 2026 in our world is 2036 in Zaibatsu. */
  yearsAhead: 10,
  /* How story photos are shown: "bw" for black and white, "color" for colour.
     Adverts are always in colour. One story can be in colour on its own:
     add  color: true  to it in articles.js. */
  photos: "color",
  /* The folder the pictures are in, inside ZUNB Website. */
  photoFolder: "photos/ZUNB Photos",
  /* The story at the top of the front page. Use any article id. */
  lead: "oda-not-guilty",
  /* The case shown in the black band on the front page. */
  featuredCase: "oda",
  /* Stories in the ivory band on the front page, in order. */
  longReads: ["comedy-club", "red-car", "midori-no-hi", "one-name-on-the-deeds", "lonely-note-questions", "yum-yum-night"],
  /* What the search box suggests before anybody types. */
  searchIdeas: ["Rice balls", "The red car", "Kaiji Oda", "Lonely Note", "Old Town", "Comedy", "Last train", "Rooms to let"],
  /* Adverts on the front page, from top to bottom. Use ids from ads.js. */
  homeAds: ["yumyum", "midori", "lonelynote", "befashion", "atomic", "befashion-instore"]
};

/* Breaking news ticker. "to" is an article id, or leave it out for plain text. */
ZUNB.ticker = [
  { text: "Kaiji Oda found not guilty", to: "oda-not-guilty" },
  { text: "What people in court saw as the Oda verdict was read", to: "oda-verdict-gallery" },
  { text: "Higashi Dori closed overnight from 29 December", to: "higashi-dori-nights" },
  { text: "Kanon Park visible from the Waterfront again", to: "kanon-park-view" },
  { text: "Last train moves to 00:40 from 4 January", to: "last-train" },
  { text: "Old Town win the rooftop cup 4–3", to: "rooftop-final" }
];

/* The panel under the top story. "next" is the weather for the next three
   days. The names of the days fill in by themselves. */
ZUNB.todayPanel = {
  weather: { now: "6°", text: "Clear and cold. Light wind from the bay.", next: [["7°", "Clear"], ["5°", "Cloud"], ["3°", "Sleet"]] },
  tonight: [
    { time: "19:30", text: "Quiet comedy, behind the plaza", note: "Returns only" },
    { time: "21:00", text: "Late soak, Hotsprings, Kanon Park", note: "J₵ 6.00" },
    { time: "00:00", text: "Midnight run, Kanon Park north gate", note: "Free" }
  ],
  travel: [["Trains", "Good service"], ["Kaigan Dori", "Clear"], ["Higashi Dori", "Closed at night"]],
  money: [["Zaibatsu Exchange", "4,182", "+0.4%"], ["Coffee, small", "J₵ 3.20", "no change"], ["Rice ball, salmon", "J₵ 1.90", "+0.10"]]
};

ZUNB.categories = {
  city:           { name: "City",           line: "Streets, transport, weather and public notices." },
  culture:        { name: "Culture",        line: "Shows, music, games and things to do." },
  food:           { name: "Food",           line: "Restaurant reviews, taste tests and where to eat." },
  sport:          { name: "Sport",          line: "Football, running and results from around the city." },
  business:       { name: "Business",       line: "Shops, property and money." },
  politics:       { name: "Politics",       line: "News from City Hall and the council." },
  crime:          { name: "Crime",          line: "Police, courts and cases across the city." },
  opinion:        { name: "Opinion",        line: "Columns and readers' letters." },
  investigations: { name: "Investigations", line: "Longer reports and exclusives.", quiet: true }
};

ZUNB.publications = {
  bulletin: { name: "The Bulletin",   line: "Daily news" },
  court:    { name: "Court Record",   line: "Court reports and announcements" },
  sunday:   { name: "Sunday Edition", line: "Long reads, reviews and letters" }
};

ZUNB.kinds = { news: "News", review: "Review", opinion: "Column", letters: "Letters", investigation: "Investigation", exclusive: "Exclusive", analysis: "Analysis", notice: "Notice" };

ZUNB.authors = {
  asakura:   { name: "Ren Asakura",    role: "Investigations editor" },
  sena:      { name: "Haruto Sena",    role: "City Hall reporter" },
  kurosawa:  { name: "Emi Kurosawa",   role: "Business editor" },
  morino:    { name: "Daichi Morino",  role: "City reporter" },
  hoshino:   { name: "Aya Hoshino",    role: "Culture writer" },
  ishii:     { name: "Kenta Ishii",    role: "Food critic" },
  kudo:      { name: "Sara Kudo",      role: "Sport reporter" },
  aizawa:    { name: "Toru Aizawa",    role: "Columnist" },
  courtdesk: { name: "ZUNB court desk", role: "Court report" },
  letters:   { name: "Our readers",    role: "Letters page" }
};

/* --------------------------------------------------------------------------
   Case files. Articles join a case through their own "case" field.
   timeline type: court | police | city        article: an article id (optional)
   -------------------------------------------------------------------------- */
ZUNB.cases = {
  oda: {
    title: "The trial of Kaiji Oda",
    status: "Not guilty",
    statusNote: "The verdict was read on 23 December 2036",
    line: "Special Investigator Kaiji Oda has been found not guilty of murder over the killing at the Lonely Note.",
    photo: { src: "case-oda.jpg", focus: "50% 6%" },
    summary: [
      "Akihiko Kanzaki was killed on 24 August 2036 at the Lonely Note, a jazz club on Sabishi Lane. Witnesses say Oda confronted him over an alleged bribe, and that gunshots followed a fight.",
      "The trial attracted significant attention because of Oda's position as a Special Investigator. The presiding judge was replaced one day before the verdict, and the new judge from Tokyo found Oda not guilty on 23 December 2036."
    ],
    related: { id: "lonely-note", label: "How it began" },
    people: [],
    timeline: [
      { date: "2036-08-24", type: "police", title: "Kanzaki is killed at the Lonely Note", text: "Witnesses describe an argument about a bribe, a fight and gunshots. Oda was involved.", article: "lonely-note-sealed" },
      { date: "2036-09-07", type: "city", title: "Two witnesses speak", text: "Customers who were inside the club tell ZUNB what they saw and heard.", article: "lonely-note-questions" },
      { date: "2036-09-16", type: "court", title: "Oda is to stand trial", text: "Police Headquarters takes over the investigation and the case goes to court.", article: "lonely-note-headquarters" },
      { date: "2036-12-22", type: "court", title: "The judge is replaced", text: "The court administration confirms that a new judge from Tokyo will oversee the remaining proceedings.", article: "judge-replaced" },
      { date: "2036-12-23", type: "court", title: "Oda is found not guilty", text: "The judge reads the verdict in front of the public seats and clears Oda of murder.", article: "oda-not-guilty" },
      { date: "2036-12-24", type: "city", title: "People describe the verdict", text: "Three people who were in court tell ZUNB what they saw.", article: "oda-verdict-gallery" }
    ],
    documents: []
  },

  "lonely-note": {
    title: "The Lonely Note incident",
    status: "Trial finished",
    statusNote: "Kaiji Oda was found not guilty on 23 December 2036",
    line: "Akihiko Kanzaki was killed at a jazz club on Sabishi Lane. Special Investigator Kaiji Oda was tried over his death and found not guilty.",
    photo: { src: "case-lonely-note.jpg" },
    summary: [
      "On the night of 24 August 2036, Special Investigator Kaiji Oda confronted Akihiko Kanzaki of the Kanzaki Consortium at the Lonely Note. Witnesses say it was about an attempt to bribe an active officer. Kanzaki was killed after the argument turned into a fight and shots were fired.",
      "Investigators closed the club that night. In September Oda was sent to trial, and in December he was found not guilty."
    ],
    related: { id: "oda", label: "What happened next" },
    people: [],
    timeline: [
      { date: "2036-08-24", type: "police", title: "Kanzaki is killed", text: "Gunshots are heard after a fight between Oda and Kanzaki. Police close the club.", article: "lonely-note-sealed" },
      { date: "2036-08-25", type: "city", title: "Residents gather outside the club", text: "Police keep the entrance closed and ask the crowd to leave at around noon.", article: "sabishi-lane-morning" },
      { date: "2036-09-07", type: "city", title: "Two witnesses speak", text: "Two customers tell ZUNB what they saw and heard during the fight.", article: "lonely-note-questions" },
      { date: "2036-09-16", type: "police", title: "Oda is to stand trial", text: "Police Headquarters takes over the investigation and the case goes to court.", article: "lonely-note-headquarters" },
      { date: "2036-12-22", type: "court", title: "The judge is replaced", text: "One day before the expected verdict, a new judge is appointed from Tokyo.", article: "judge-replaced" },
      { date: "2036-12-23", type: "court", title: "Oda is found not guilty", text: "The trial ends and Oda is cleared of murder.", article: "oda-not-guilty" }
    ],
    documents: [
      { title: "Appeal for witnesses", date: "2036-08-24", type: "Police statement", text: ["Officers are investigating a death at a premises on Sabishi Lane.", "Anyone who was at the Lonely Note on Sunday evening is asked to contact the Old Town police station."] }
    ]
  }
};
