export interface GoldSection {
  heading: string;
  paragraphs: string[];
}

export interface GoldFaq {
  question: string;
  answer: string;
}

export interface GoldExcursion {
  slug: string;
  masterProductId: string;
  positioning: string;
  introduction: string[];
  love: string[];
  itinerary: GoldSection[];
  faqs: GoldFaq[];
  practical: string[];
  cancellation: string;
  prices: string[];
  hero: string;
  heroAlt: string;
  supporting: { src: string; alt: string }[];
  acknowledgement: string;
}

const CANCEL14 =
  "You can cancel for a full refund more than 14 days before the excursion. From 14 days before the excursion, the payment is not refunded, unless we cannot provide it.";

const CANCEL7 =
  "Free cancellation up to 7 days before your excursion. Cancellations made within 7 days of departure are non-refundable. If we are unable to confirm your excursion after payment, you will receive a full refund.";

export const GOLD: Record<string, GoldExcursion> = {
  "swim-with-turtles-tour": {
    slug: "swim-with-turtles-tour",
    masterProductId: "WAT-BRB-BGI-TURTLE-001",
    positioning: "Editor's Choice",
    introduction: [
      "Imagine slipping into the warm, turquoise waters of the Caribbean and discovering a sea turtle swimming nearby.",
      "Spend a wonderful day on the beautiful shores of Carlisle Bay, combining relaxation on one of Barbados' finest beaches with an exciting snorkelling adventure.",
      "Discover colourful tropical fish, explore the underwater world of a historic shipwreck and enjoy the chance to encounter magnificent sea turtles in their natural habitat.",
      "With a beach lounger, umbrella and welcome drink waiting for you, this excursion combines Caribbean adventure with plenty of time to simply relax.",
    ],
    love: [
      "Spend the day on the beautiful shores of Carlisle Bay.",
      "Enjoy a 90-minute snorkelling boat excursion.",
      "Discover an underwater shipwreck.",
      "Experience the chance to swim alongside wild sea turtles.",
      "Relax with an included beach chair and umbrella.",
      "Enjoy a complimentary welcome drink.",
      "Convenient transfers from Bridgetown cruise pier.",
    ],
    itinerary: [
      {
        heading: "Welcome to Carlisle Bay",
        paragraphs: [
          "Arrive at a beautiful beachfront location overlooking the sparkling Caribbean Sea. Settle into your beach chair, enjoy your welcome drink and take in the wonderful surroundings.",
        ],
      },
      {
        heading: "Discover the underwater world",
        paragraphs: [
          "Board your snorkelling boat directly from the beach and explore a fascinating shipwreck beneath the clear waters. Look out for colourful fish and other marine life.",
        ],
      },
      {
        heading: "An unforgettable turtle encounter",
        paragraphs: [
          "Visit a separate snorkelling location where sea turtles are frequently seen. Enjoy the opportunity to observe these remarkable creatures in their natural environment. Wildlife encounters cannot be guaranteed.",
        ],
      },
      {
        heading: "Your Caribbean beach escape",
        paragraphs: [
          "Spend the remainder of your beach time swimming, sunbathing or enjoying refreshments from the beachfront restaurant before your scheduled return transfer.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will I definitely see sea turtles?",
        answer: "Sea turtles are frequently encountered in Carlisle Bay, but they are wild animals and sightings cannot be guaranteed.",
      },
      {
        question: "Do I need to be able to swim?",
        answer: "Yes. Snorkelling takes place from a boat, and guests must be able to swim and climb back aboard using a ladder. Flotation vests are available.",
      },
      {
        question: "Can children join the excursion?",
        answer: "The minimum age for snorkelling is five years. Guests under 18 must be accompanied by an adult.",
      },
      {
        question: "Is lunch included?",
        answer: "A welcome drink is included. Lunch and additional refreshments can be purchased at the beach facility.",
      },
      {
        question: "What should I bring?",
        answer: "Swimwear, a beach towel, sunscreen, sunglasses, suitable footwear and spending money.",
      },
      {
        question: "Is snorkelling equipment included?",
        answer: "Confirm the equipment supplied with your reservation. Fins are not included.",
      },
    ],
    practical: [
      "This excursion is moderate. It is not suitable for guests with walking difficulties, and it is not wheelchair accessible.",
      "Guests who snorkel must be able to swim, pull themselves up the boat ladder, and sign a waiver. The minimum age to snorkel is 5. Guests under 18 are with an adult. Flotation vests are available.",
      "Child safety seats are required by law for infants up to 3. A seat can be requested with your booking, or you may bring your own if it belts into the vehicle.",
      "Pick-up from the Bridgetown cruise pier is 8:45 AM, returning about 2:20 PM; 10:00 AM, returning about 3:50 PM; or 10:45 or 11:00 AM, returning about 4:40 PM. Times are Barbados local time. The published duration is 6 hours. Whether the excursion fits your ship is decided from the pick-up and return for that departure, not from the duration alone.",
      "Every guest's first and last name is required before payment.",
    ],
    cancellation: CANCEL14,
    prices: ["Adults (13+) — $139", "Children (3–12) — $76", "Infants (0–2) — not booked online"],
    hero: "/images/carlisle-bay-overview.jpg",
    heroAlt: "Carlisle Bay, Barbados, the beach and water for this excursion.",
    supporting: [
      {
        src: "/images/hawksbill-turtle.jpg",
        alt: "Illustrative photograph of a hawksbill turtle, taken off the coast of Saba. This is not a photograph of Carlisle Bay.",
      },
      { src: "/images/carlisle-bay-beach.jpg", alt: "Palm trees and beach loungers on the sand at Carlisle Bay." },
    ],
    acknowledgement:
      "I understand that snorkelling is from a boat, that guests who snorkel must be able to swim and climb the ladder, that the minimum snorkel age is 5, that guests under 18 are with an adult, that a waiver is required, and that seeing a turtle cannot be guaranteed.",
  },
  "highlights-of-barbados": {
    slug: "highlights-of-barbados",
    masterProductId: "WAT-BRB-BGI-HIGHLIGHTS-001",
    positioning: "Best for first-time visitors",
    introduction: [
      "There is so much more to Barbados than its beautiful beaches.",
      "Discover a wonderfully diverse island of rolling green hills, dramatic Atlantic coastlines, historic churches and colourful Caribbean communities on this four-hour small group excursion.",
      "From the breathtaking views at Cherry Tree Hill to the extraordinary rock formations of Bathsheba, this experience reveals a side of Barbados that many cruise passengers never get to see.",
      "With fascinating stories of the island's heritage along the way, it's a wonderful introduction to Barbados and its people.",
    ],
    love: [
      "Enjoy a more personal small group sightseeing experience.",
      "Admire panoramic views from Cherry Tree Hill.",
      "Discover the rugged Atlantic coastline at Bathsheba.",
      "See the historic Morgan Lewis Windmill.",
      "Visit St John's Parish Church.",
      "Discover the military heritage of the Garrison Historic Area.",
      "Explore the island in just four hours.",
    ],
    itinerary: [
      {
        heading: "Barbados from above",
        paragraphs: [
          "Enjoy sweeping views across the island's eastern countryside from Cherry Tree Hill. Continue to the historic Morgan Lewis Windmill for a memorable photographic stop.",
        ],
      },
      {
        heading: "The spectacular Atlantic coast",
        paragraphs: [
          "Journey through Cattlewash towards Bathsheba, where enormous rock formations rise from the ocean and Atlantic waves roll towards the shore.",
        ],
      },
      {
        heading: "History with a view",
        paragraphs: [
          "Visit the historic St John's Parish Church, beautifully positioned overlooking the eastern coastline.",
        ],
      },
      {
        heading: "Discover Barbados' heritage",
        paragraphs: [
          "Travel through the parish of St George, passing Gun Hill and its famous White Lion carving. Discover the history of the Garrison area and St Ann's Fort before travelling through Bridgetown on your return to the cruise port.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is this a good excursion for first-time visitors?",
        answer: "Yes. It combines the island's most distinctive scenery with history and culture in a compact four-hour experience.",
      },
      {
        question: "Does this excursion include beach time?",
        answer: "No dedicated beach break is included. Choose Bajan Paradise if you would like to combine island sightseeing with time on the beach.",
      },
      {
        question: "Is food included?",
        answer: "Food and drinks are not included.",
      },
      {
        question: "How physically demanding is the excursion?",
        answer: "The activity level is easy, but guests must be able to walk and enter and exit the vehicle independently. The excursion is not suitable for guests with walking difficulties or wheelchair users.",
      },
      {
        question: "Where does the excursion start?",
        answer: "The excursion departs from Bridgetown cruise pier. Your confirmed reservation will include the meeting instructions.",
      },
    ],
    practical: [
      "The supplier publishes this as a 4-hour excursion. It is easy, and guests must be able to get in and out of the transportation.",
      "Child safety seats are required by law for infants up to 3. A seat can be requested with your booking, or you may bring your own if it belts into the vehicle.",
      "Every guest's first and last name is required before payment.",
    ],
    cancellation: CANCEL14,
    prices: ["Adults (13+) — $120", "Children (3–12) — $77", "Infants (0–2) — not booked online"],
    hero: "/images/bathsheba.jpg",
    heroAlt: "The Atlantic coast at Bathsheba, Barbados, with palms and rock formations.",
    supporting: [
      { src: "/images/cherry-tree-hill.jpg", alt: "Green hills at Cherry Tree Hill, Barbados." },
      { src: "/images/morgan-lewis-windmill.jpg", alt: "Morgan Lewis Windmill in Barbados." },
      { src: "/images/st-johns-church.jpg", alt: "St John's Parish Church, Barbados." },
    ],
    acknowledgement:
      "I understand that guests must be able to walk and to get in and out of the vehicle, and that this excursion is not suitable for guests with walking difficulties or wheelchair users.",
  },
  "barbados-beach-day": {
    slug: "barbados-beach-day",
    masterProductId: "WAT-BRB-BGI-BEACH-001",
    positioning: "Best beach escape",
    introduction: [
      "Some days are simply made for the beach.",
      "Feel the warm Caribbean sunshine, dip your toes into soft white sand and discover the wonderfully clear waters of Carlisle Bay.",
      "Spend your Barbados cruise day at Savvy on the Bay, a beachfront destination where you can relax with a refreshing drink, enjoy a swim or simply watch the world go by.",
      "With your transfers and beach facilities arranged, all you need to do is decide how you want to spend your time in paradise.",
    ],
    love: [
      "Relax on the beautiful white sands of Carlisle Bay.",
      "Enjoy access to beach loungers and shared umbrellas.",
      "Refresh yourself with an included drink.",
      "Swim in the clear Caribbean waters.",
      "Enjoy convenient beach facilities, showers and washrooms.",
      "Travel from the cruise pier with scheduled return transport.",
    ],
    itinerary: [
      {
        heading: "Your journey to the beach",
        paragraphs: ["Travel from Bridgetown cruise pier to the beautiful Carlisle Bay coastline."],
      },
      {
        heading: "Make yourself comfortable",
        paragraphs: [
          "Arrive at Savvy on the Bay and settle in for a relaxing Caribbean beach day. Take a dip in the sea or find a comfortable spot beneath a shared umbrella.",
        ],
      },
      {
        heading: "Enjoy Barbados at your own pace",
        paragraphs: [
          "Spend your time swimming, relaxing and enjoying the beachfront atmosphere. Food, additional drinks and optional activities can be purchased locally.",
        ],
      },
      {
        heading: "Return to Bridgetown",
        paragraphs: ["Meet your scheduled transfer back to the cruise port."],
      },
    ],
    faqs: [
      {
        question: "Are beach loungers and umbrellas included?",
        answer: "Access to loungers and shared umbrellas is included under the beach facility arrangements.",
      },
      {
        question: "Is lunch included?",
        answer: "No. Food and additional refreshments can be purchased locally.",
      },
      {
        question: "Does this include swimming with turtles?",
        answer: "No organised turtle snorkelling trip is included. Choose our Barbados Beach Day & Turtle Swim excursion for that experience.",
      },
      {
        question: "Can I stay longer at the beach?",
        answer: "Guests choosing to stay beyond their scheduled return transfer must arrange their own transport to the cruise port and allow sufficient time before all aboard.",
      },
      {
        question: "What should I bring?",
        answer: "Swimwear, a beach towel, sunscreen, sunglasses, a hat and spending money.",
      },
    ],
    practical: [
      "This excursion is easy. The supplier cannot accommodate wheelchairs or scooters. Guests must be able to get in and out of the vehicle.",
      "Children under the age of 3 are free.",
      "Pick-up from the Bridgetown cruise pier is 8:45 AM, returning about 2:20 PM; 10:00 AM, returning about 3:50 PM; or 10:45 or 11:00 AM, returning about 4:40 PM. Times are Barbados local time. The published duration is 6 hours. Whether the excursion fits your ship is decided from the pick-up and return for that departure, not from the duration alone.",
      "Child safety seats are required by law for infants up to 3. A seat can be requested with your booking, or you may bring your own if it belts into the vehicle.",
      "Every guest's first and last name is required before payment.",
    ],
    cancellation: CANCEL14,
    prices: ["Adults (13+) — $76", "Children (3–12) — $54", "Infants (0–2) — Free"],
    hero: "/images/carlisle-bay-hughes.jpg",
    heroAlt: "Carlisle Bay beach in Barbados, with sand, palms, umbrellas and clear water.",
    supporting: [
      { src: "/images/carlisle-bay-beach.jpg", alt: "Loungers and palms on Carlisle Bay beach." },
      { src: "/images/carlisle-bay-overview.jpg", alt: "Carlisle Bay from the hillside, with the beach and boats." },
    ],
    acknowledgement:
      "I understand that this beach day cannot take wheelchairs or scooters, that guests must be able to get in and out of the vehicle, and that anyone who stays after the scheduled return makes their own way back to the ship.",
  },
  "bajan-paradise": {
    slug: "bajan-paradise",
    masterProductId: "WAT-BRB-BGI-BAJAN-001",
    positioning: "The best of both worlds",
    introduction: [
      "Can't decide between exploring Barbados and spending the day on a beautiful Caribbean beach? With Bajan Paradise, you can enjoy both.",
      "Discover the island's spectacular eastern coastline, historic landmarks and lush tropical countryside before spending a relaxing afternoon beside the turquoise waters of Carlisle Bay.",
      "Travel in a small group, hear fascinating stories from your driver guide and experience the extraordinary contrast between the wild Atlantic coast and the calm Caribbean shoreline.",
      "It's a wonderful way to experience the scenery, culture and laid-back charm of Barbados in a single day.",
    ],
    love: [
      "Discover Barbados in a small group.",
      "Admire the views from Cherry Tree Hill.",
      "See Morgan Lewis Windmill and the dramatic coastline of Bathsheba.",
      "Discover the historic St John's Parish Church.",
      "Travel through the Garrison Historic Area.",
      "Enjoy approximately two hours at Carlisle Bay.",
      "Relax with an included beach chair, umbrella and welcome drink.",
    ],
    itinerary: [
      {
        heading: "Discover the island's scenic countryside",
        paragraphs: [
          "Journey through the heart of Barbados towards Cherry Tree Hill, where beautiful views stretch across the island's eastern landscape. Stop for photographs at Morgan Lewis Windmill.",
        ],
      },
      {
        heading: "Experience the wild Atlantic coast",
        paragraphs: [
          "Discover Cattlewash and Bathsheba, with its extraordinary coastal rock formations and powerful ocean waves.",
        ],
      },
      {
        heading: "Discover the stories of Barbados",
        paragraphs: [
          "Visit St John's Parish Church before travelling through St George and past Gun Hill. Continue through the historic Garrison area towards the island's western coastline.",
        ],
      },
      {
        heading: "Relax beside the Caribbean Sea",
        paragraphs: [
          "Arrive at Carlisle Bay, where a beach chair, umbrella and welcome drink await. Enjoy approximately two hours to swim, relax or explore the beachfront.",
          "Optional water activities and snorkelling excursions can be purchased locally.",
        ],
      },
      {
        heading: "Return through Bridgetown",
        paragraphs: ["Enjoy a final glimpse of the island's capital before returning to the cruise port."],
      },
    ],
    faqs: [
      {
        question: "How is this different from Highlights of Barbados?",
        answer: "Bajan Paradise combines scenic island sightseeing with approximately two hours of beach time. Highlights of Barbados is a shorter four-hour sightseeing experience without a dedicated beach break.",
      },
      {
        question: "Is lunch included?",
        answer: "No. A welcome drink is included, and food can be purchased at the beach facility.",
      },
      {
        question: "Is the turtle snorkelling trip included?",
        answer: "No. Optional snorkelling trips can be purchased locally, subject to availability.",
      },
      {
        question: "Do I have to swim?",
        answer: "No. You are welcome to relax on the beach instead. Swimming is at your own risk, and lifeguards are not provided under the supplier's arrangements.",
      },
      {
        question: "Is this a small group excursion?",
        answer: "Yes. The supplier operates this as a small group sightseeing experience.",
      },
    ],
    practical: [
      "The supplier publishes this as 6 hours 30 minutes. It is moderate. It is not suitable for guests with walking difficulties, and it is not wheelchair accessible.",
      "Child safety seats are required by law for infants up to 3. A seat can be requested with your booking, or you may bring your own if it belts into the vehicle.",
      "Every guest's first and last name is required before payment.",
    ],
    cancellation: CANCEL14,
    prices: ["Adults (13+) — $121", "Children (3–12) — $98", "Infants (0–2) — not booked online"],
    hero: "/images/bathsheba.jpg",
    heroAlt: "Atlantic rock formations and palms at Bathsheba, Barbados.",
    supporting: [
      { src: "/images/morgan-lewis-windmill.jpg", alt: "Morgan Lewis Windmill." },
      { src: "/images/carlisle-bay-overview.jpg", alt: "The calm water of Carlisle Bay, where the excursion spends about two hours." },
      { src: "/images/st-johns-church.jpg", alt: "St John's Parish Church, Barbados." },
    ],
    acknowledgement:
      "I understand that swimming is optional and at my own risk, that lifeguards are not provided, and that this excursion is not suitable for guests with walking difficulties or wheelchair users.",
  },
  "harrisons-cave-tour": {
    slug: "harrisons-cave-tour",
    masterProductId: "WAT-BRB-BGI-CAVE-001",
    positioning: "Barbados' spectacular underground wonder",
    introduction: [
      "Beneath the lush green countryside of Barbados lies an extraordinary world of illuminated caverns, sparkling underground streams and magnificent limestone formations.",
      "Discover the spectacular Harrison's Cave aboard an electric tram, travelling through a hidden landscape shaped by nature over thousands of years.",
      "Marvel at dramatic stalactites, towering stalagmites and beautiful emerald pools as experienced guides reveal the fascinating history of one of the Caribbean's most remarkable natural attractions.",
      "This three-hour experience offers a completely different side of Barbados, with plenty of time left to enjoy the rest of your day ashore.",
    ],
    love: [
      "Discover one of Barbados' most celebrated natural attractions.",
      "Explore spectacular underground caverns by electric tram.",
      "Admire beautifully illuminated limestone formations.",
      "Learn about the cave's fascinating natural history.",
      "Enjoy a small group excursion with convenient cruise pier transfers.",
    ],
    itinerary: [
      {
        heading: "Journey into the heart of Barbados",
        paragraphs: ["Leave Bridgetown behind and travel inland through the island's green countryside towards Harrison's Cave."],
      },
      {
        heading: "Enter a hidden underground world",
        paragraphs: [
          "Board your electric tram and discover magnificent caverns filled with remarkable limestone formations, underground streams and sparkling pools.",
          "Your guide reveals the natural processes that have shaped this extraordinary landscape.",
        ],
      },
      {
        heading: "Discover the story behind the caves",
        paragraphs: [
          "An educational video is available before or after the cave experience, depending on the attraction's operating arrangements.",
        ],
      },
      {
        heading: "Return to Bridgetown",
        paragraphs: ["Rejoin your transport for the journey back to the cruise pier."],
      },
    ],
    faqs: [
      {
        question: "Do I need to walk through the entire cave?",
        answer: "No. The main cave experience takes place aboard an electric tram, although some walking and vehicle access are required.",
      },
      {
        question: "How long is the cave visit?",
        answer: "The underground experience normally takes approximately 35 to 45 minutes. The complete shore excursion lasts three hours.",
      },
      {
        question: "Is this excursion suitable for families?",
        answer: "The tram experience makes this an appealing option for families. Children under 16 must travel with an adult.",
      },
      {
        question: "What should I wear?",
        answer: "Comfortable clothing and shoes with good grip are recommended. You may also appreciate a light layer inside the cave.",
      },
      {
        question: "Is the excursion wheelchair accessible?",
        answer: "No. This particular organised excursion is not wheelchair accessible.",
      },
    ],
    practical: [
      "The supplier publishes this as a 3-hour excursion. It is easy. Some walking and vehicle access are required. It is not wheelchair accessible. Children under 16 travel with an adult.",
      "Child safety seats are required by law for infants up to 3. A seat can be requested with your booking, or you may bring your own if it belts into the vehicle.",
      "Every guest's first and last name is required before payment.",
      "A licensed photograph of the tram itself was not available. The pictures show the cave formations and an underground pool.",
    ],
    cancellation: CANCEL7,
    prices: ["Adults (12+) — $142", "Children (3–11) — $122", "Infants (0–2) — not booked online"],
    hero: "/images/harrisons-cave-pool.jpg",
    heroAlt: "An illuminated underground pool inside Harrison's Cave, Barbados.",
    supporting: [
      { src: "/images/harrisons-cave-formations.jpg", alt: "Limestone formations inside Harrison's Cave." },
      { src: "/images/harrisons-cave-third.jpg", alt: "Columns and flowstone inside Harrison's Cave." },
    ],
    acknowledgement:
      "I understand that this excursion is not wheelchair accessible, that some walking and vehicle access are required, and that children under 16 travel with an adult.",
  },
};

export function goldFor(slug: string): GoldExcursion | undefined {
  return GOLD[slug];
}
