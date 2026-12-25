/* ==========================================================================
   ZUNB: adverts and classifieds.

   ADVERTS
   id      a short name, used in site.js to place it on the front page
   brand   who is advertising
   line    the big words
   text    the small words                                   (optional)
   foot    address, price or hours                           (optional)
   look    slab | wide | fashion | instore | night | jazz | sushi | deco |
           kitchen | quiet | whisper | house
   shape   band (full width, best with a photo) | block (works anywhere, photo on top)
   photo   { src: "ad-name.jpg", focus }  a file in the photos folder.
           The advert is words only until the file is there. (optional)

   Adverts are in colour. The colours of each look are in css/ads.css.
   Every advert also appears on the classifieds page. Section and article
   pages choose one by themselves, so new adverts turn up around the site.
   ========================================================================== */
window.ZUNB = window.ZUNB || {};

ZUNB.ads = [
  { id: "yumyum", brand: "Yum Yum", line: "Open all night.", text: "Rice balls, hot coffee and cold noodles at any hour.", foot: "Old Town Street, by the gate", look: "slab", shape: "band", photo: { src: "ad-yumyum.jpg" } },
  { id: "midori", brand: "Midori no Hi", line: "Order for four. Come alone.", text: "Gyoza, katsu curry and ramen, in portions big enough to share. You don't have to share.", foot: "Japanese restaurant, by Sabishi Lane. Open 11:00 to 23:00.", look: "kitchen", shape: "block", photo: { src: "ad-midori.jpg" } },
  { id: "beanbrew", brand: "Bean Brew", line: "Stronger than your alarm.", text: "Fresh coffee from 5:30, before the first train.", foot: "Business District", look: "wide", shape: "block", photo: { src: "ad-beanbrew.jpg" } },
  { id: "befashion", brand: "BE Fashion", line: "Be late. Be worth it.", text: "The winter collection, for everyone who says ten minutes and takes an hour.", foot: "On the way from the Crossing to Old Town", look: "fashion", shape: "band", photo: { src: "ad-befashion.jpg", focus: "50% 45%" } },
  { id: "befashion-instore", brand: "BE Fashion", line: "Dress like you have somewhere to be.", text: "The red coat, the evening dress, the printed jeans and the trench, all in store this week.", foot: "Open until 22:00", look: "instore", shape: "band", photo: { src: "ad-befashion-instore.jpg", focus: "50% 40%" } },
  { id: "befashion-night", brand: "BE Fashion", line: "Be hard to miss.", text: "The pink fur jacket. Your friends will never lose you in a crowd again.", foot: "J₵ 92, in store now", look: "night", shape: "block", photo: { src: "ad-befashion-night.jpg", focus: "50% 20%" } },
  { id: "lonelynote", brand: "The Lonely Note", line: "Come for the WubWub. Stay for the jazz.", text: "The WubWub is our most popular drink. It is sweet, cold and stronger than it looks.", foot: "Sabishi Lane. Open again, with live jazz every night from 19:00.", look: "jazz", shape: "block", photo: { src: "ad-lonelynote.jpg" } },
  { id: "atomic", brand: "Atomic Automat", line: "Home of the Chubbi Burger.", text: "Two patties, melted cheese and teriyaki sauce. Take extra napkins.", foot: "Zaibatsu Crossing. Open 24 hours.", look: "wide", shape: "band", photo: { src: "ad-atomic.jpg", focus: "100% 60%" } },
  { id: "comedy", brand: "The Quiet Room", line: "Please laugh quietly", text: "Stand-up comedy every night at 19:30. There are people asleep upstairs.", foot: "Behind the plaza at Zaibatsu Crossing", look: "deco", shape: "block" },
  { id: "kappo", brand: "Kappo Sushi", line: "Sit down. The chef has decided.", text: "You may ask for the toilet, but it is already occupied by a Frenchman.", foot: "Old Town. Eight seats, at 18:00 and 20:30.", look: "sushi", shape: "block", photo: { src: "ad-kappo.jpg" } },
  { id: "hotsprings", brand: "Hotsprings", line: "Leave your phone in the shoe locker.", text: "Outdoor hot baths with a view of the bay.", foot: "Kanon Park. Open 06:00 to midnight, J₵ 6.00", look: "quiet", shape: "band", photo: { src: "ad-hotsprings.jpg" } },
  { id: "quick", brand: "Quick", line: "Get home before your food gets cold.", text: "The new Quick coupe is in the showroom now.", foot: "Showroom by Zaibatsu Odori Boulevard", look: "wide", shape: "band", photo: { src: "ad-quick.jpg" } },
  { id: "house", brand: "ZUNB", line: "Your advert could be here.", text: "Advertise your shop, show or service in ZUNB.", foot: "See how to place one on the classifieds page", look: "house", shape: "block" }
];

/* group: jobs | homes | sale | lost | notices | personal */
ZUNB.classifiedGroups = { jobs: "Jobs", homes: "Homes", sale: "For sale", lost: "Lost and found", notices: "Notices", personal: "Personal" };

ZUNB.classifieds = [
  { group: "jobs", title: "Night clerk", text: "Yum Yum, Old Town. Midnight to 08:00, five nights a week. You must be able to stay awake.", box: 114 },
  { group: "lost", title: "Found: one umbrella", text: "Black with a wooden handle, left at Bean Brew. Three people have claimed it so far, so please describe the handle.", box: 131 },
  { group: "homes", title: "Room to let, Sabishi Lane", text: "One room with a window facing east, J₵ 410 a month. It is above a bakery, so you will always be hungry.", box: 102 },
  { group: "sale", title: "Blackout curtains", text: "Used once. They do not block the screens at Zaibatsu Crossing. J₵ 15.", box: 127 },
  { group: "personal", title: "18:10 train, third carriage", text: "You were reading and I was pretending to read. I will be in the same carriage on Friday.", box: 140 },
  { group: "jobs", title: "Ball retriever, weekends", text: "For rooftop football. You will fetch the balls that fall eleven floors to the street. Good knees needed.", box: 119 },
  { group: "notices", title: "Piano practice", text: "To everyone in the Manor building: sorry about the noise. My exam is on 20 January and it will stop after that. Flat 6.", box: 108 },
  { group: "sale", title: "Rice cooker", text: "The same model as the rooftop cup trophy. You can tell people you won it. J₵ 30.", box: 133 },
  { group: "lost", title: "Lost: grey cat", text: "Answers to Tuesday. Last seen asleep on the counter at Yum Yum.", box: 122 },
  { group: "homes", title: "Office, Business District", text: "Fourteenth floor, with a partial view of the bay. J₵ 2,900 a month.", box: 105 },
  { group: "personal", title: "To the driver of the red car", text: "You flashed your lights at me on the bay road last week. Please do it again. My friends do not believe me.", box: 144 },
  { group: "jobs", title: "Gyoza folder, Midori no Hi", text: "You will need to fold two hundred an hour. Free lunch every day, which will be gyoza.", box: 116 },
  { group: "notices", title: "Kanon Park lamps", text: "Eleven of the twenty-two lamps on the shore path are not working. Please bring a torch after dark.", box: 101 },
  { group: "sale", title: "Arcade machine, not working", text: "J₵ 20. It is very heavy, so bring friends to help you carry it. Collect from Old Town.", box: 129 },
  { group: "lost", title: "Found: a key", text: "Small brass key, found on the stairs at Zaibatsu Station on Tuesday. Tell us what it opens and you can have it back.", box: 137 },
  { group: "personal", title: "Chess partner wanted", text: "Kanon Park, Sundays. My last partner moved to Tokyo in the middle of a game he was losing.", box: 142 },
  { group: "homes", title: "Flatmate, Old Town", text: "I work nights, so I am looking for somebody who works days. J₵ 300 a month.", box: 110 },
  { group: "notices", title: "Snow shovels", text: "The council has forty to lend. Collect one from the front desk at City Hall and return it before spring.", box: 103 }
];
