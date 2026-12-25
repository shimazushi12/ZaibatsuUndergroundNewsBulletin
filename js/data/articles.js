/* ==========================================================================
   ZUNB: every story on the site lives in this file.

   To publish a story, copy one block, paste it at the top of the list and
   change the words. The homepage, sections, search, archive, case files and
   related coverage all update by themselves.

   id        used in the web address. Lowercase, hyphens, never reuse one.
   title     the headline
   sub       the line under the headline
   cat       city | culture | food | sport | business | politics | crime | opinion
   kind      news | review | opinion | letters | investigation | exclusive | analysis | notice
   pub       bulletin | court | sunday
   author    a key from ZUNB.authors in site.js
   date      "YYYY-MM-DDTHH:MM"
   place     where the story was filed from
   caption   words under the main photo                              (optional)
   focus     what to keep in view when cropped, e.g. "50% 30%"       (optional)
   tall      an upright version of the photo, for the top of the front page and for phones (optional)
   color     true shows this story's photos in colour                (optional)
   layout    split | wide | type           how the top of the article looks
   case      a key from ZUNB.cases in site.js   (optional)
   status    breaking | developing         (optional)
   tags      words that help search and related coverage

   body      a list. Plain text is a paragraph. The other blocks are:
             { h: "Subheading" }
             { quote: "…", by: "Who said it" }
             { photo: "story-id-2.jpg", caption: "…" }
             { gallery: [ { src: "story-id-3.jpg", caption: "…" }, … ] }
             { facts: "Title", items: ["…", "…"] }

   PHOTOS: save the main photo in the "photos" folder, named after the
   story's id. The story "red-car" uses photos/red-car.jpg (or .png).
   Nothing needs to be typed here. The site finds it.
   ========================================================================== */
window.ZUNB = window.ZUNB || {};

ZUNB.articles = [

  {
    id: "oda-verdict-gallery",
    title: "What people in court saw as the Oda verdict was read",
    sub: "Three people who sat in the public seats on Tuesday told ZUNB about the moment Kaiji Oda was found not guilty.",
    cat: "crime", kind: "news", pub: "bulletin", author: "morino",
    date: "2036-12-24T10:30", place: "Zaibatsu City",
    layout: "split", case: "oda", focus: "50% 70%",
    tags: ["Kaiji Oda", "court", "verdict", "not guilty", "judge", "witnesses"],
    body: [
      "Three people who watched the end of the Kaiji Oda trial from the public seats have described to ZUNB what happened when the verdict was read. Two of them had expected Oda to be found guilty.",
      "All three said the judge began by telling the court that he had reviewed the evidence and the findings. He then started to read the verdict and stopped before giving the result.",
      { quote: "He stopped in the middle of the sentence. I thought he had lost his place on the page.", by: "A retired teacher from Old Town" },
      "When the judge said that Oda was not guilty, people in the public seats gasped and began talking to each other. One of the three said it was too loud to hear anything else from the front of the courtroom.",
      { quote: "I turned to ask my husband if I had heard it correctly, and he was asking me the same question.", by: "A shop worker who attended with her husband" },
      "They all remembered Oda in the same way. He kept his head down while the judge was speaking and only looked up after the verdict had been given. None of them heard him say anything.",
      "We asked whether they agreed with the decision. Two said yes. The third said he would wait to read the court's written reasons before making up his mind."
    ]
  },

  {
    id: "oda-not-guilty",
    title: "Kaiji Oda Found Not Guilty",
    sub: "The court has cleared the Special Investigator of murder over the killing at the Lonely Note in August.",
    cat: "crime", kind: "news", pub: "court", author: "courtdesk",
    date: "2036-12-23T16:00", place: "Zaibatsu City",
    layout: "wide", case: "oda", status: "breaking", focus: "49% 45%",
    tall: "oda-not-guilty-tall.jpg",
    tags: ["Kaiji Oda", "court", "verdict", "not guilty", "judge", "Lonely Note"],
    body: [
      "Special Investigator Kaiji Oda has been found not guilty of murder. The verdict was read in court on Tuesday and brings one of the city's most closely followed trials to an end.",
      "The judge, who was appointed from Tokyo one day earlier, told the court that he had reviewed the evidence and the findings presented during the trial before reaching his decision.",
      { quote: "The defendant, Kaiji Oda, is hereby found not guilty.", by: "The judge, reading the verdict" },
      "The judge paused for several seconds before giving the result. People in the public seats gasped when they heard it, and the courtroom remained noisy after the verdict had been read.",
      "Oda kept his head down while the judge was speaking and looked up once the decision had been announced. He did not make a statement in court.",
      "The court has not yet published its written reasons for the verdict. Police have not said whether Oda will return to work as a Special Investigator.",
      "Further updates will follow."
    ]
  },

  {
    id: "judge-replaced",
    title: "Judge Replaced Ahead of Kaiji Oda Murder Trial",
    sub: "A new judge has been appointed from Tokyo to oversee the remaining proceedings.",
    cat: "crime", kind: "news", pub: "court", author: "courtdesk",
    date: "2036-12-22T18:00", place: "Zaibatsu City",
    layout: "wide", case: "oda", focus: "18% 50%",
    tall: "judge-replaced-tall.jpg",
    tags: ["Kaiji Oda", "Akihiko Kanzaki", "court", "judge", "Tokyo"],
    body: [
      "The court administration has officially confirmed the replacement of the presiding judge in the ongoing murder trial of Special Investigator Kaiji Oda, just one day before the expected verdict.",
      "According to an official court announcement, a new judge has been appointed from Tokyo to oversee the remaining proceedings. The reason for the sudden replacement has not been disclosed.",
      "Oda is facing charges over the death of Akihiko Kanzaki, with the case attracting significant attention due to his position as a Special Investigator and the circumstances surrounding the incident.",
      "Despite the last-minute change, court officials have confirmed that the trial will proceed as scheduled, with the final verdict expected tomorrow.",
      "Further updates will follow."
    ]
  },

  {
    id: "whose-bicycle",
    title: "Whose bicycle is this?",
    sub: "A red bicycle has been parked outside Yum Yum in Old Town since the summer, and staff do not know who owns it.",
    cat: "city", kind: "news", pub: "bulletin", author: "morino",
    date: "2036-12-22T09:15", place: "Old Town",
    layout: "split",
    tags: ["Yum Yum", "Old Town", "bicycle", "mystery"],
    body: [
      "A red bicycle has been standing outside the Yum Yum on Old Town Street for about six months. Customers now use it as a meeting point.",
      "The bicycle is in good condition and has never been locked. Staff say the tyres are always full, although nobody at the shop has pumped them.",
      { quote: "I moved it once so I could sweep. The next morning it was back in the same place.", by: "The night clerk at Yum Yum" },
      "ZUNB left a note on the handlebars on Friday asking the owner to call us. By Saturday the note had been replaced with a receipt for one rice ball.",
      "If the bicycle is yours, please contact the city desk."
    ]
  },

  {
    id: "comedy-club",
    title: "The comedy club that asks you not to laugh",
    sub: "The Quiet Room performs under a block of flats where people are asleep. Tickets are sold out until February.",
    cat: "culture", kind: "news", pub: "bulletin", author: "hoshino",
    date: "2036-12-22T17:00", place: "Zaibatsu Crossing",
    layout: "wide",
    tags: ["comedy", "Zaibatsu Crossing", "nightlife", "theatre"],
    body: [
      "The Quiet Room, a 40-seat comedy club near Zaibatsu Crossing, has one main rule: the audience must not laugh out loud.",
      "The club is in a basement below a block of flats, and it will lose its lease if the residents complain about noise. Comedians perform in a low voice, and the audience raises their hands instead of clapping.",
      { quote: "On our worst night a man in the second row had to go outside because he could not stop.", by: "The manager of the Quiet Room" },
      { h: "Why it works" },
      "Regulars say that trying to hold in a laugh makes everything funnier. By the second half of Saturday's show, most of the audience had scarves over their mouths.",
      "One of the residents upstairs has since found out about the club. The manager says he did not complain and has bought a season ticket."
    ]
  },

  {
    id: "midori-no-hi",
    title: "Table for one, food for six",
    sub: "Midori no Hi on Sabishi Lane serves good Japanese food in very large portions. Go hungry, or bring friends.",
    cat: "food", kind: "review", pub: "sunday", author: "ishii",
    date: "2036-12-14T09:00", place: "Sabishi Lane",
    layout: "split",
    tags: ["Midori no Hi", "Japanese food", "gyoza", "ramen", "katsu curry", "restaurants", "Sabishi Lane", "review"],
    body: [
      "I went to Midori no Hi alone for a quick lunch and ordered the gyoza. The waiter told me that would not be enough and added two more dishes.",
      "The gyoza came first, eight to a plate, crisp on one side and full of pork and cabbage. The katsu curry was next, with a cutlet bigger than the plate. The ramen was the best of the three. The broth is rich, the noodles are firm and the bowl is large enough for a family.",
      { h: "Take a box" },
      "Staff put a takeaway box on every table before you sit down, because almost nobody finishes. I took home enough for dinner and for breakfast the next day.",
      { facts: "The details", items: ["Gyoza, eight pieces: J₵ 4.80", "Katsu curry: J₵ 8.20", "Ramen: J₵ 9.40", "Open every day, 11:00 to 23:00"] },
      "I went back on Thursday with a friend to share the food. They served us two full portions each."
    ]
  },

  {
    id: "letters-december",
    title: "Letters: the slow lift, the bright screens and a lost umbrella",
    sub: "Readers write to ZUNB about the city. This week: the screens at the Crossing, the station lift and a stolen umbrella.",
    cat: "opinion", kind: "letters", pub: "sunday", author: "letters",
    date: "2036-12-21T07:30", place: "The letters page",
    layout: "type",
    tags: ["letters", "readers", "Zaibatsu Crossing", "transport"],
    body: [
      { h: "The screens at the Crossing" },
      "I have lived opposite the largest screen for six years, and my curtains do not block the light. I had to put a wardrobe in front of the window. The council should turn the screens off at night.",
      { h: "The lift at Zaibatsu Station" },
      "Your reporter complained that the station lift is slow. I met my husband in that lift, and we only had time to talk because it takes so long. Please do not let them replace it.",
      { h: "My umbrella" },
      "Somebody took a black umbrella from the stand at Bean Brew on Wednesday. I had borrowed it from my boss. Please bring it back before Monday.",
      { h: "This newspaper" },
      "I have read ZUNB since the first issue and I disagree with most of it. Please renew my subscription for another year."
    ]
  },

  {
    id: "kanon-park-view",
    title: "Kanon Park visible from the Waterfront after 11 weeks of haze",
    sub: "Clear weather on Saturday gave the city its first view of the island and its pagoda since early October.",
    cat: "city", kind: "news", pub: "bulletin", author: "morino",
    date: "2036-12-20T10:40", place: "Kanon Park",
    layout: "wide",
    tags: ["weather", "Kanon Park", "pagoda", "Waterfront", "winter"],
    body: [
      "Kanon Park could be seen from the Waterfront on Saturday morning for the first time since early October.",
      "Warm air had been trapped over the bay for eleven weeks, leaving a thick haze between the city and the island. The wind changed on Friday night and the sky was clear by sunrise.",
      "Crowds gathered on the footbridges to take photos. On Kaigan Dori, a bus driver stopped for two minutes so that his passengers could look.",
      { quote: "My daughter is four months old, so this is the first time she has seen it. She slept through the whole thing.", by: "A father on the Waterfront footbridge" },
      "The park stayed open during the haze, and staff expect more visitors this week. Forecasters say the clear weather should last until Wednesday."
    ]
  },

  {
    id: "slow-lift",
    title: "In defence of doing nothing on a train",
    sub: "A company wants to sell us desks for the morning commute. I would rather look out of the window.",
    cat: "opinion", kind: "opinion", pub: "bulletin", author: "aizawa",
    date: "2036-12-19T07:00", place: "Zaibatsu Station",
    layout: "type",
    tags: ["opinion", "trains", "commuting", "city life"],
    body: [
      "A company in the Business District has designed a folding chair with a desk attached, for people who want to work on the train. I hope nobody buys it.",
      "I travel for twenty minutes every morning, and it is the only part of my day when nobody can ask me for anything. I use the time to look out of the window. Last month I wrote an angry letter to my landlord in my head, and by the time I reached my stop I had decided not to send it. With a desk, I would have sent it.",
      { quote: "I have never looked out of a train window and wished I had a spreadsheet." },
      "We already answer messages at dinner and in bed. We do not need to start doing it standing up at seven in the morning as well.",
      "If you see somebody on the train doing nothing, please leave them alone. It might be me."
    ]
  },

  {
    id: "council-budget",
    title: "Mayor closed the city's busiest road and traffic got faster",
    sub: "People called the two-week test the worst idea of the year. Then the average drive across the city centre became eight minutes shorter.",
    cat: "politics", kind: "news", pub: "bulletin", author: "sena",
    date: "2036-12-18T19:30", place: "City Hall",
    layout: "split",
    tags: ["Seiji Kuronaga", "traffic", "Zaibatsu Odori Boulevard", "Zaibatsu Crossing", "City Hall", "council"],
    body: [
      "Mayor Seiji Kuronaga closed Zaibatsu Odori Boulevard to cars for two weeks this month, saying it would fix the city's traffic. Most people thought he had lost his mind. The boulevard is the busiest road in Zaibatsu.",
      "The results were published on Thursday. While the road was closed, the average drive across the city centre fell from 34 minutes to 26. Buses ran on time and ambulances reached the hospital three minutes sooner.",
      { h: "Why it worked" },
      "The boulevard is the shortest way across the city, so almost every driver used it. They all met at Zaibatsu Crossing, and the queue there blocked the streets around it as well. One shortcut was slowing down the whole city.",
      "With the shortcut gone, drivers spread out over four other roads that had been half empty. No single road was full, so everybody moved faster, including the people who now had further to drive.",
      { quote: "Everyone was choosing the best road for themselves, and that made it the worst road for everyone. I took the choice away for two weeks to show them.", by: "Mayor Seiji Kuronaga" },
      "Shops on the boulevard had expected to lose money. Sales went up instead, because people could walk across the street and stop at the windows.",
      { quote: "I drove to the protest against the closure and got there ten minutes early. After that I did not know what to shout.", by: "A taxi driver" },
      "The test cost the city almost nothing, as it only needed barriers and signs. A new road through the centre would have cost J₵ 60 million. The council will vote on 14 January on whether to close the boulevard to cars permanently."
    ]
  },

  {
    id: "red-car",
    title: "The red car nobody can catch",
    sub: "Eleven people have told police about a red coupe that drives the bay road after midnight and disappears near the tunnel.",
    cat: "crime", kind: "investigation", pub: "bulletin", author: "asakura",
    date: "2036-12-17T22:10", place: "Kaigan Dori",
    layout: "wide",
    tags: ["Kaigan Dori", "cars", "police", "bay road", "mystery"],
    body: [
      "Police have received eleven reports about an old red coupe on Kaigan Dori, the road along the bay. Witnesses say it appears between midnight and one, drives at the speed limit and disappears before the tunnel.",
      "Traffic cameras at the tunnel have not recorded the car going in or coming out.",
      { h: "Three nights on the bay road" },
      "ZUNB waited near the tunnel from Monday to Wednesday last week. On the third night, at 00:41, a red coupe passed us and flashed its lights. We followed it around the last bend, but the road ahead was empty. There was a strong smell of petrol.",
      { quote: "The driver has not broken any laws, so we have no reason to stop the car. We would still like to know who it is.", by: "A traffic officer" },
      "One witness wrote down the number plate. Police say it belongs to a car that was scrapped nineteen years ago."
    ]
  },

  {
    id: "bean-brew",
    title: "Bean Brew will not be opening a second café",
    sub: "The owner has turned down several offers to expand, even though customers queue down the street every morning.",
    cat: "business", kind: "news", pub: "bulletin", author: "kurosawa",
    date: "2036-12-16T11:00", place: "Business District",
    layout: "split",
    tags: ["Bean Brew", "coffee", "café", "Business District", "shops"],
    body: [
      "The owner of Bean Brew says she has no plans to open a second café, despite several offers from investors this year.",
      "The café in the Business District opens at 5:30, and there is usually a queue before the lights are on. Some customers wait for twenty minutes. The owner has added two chairs outside for people who arrive early.",
      { quote: "I make the coffee myself. If I open another one, somebody else has to make it, and then it is a different café.", by: "The owner of Bean Brew" },
      "One regular says he has finished two novels while waiting in the queue. Another met his girlfriend there. They still have to queue."
    ]
  },

  {
    id: "rooftop-final",
    title: "Old Town win the rooftop cup, and lose nine balls",
    sub: "Old Town beat Waterfront 4–3 in the final on Sunday. Nine balls went over the fence and fell eleven floors.",
    cat: "sport", kind: "news", pub: "bulletin", author: "kudo",
    date: "2036-12-14T21:00", place: "Business District",
    layout: "wide",
    tags: ["football", "Old Town", "Waterfront", "rooftop cup"],
    body: [
      "Old Town won the rooftop cup on Sunday with a 4–3 win over Waterfront. The five-a-side final was played on top of a car park in the Business District.",
      "The match was stopped nine times because the ball had gone over the fence. Under the rules, the player who kicks it off the roof has to go down eleven floors to fetch it. The final took almost two hours.",
      { h: "Late winner" },
      "Waterfront led twice. Old Town made it 3–3 while two Waterfront players were still downstairs looking for a ball. The winning goal came in the last minute, when Old Town's goalkeeper scored from her own half.",
      { quote: "I was trying to waste time. I did not mean to score.", by: "Old Town's goalkeeper" },
      "The trophy is a rice cooker. Old Town will keep it until the next tournament in June."
    ]
  },

  {
    id: "rice-ball-test",
    title: "Fourteen rice balls tested: Yum Yum comes first",
    sub: "We bought a rice ball from every convenience store in the city and asked six people to choose the best one.",
    cat: "food", kind: "review", pub: "sunday", author: "ishii",
    date: "2036-12-21T09:00", place: "ZUNB test kitchen",
    layout: "split",
    tags: ["rice balls", "Yum Yum", "food test", "shops"],
    body: [
      "Yum Yum's salted salmon rice ball is the best in the city, according to a ZUNB taste test of fourteen brands.",
      "The panel was made up of two taxi drivers, a nurse, a student, a retired sushi chef and our business editor. The labels were removed before the test. Each rice ball was marked for rice, filling, seaweed and how easy it was to open.",
      { facts: "The top three", items: ["1. Yum Yum, salted salmon: \"Fresh, and plenty of filling.\"", "2. Station kiosk, pickled plum: \"Very sour, but good.\"", "3. Yum Yum, tuna: \"I eat this every day anyway.\""] },
      "The lowest score went to a rice ball with a wrapper that none of the panel could open. The retired sushi chef did not give any marks, but he asked if he could take the leftover salmon ones home."
    ]
  },

  {
    id: "midnight-runners",
    title: "The midnight runners of Kanon Park",
    sub: "About ninety people meet in Kanon Park twice a week to run at midnight. The club is free and there are no races.",
    cat: "sport", kind: "news", pub: "sunday", author: "kudo",
    date: "2036-12-07T08:00", place: "Kanon Park",
    layout: "split", focus: "50% 85%",
    tags: ["running", "Kanon Park", "night", "clubs"],
    body: [
      "About ninety people run through Kanon Park at midnight every Tuesday and Friday. It is the largest running club in the city, and it has never held a race.",
      "The club was started by three nurses who finished work at half past eleven and wanted some exercise before bed. Taxi drivers and restaurant staff joined later. Most of the members work evening shifts and cannot go to other clubs.",
      { quote: "Nobody records their time. If you ask somebody how fast they ran, you have to buy everyone noodles.", by: "One of the founders" },
      "New members can join at the north gate at midnight. There is no fee, but runners should bring a torch because half of the lamps in the park are not working."
    ]
  },

  {
    id: "arcade-one-coin",
    title: "The Old Town arcade that has kept its first coin for 31 years",
    sub: "The owner of the last arcade in Old Town still uses the first coin he was ever paid to start the machines each morning.",
    cat: "culture", kind: "news", pub: "sunday", author: "hoshino",
    date: "2036-11-23T08:00", place: "Old Town",
    layout: "split",
    tags: ["arcade", "games", "Old Town", "history"],
    body: [
      "The owner of Old Town's last arcade opens every morning in the same way. He takes a coin out of his shirt pocket, puts it in the oldest machine and plays one game.",
      "It is the first coin a customer ever paid him, 31 years ago. He takes it back out of the machine every night when he closes.",
      "The arcade has twenty-two machines, and nineteen of them work. The owner repairs them himself with parts from the other three.",
      { quote: "Children try to touch the screen and swipe it. I have to show them what a joystick is.", by: "The owner" },
      "The highest score on the machine by the door was set in the arcade's second week. The owner says it is his, but the name on the screen is AAA, so he cannot prove it."
    ]
  },

  {
    id: "higashi-dori-nights",
    title: "Higashi Dori to close for five nights",
    sub: "Resurfacing starts on Monday 29 December. Buses will use Kaigan Dori.",
    cat: "city", kind: "notice", pub: "bulletin", author: "morino",
    date: "2036-12-19T07:00", place: "Higashi Dori",
    layout: "type",
    tags: ["roads", "Higashi Dori", "Kaigan Dori", "transport", "winter"],
    body: [
      "Higashi Dori will be closed between Zaibatsu Odori Boulevard and Kaigan Dori from 22:00 to 05:00 for five nights, starting on Monday 29 December.",
      { facts: "Getting around", items: ["Night buses will use Kaigan Dori and stop at Kanon Park.", "Taxis can use the station forecourt as normal.", "Residents of Panorama Tower and Yokoyama will have access all night."] },
      "The city says the road surface has been badly damaged since October and the work cannot wait until spring."
    ]
  },

  {
    id: "one-name-on-the-deeds",
    title: "The family that owns much of Zaibatsu",
    sub: "A ZUNB investigation found that the Kanzaki Consortium controls dozens of buildings through small companies.",
    cat: "business", kind: "investigation", pub: "sunday", author: "kurosawa",
    date: "2036-11-30T08:00", place: "Business District",
    layout: "wide",
    tags: ["Kanzaki Consortium", "property", "Business District", "Waterfront", "ownership"],
    body: [
      "The Kanzaki Consortium controls far more property in Zaibatsu than its name suggests, a ZUNB investigation has found.",
      "Over five weeks we checked the ownership records of about three hundred buildings between Zaibatsu Station and the Waterfront. Many of them belong to small companies that own only one or two buildings each. A large number of those companies share the same registered address, which belongs to the Kanzaki Consortium.",
      "The consortium is the family business of Akihiko Kanzaki, who was killed at the Lonely Note in August.",
      { h: "How it works" },
      "Each company has a different director, but most of them use the same accountant. This is legal. It also means that tenants often do not know who their landlord is.",
      { gallery: [
        { src: "one-name-on-the-deeds-2.jpg", caption: "" },
        { src: "one-name-on-the-deeds-3.jpg", caption: "" },
        { src: "one-name-on-the-deeds-4.jpg", caption: "" }
      ] },
      { quote: "Our landlord has changed three times in four years, but the same man always comes to collect the rent.", by: "A shopkeeper on Kaigan Dori" },
      "Several tenants said their rent went up in the same month, even though their buildings are officially owned by different companies.",
      "The Kanzaki Consortium said that all of its property is listed in public records. It did not answer our questions about rent."
    ]
  },

  {
    id: "last-train",
    title: "Last train to leave twenty minutes later from January",
    sub: "The final service from Zaibatsu Station will leave at 00:40 after four thousand night workers signed a petition.",
    cat: "city", kind: "news", pub: "bulletin", author: "morino",
    date: "2036-11-25T07:30", place: "Zaibatsu Station",
    layout: "split",
    tags: ["station", "trains", "transport", "night"],
    body: [
      "The last train from Zaibatsu Station will leave at 00:40 from 4 January, twenty minutes later than it does now.",
      "The change follows a petition signed by four thousand people who work late in the Business District. Many restaurants and offices close at midnight, which leaves staff only a few minutes to reach the platform.",
      { quote: "I miss the last train about once a week and have to pay for a taxi. This will save me a lot of money.", by: "A cleaner in the Business District" },
      "The first train of the day will still leave at 5:40. The station's cleaning crew will start twenty minutes later."
    ]
  },

  {
    id: "who-pays-for-the-light",
    title: "Who pays for all that light?",
    sub: "The screens at Zaibatsu Crossing stay on all night. One month on the largest one costs J₵ 412,000.",
    cat: "business", kind: "news", pub: "bulletin", author: "kurosawa",
    date: "2036-11-22T10:15", place: "Zaibatsu Crossing",
    layout: "wide",
    tags: ["Zaibatsu Crossing", "billboards", "advertising", "electricity"],
    body: [
      "The advertising screens at Zaibatsu Crossing are never switched off, and a month on the largest one now costs J₵ 412,000.",
      "Advertisers told ZUNB that the price is worth it because of the evening crowds. The hours between one and five in the morning are included for free, as very few people are there to see them.",
      { photo: "who-pays-for-the-light-2.jpg", caption: "" },
      "The screen owners say they leave the screens on at night because restarting them every day would damage the equipment. Residents have asked the council to have them switched off between one and five.",
      "The council will discuss the request on Thursday."
    ]
  },

  {
    id: "council-dark-hours",
    title: "Council votes against dimming the Crossing at night",
    sub: "A plan to turn down the screens at Zaibatsu Crossing between one and five in the morning lost by one vote.",
    cat: "politics", kind: "news", pub: "bulletin", author: "sena",
    date: "2036-11-27T19:20", place: "City Hall",
    layout: "split",
    tags: ["council", "Zaibatsu Crossing", "billboards", "Seiji Kuronaga", "vote"],
    body: [
      "The council voted on Thursday against a plan to dim the screens at Zaibatsu Crossing at night. It lost by a single vote.",
      "The plan would have applied to every screen between one and five in the morning. Mayor Seiji Kuronaga supported it, and members for the Business District opposed it. The first count was a tie. In the second count, one member changed sides.",
      { quote: "My bedroom is as bright at three in the morning as it is at noon. I have started sleeping in the bathroom.", by: "A resident who spoke at the meeting" },
      "The member who changed sides left before the end of the meeting and did not answer questions. The plan can be put to another vote in the spring."
    ]
  },

  {
    id: "river-path",
    title: "Kanon Park shore path reopens with half its lamps",
    sub: "The path is open again after a year of repairs, but eleven of its twenty-two lamps are not working.",
    cat: "city", kind: "news", pub: "bulletin", author: "morino",
    date: "2036-11-04T09:00", place: "Kanon Park",
    layout: "wide",
    tags: ["Kanon Park", "shore", "path", "lighting"],
    body: [
      "The path around the shore of Kanon Park reopened on Monday after a year of repairs.",
      "Eleven of the twenty-two lamps along the path are still not working. The parks department says it is waiting for parts and expects to have them all on by the new year.",
      "Until then, visitors are advised to bring a torch after dark and to stay on the side of the path away from the water."
    ]
  },

  {
    id: "waterfront-afternoon",
    title: "Nine lots sold to one buyer in an afternoon",
    sub: "A company that was eleven days old bought nine plots of land on the Waterfront for J₵ 38 million.",
    cat: "business", kind: "investigation", pub: "bulletin", author: "kurosawa",
    date: "2036-10-31T11:00", place: "Waterfront",
    layout: "split",
    tags: ["Waterfront", "property", "land", "sale"],
    body: [
      "Nine plots of land on the Waterfront were sold to the same company on the afternoon of 14 October, property records show.",
      "The company paid J₵ 38 million in total. It had been registered only eleven days earlier. It has no website and no listed staff, and its registered address is an office above a noodle shop.",
      { h: "Never advertised" },
      "None of the plots had been put up for sale. Four of the sellers told ZUNB that a man visited them in person and made an offer. They said he already knew how much money they owed the bank.",
      { quote: "He offered the exact amount I needed to pay off my loan. I signed the same day.", by: "The former owner of a boat shed" },
      "The company has not replied to our letters. Staff at the noodle shop said they have never seen anybody go into the office upstairs."
    ]
  },

  {
    id: "yum-yum-night",
    title: "The shop that never closes",
    sub: "Yum Yum in Old Town has stayed open every night for years, including through a flood and two power cuts.",
    cat: "business", kind: "news", pub: "sunday", author: "morino",
    date: "2036-10-19T08:00", place: "Old Town",
    layout: "wide",
    tags: ["Yum Yum", "Old Town", "shops", "night"],
    body: [
      "The Yum Yum on Old Town Street has not closed its doors in years. When we asked to see the key, the staff could not find it.",
      { photo: "yum-yum-night-2.jpg", caption: "" },
      "Between midnight and six the shop serves nurses, taxi drivers, students and people who have missed the last train. The clerk has worked the night shift for four years and knows most of their orders.",
      { quote: "I have seen one robbery and two marriage proposals. One of the proposals was during the robbery.", by: "The night clerk" },
      { gallery: [
        { src: "yum-yum-night-3.jpg", caption: "" },
        { src: "yum-yum-night-4.jpg", caption: "" }
      ] },
      "During last year's flood the staff moved the food to the top shelves and kept serving. The shop's best-selling product is the salted salmon rice ball, which costs J₵ 1.90."
    ]
  },

  {
    id: "outsider-at-city-hall",
    title: "The outsider at City Hall",
    sub: "Seiji Kuronaga moved to Zaibatsu one year ago and knew nobody here. He is now the mayor, and his strangest decisions keep working.",
    cat: "politics", kind: "analysis", pub: "sunday", author: "sena",
    date: "2036-10-05T08:00", place: "City Hall",
    layout: "split",
    tags: ["Seiji Kuronaga", "mayor", "City Hall", "profile"],
    body: [
      "Seiji Kuronaga arrived in Zaibatsu one year ago with no family in the city, no support from its old companies and very little money. He ran for mayor a few months later, and almost nobody expected him to win.",
      "His staff say he starts work at seven, answers letters from residents by hand and usually eats lunch alone at his desk.",
      { h: "The contracts" },
      "In his first month Kuronaga published every contract the city had signed, including the prices. Council members told him it was a serious mistake, because every company would be able to see what the others were being paid.",
      "That was the reason he did it. When the contracts came up for renewal, each company knew the price it had to beat, and the offers came in lower than before. The city now pays about a fifth less for the same work.",
      { quote: "We spent a week telling him why it would never work. He listened to all of it, thanked us and did it anyway.", by: "A member of the council" },
      "Some of the older companies in Zaibatsu are unhappy with him, as they had been charging the city more than anyone else. His critics say he does not explain his plans until they are already under way.",
      "Kuronaga told ZUNB that he would rather be asked about it afterwards. \"If I explain it first, people argue with the idea,\" he said. \"If I do it first, they can argue with the result.\""
    ]
  },

  {
    id: "lonely-note-headquarters",
    title: "Kaiji Oda to stand trial over Lonely Note killing",
    sub: "The case against the Special Investigator has been sent to court, and Police Headquarters has taken over the investigation.",
    cat: "crime", kind: "news", pub: "bulletin", author: "asakura",
    date: "2036-09-16T16:00", place: "Police Headquarters",
    layout: "type", case: "lonely-note",
    tags: ["Lonely Note", "Kaiji Oda", "Akihiko Kanzaki", "trial", "police", "headquarters"],
    body: [
      "Special Investigator Kaiji Oda will stand trial over the death of Akihiko Kanzaki, who was killed at the Lonely Note on 24 August.",
      "Police Headquarters took over the investigation from the Old Town station on Tuesday. A spokeswoman said the case had been moved because officers at the station have worked with Oda.",
      "Witnesses say Oda confronted Kanzaki that night over an alleged attempt to bribe an active officer. Police have not said which officer was involved.",
      "The Lonely Note remains closed while the investigation continues. A date for the trial has not been announced."
    ]
  },

  {
    id: "lonely-note-questions",
    title: "Witnesses describe the fight at the Lonely Note",
    sub: "Two customers who were at the jazz club on 24 August have told ZUNB what they saw and heard before Akihiko Kanzaki was killed.",
    cat: "crime", kind: "investigation", pub: "sunday", author: "asakura",
    date: "2036-09-07T08:00", place: "Sabishi Lane",
    layout: "split", case: "lonely-note",
    tags: ["Lonely Note", "Kaiji Oda", "Akihiko Kanzaki", "bribe", "jazz", "Sabishi Lane", "witnesses"],
    body: [
      "Two people who were at the Lonely Note on the night Akihiko Kanzaki was killed have described a fight between him and Special Investigator Kaiji Oda.",
      { quote: "At first everything seemed so calm. Then I heard a glass break.", by: "A customer who was at the club" },
      "The customer said people got up from their tables and saw a man on the ground being beaten by Oda.",
      { photo: "lonely-note-questions-2.jpg", caption: "" },
      { h: "Shouting about a bribe" },
      "The same customer could not hear everything that was said, but remembers Oda shouting about a bribe. Other witnesses told our reporter that Oda had confronted Kanzaki over an alleged attempt to bribe an active officer.",
      { h: "Gunshots" },
      "The second customer was at the club with friends. He said they heard several loud bangs after the fight started.",
      { quote: "It was amazing. Like a movie scene.", by: "The second customer" },
      "Kanzaki was killed at the club. Neither customer saw exactly what happened between the fight and the gunshots, and police say this is still under investigation."
    ]
  },

  {
    id: "sabishi-lane-morning",
    title: "Sabishi Lane residents react to Lonely Note killing",
    sub: "People gathered outside the jazz club on Monday morning, a few hours after Akihiko Kanzaki was killed there.",
    cat: "city", kind: "news", pub: "bulletin", author: "morino",
    date: "2036-08-25T12:00", place: "Sabishi Lane",
    layout: "type", case: "lonely-note",
    tags: ["Lonely Note", "Akihiko Kanzaki", "jazz", "Sabishi Lane", "residents"],
    body: [
      "Residents of Sabishi Lane gathered outside the Lonely Note on Monday morning, a few hours after Akihiko Kanzaki was killed at the jazz club.",
      "Police had closed the entrance with tape, and officers stayed at the door through the morning. Several residents said they had heard shouting and gunshots shortly before eleven on Sunday night.",
      { quote: "I live two doors away. I thought it was part of the music until I heard people screaming.", by: "A resident of Sabishi Lane" },
      "Shops on the lane opened as usual. Officers asked the crowd to leave at around noon."
    ]
  },

  {
    id: "lonely-note-sealed",
    title: "Akihiko Kanzaki killed at the Lonely Note",
    sub: "Gunshots followed a fight at the Sabishi Lane jazz club on Sunday night. Special Investigator Kaiji Oda was involved.",
    cat: "crime", kind: "news", pub: "bulletin", author: "asakura",
    date: "2036-08-24T23:50", place: "Sabishi Lane",
    layout: "wide", case: "lonely-note",
    tags: ["Lonely Note", "Kaiji Oda", "Akihiko Kanzaki", "Kanzaki Consortium", "bribe", "jazz", "Sabishi Lane", "police"],
    body: [
      "Akihiko Kanzaki of the Kanzaki Consortium was killed on Sunday night at the Lonely Note, a small jazz club on Sabishi Lane. Police have closed the club.",
      "Witnesses say Special Investigator Kaiji Oda confronted Kanzaki over an alleged attempt to bribe an active officer. The argument turned into a fight, and gunshots were heard soon after.",
      { quote: "I looked away for one second and a guy was shot.", by: "A member of staff, posting online at 23:06" },
      "The same member of staff wrote that a chair had been thrown during the fight, and that they had been told to clean up before closing. They also said they were looking for a new job.",
      "What exactly happened in the final moments is still under investigation. Anyone who was at the Lonely Note on Sunday evening is asked to contact the Old Town police station."
    ]
  },

];
