export interface Guide {
  slug: string;
  title: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  intro: string;
  sections: { heading: string; content: string }[];
  relatedTours: string[];
  relatedGuides: string[];
  /** Optional in-site product bridge (not an off-site jump). */
  commercialBridge?: { heading: string; body: string; ctaLabel: string; tourSlug: string };
}

export const guides: Guide[] = [
  {
    slug: 'barbados-port-guide',
    title: 'Barbados Port Guide — Bridgetown Cruise Terminal for Passengers',
    metaDescription:
      'Complete Bridgetown cruise port guide for Barbados. Terminal layout, walking distances, taxis, Carlisle Bay proximity, safety tips, and return-to-ship advice for cruise passengers.',
    image: '/images/bridgetown-port.jpg',
    imageAlt:
      'Cruise ships docked at Bridgetown Barbados cruise port with turquoise Caribbean water — port guide for cruise ship passengers.',
    intro:
      'Bridgetown is the capital of Barbados and the primary cruise port on the island. Most Eastern and Southern Caribbean itineraries dock at the Bridgetown Cruise Terminal, placing you within walking distance of UNESCO-listed historic Bridgetown and the turquoise waters of Carlisle Bay.',
    sections: [
      {
        heading: 'Where Is the Bridgetown Cruise Port?',
        content:
          'The Bridgetown Cruise Terminal sits on the southwest coast of Barbados, along the Carlisle Bay waterfront. Your ship docks steps from the terminal building, which houses duty-free shops, tour meeting points, and taxi stands. The port address area is commonly referred to as the Deep Water Harbour — look for signage directing you to "Port" or "Cruise Terminal" when exiting the ship.',
      },
      {
        heading: 'Walking Around Bridgetown',
        content:
          'Historic Bridgetown and its Garrison are a UNESCO World Heritage Site. From the cruise terminal, you can walk 10–15 minutes to downtown shops on Broad Street, the Chamberlain Bridge, and Independence Square. Streets are generally flat and pedestrian-friendly during daylight hours. For a self-guided stroll, head south along the waterfront toward Carlisle Bay or north into the city centre for rum shops, local crafts, and cafes.',
      },
      {
        heading: 'How Far Is Carlisle Bay from the Cruise Port?',
        content:
          'Carlisle Bay is approximately 1.5 miles (2.4 km) from the Bridgetown cruise terminal — about 10–15 minutes on foot along the waterfront, or 5 minutes by taxi (confirm the fare before you leave). This makes Carlisle Bay the most convenient beach for cruise passengers who want sand and snorkelling without a tour bus.',
      },
      {
        heading: 'Taxi and Transportation Tips',
        content:
          'Licensed taxis queue at the cruise terminal. Fares are usually quoted in Barbados dollars (BBD) but US dollars are widely accepted at 2:1. Agree on a fare before departing, or ask for metered service. Shared minibus routes run across the island but are less predictable for tight cruise schedules — book a shore excursion or private taxi when timing matters. Ride-hailing is limited; taxis remain the primary option.',
      },
      {
        heading: 'Return-to-Ship Timing',
        content:
          'Plan to be back at the Bridgetown pier 60–90 minutes before your published all-aboard time. Traffic around Bridgetown is usually light, but tour delays and afternoon showers happen. Shore excursions booked through reputable operators include return-timing policies offered by many operators. If exploring independently, set a phone alarm and keep your ship\'s pier location card with you.',
      },
      {
        heading: 'Currency, Weather, and Practical Info',
        content:
          'Barbados uses the Barbadian dollar (BBD), fixed at roughly 2 BBD per 1 USD. Credit cards work at major shops; carry small cash for taxis and market vendors. Weather is tropical year-round — mid-80s°F (29°C) with brief showers possible June through November. Dry season runs December through April. English is the official language. Cruise passengers staying under 24 hours typically do not need a visa; check your nationality\'s requirements for longer stays.',
      },
    ],
    relatedTours: ['barbados-beach-day', 'highlights-of-barbados', 'barbados-food-and-heritage-tour'],
    relatedGuides: ['one-day-in-barbados-from-a-cruise-ship', 'carlisle-bay-guide', 'is-barbados-safe-for-cruise-passengers'],
  },
  {
    slug: 'one-day-in-barbados-from-a-cruise-ship',
    title: 'One Day in Barbados from a Cruise Ship — Sample Itineraries',
    metaDescription:
      'How to spend one day in Barbados from your cruise ship. Sample itineraries for 4-hour, 6-hour, and full port days from Bridgetown with beaches, caves, and culture.',
    image: '/images/bathsheba-coast.jpg',
    imageAlt:
      'Barbados east coast scenery for cruise passengers planning one day ashore from Bridgetown port.',
    intro:
      'Barbados rewards cruise passengers with compact geography and diverse experiences — beaches, caves, rum, and culture all within reach of Bridgetown. How you spend your day depends on how many hours your ship is in port.',
    sections: [
      {
        heading: '4–5 Hour Port Day (Half Day)',
        content:
          'With limited time, stay close to Bridgetown. Option A: Harrison\'s Cave Tour (3 hours) — Barbados\' must-see natural wonder with cruise-friendly return planning. Option B: Highlights of Barbados (4 hours) for a scenic island overview. Option C: Food and Heritage walking tour (2.5 hours) plus independent shopping on Broad Street. Avoid long drives to the east coast on short days.',
      },
      {
        heading: '6–7 Hour Port Day (Standard)',
        content:
          'The sweet spot for Barbados. Book Bajan Paradise or Swim with Turtles for a balanced sightseeing-and-beach day. Alternatively, combine Harrison\'s Cave in the morning with a taxi to Carlisle Bay for an independent afternoon swim. Mount Gay Rum tasting fits neatly into a 6-hour window with time for lunch in Bridgetown.',
      },
      {
        heading: '8+ Hour Port Day (Full Day)',
        content:
          'Maximise a full Caribbean day with a fishing charter, full island discovery tour, or beach-and-turtle snorkel combo. East-coast scenic drives to Bathsheba pair well with morning cave visits. Save Oistins Fish Fry for evening — only if your ship overnights; day callers should book the Oistins food tour instead.',
      },
      {
        heading: 'Best Tours by Traveller Type',
        content:
          'Families: Swim with Turtles, Barbados Beach Day, Harrison\'s Cave. Couples: Bajan Paradise, Mount Gay Rum, private fishing charter. First-time visitors: Highlights of Barbados, Harrison\'s Cave, Food and Heritage. Adventure seekers: Discover Scuba, fishing charter, Carlisle Bay snorkel. Rainy day: Harrison\'s Cave, Food and Heritage, Mount Gay Rum (mostly indoor).',
      },
      {
        heading: 'Independent vs. Organised Excursions',
        content:
          'Carlisle Bay and downtown Bridgetown are easily explored without a tour. Harrison\'s Cave, east-coast drives, and turtle snorkel boats benefit from organised transfers that plan an on-time return buffer. See our guide on exploring without an excursion for honest pros and cons.',
      },
    ],
    relatedTours: ['highlights-of-barbados', 'bajan-paradise', 'harrisons-cave-tour'],
    relatedGuides: ['barbados-port-guide', 'best-barbados-shore-excursions', 'can-you-explore-barbados-without-an-excursion'],
  },
  {
    slug: 'best-barbados-shore-excursions',
    title: 'Best Barbados Shore Excursions — Top Picks for Cruise Passengers',
    metaDescription:
      'The best Barbados shore excursions ranked for cruise passengers. Top tours for families, couples, first-timers, beaches, snorkelling, culture, and rainy days from Bridgetown.',
    image: '/images/hero-carlisle-bay.jpg',
    imageAlt:
      'Carlisle Bay Barbados — best shore excursions for cruise passengers visiting Bridgetown port.',
    intro:
      'Swim alongside sea turtles in the warm Caribbean Sea, discover spectacular underground caverns or explore the island\'s beautiful coastline and colourful history. Whether you dream of relaxing on soft white sand, discovering the real Barbados with a local guide or sharing an unforgettable adventure with your family, we have an excursion to make your day ashore special.',
    sections: [
      {
        heading: 'First-time visitors',
        content:
          'Start with Harrison\'s Cave Tour for a signature inland stop, or Highlights of Barbados for a broader scenic overview. Read the Harrison\'s Cave guide if you are still deciding between independent taxis and an organised transfer.',
      },
      {
        heading: 'Harrison\'s Cave focus',
        content:
          'Choose the dedicated Harrison\'s Cave Tour when the cave is your main goal. Longer combination sightseeing days need more hours ashore — check your ship schedule first.',
      },
      {
        heading: 'Beach and water days',
        content:
          'Barbados Beach Day suits easy Carlisle Bay time. Carlisle Bay Beach and Snorkel or Swim with Turtles Barbados suit guests who want boat time and wildlife — compare inclusions carefully because related products can look similar.',
      },
      {
        heading: 'Culture and food',
        content:
          'Food and Heritage Tour and Mount Gay Rum Distillery Tour cover Bridgetown-area culture. Oistins Fish Fry is a strong evening experience that often does not fit same-day sailaways — use the Oistins guide for timing honesty.',
      },
      {
        heading: 'Limited port time or active days',
        content:
          'Short calls favour nearby Carlisle Bay or a focused half-day cave visit. Longer calls can support Discover Scuba or a private fishing charter — both are operator- and condition-dependent.',
      },
    ],
    relatedTours: ['swim-with-turtles-tour', 'harrisons-cave-tour', 'barbados-beach-day'],
    relatedGuides: ['barbados-port-guide', 'one-day-in-barbados-from-a-cruise-ship', 'carlisle-bay-guide'],
  },
  {
    slug: 'harrisons-cave-guide',
    title: "Harrison's Cave Guide — Visiting from Bridgetown Cruise Port",
    metaDescription:
      "Independent Harrison's Cave guide for Barbados cruise passengers: location from Bridgetown, tram visit basics, port-day planning, and when an organised excursion helps.",
    image: '/images/harrisons-cave.jpg',
    imageAlt:
      "Harrison's Cave limestone formations in Barbados — planning guide for cruise passengers visiting from Bridgetown.",
    intro:
      "Harrison's Cave is Barbados' best-known underground attraction: a limestone cavern system in the central uplands, usually visited by electric tram with guided commentary. For cruise passengers it is a strong rainy-day and first-time option — but it is inland from Bridgetown, so transfers and return timing matter.",
    sections: [
      {
        heading: 'Where Harrison\'s Cave sits relative to Bridgetown',
        content:
          'The cave is inland in St Thomas parish (Barbados), not beside the Bridgetown cruise terminal. You need a taxi, private transfer or organised excursion — it is not a walk from the pier. Road time varies with traffic, meeting point and your ship\'s docking position; treat any published minute ranges as planning estimates only.',
      },
      {
        heading: 'What a typical visit involves',
        content:
          'Most visits centre on a tram ride through illuminated caverns with stalactites, stalagmites and underground pools, plus time at the visitor centre. Exact tram duration, video options, photography rules and facility access can change — confirm with your operator or the attraction on the day. Underground conditions are usually cooler than the coast.',
      },
      {
        heading: 'Fitting Harrison\'s Cave into a cruise port day',
        content:
          'A focused cave excursion often suits half-day calls. Longer island combinations that add rum tasting, east-coast viewpoints or multiple stops need a fuller day ashore. Always confirm your ship\'s arrival, departure and all-aboard times before choosing a long itinerary. Sea state is irrelevant underground, but road weather and traffic still affect return buffers.',
      },
      {
        heading: 'Who it suits — and accessibility notes',
        content:
          'The tram format is generally easier than a hiking-heavy day, which helps multi-generational groups. Mobility access is still site- and operator-dependent; ask about steps, boarding assistance and wheelchair options before booking. Independent visitors must also arrange their own timed return to the pier.',
      },
      {
        heading: 'Organised excursion vs independent visit',
        content:
          'Independent travellers can arrange taxis and tickets separately, but must manage entry timing and the drive back. Organised shore excursions typically bundle pier meeting, transfers and schedule-aware return planning. Operator inclusions, group size and exact routes vary — read the product page carefully rather than assuming a fixed package.',
      },
    ],
    relatedTours: ['harrisons-cave-tour', 'highlights-of-barbados', 'bajan-paradise'],
    relatedGuides: ['barbados-port-guide', 'one-day-in-barbados-from-a-cruise-ship', 'best-barbados-shore-excursions'],
    commercialBridge: {
      heading: 'Prefer to visit as an organised shore excursion?',
      body: 'If you want pier pickup, transfers and cruise-aware timing handled for you, continue to our Harrison\'s Cave tour page to compare the organised excursion and start a Barbados Shore Excursion booking request when available.',
      ctaLabel: "View Harrison's Cave Tour",
      tourSlug: 'harrisons-cave-tour',
    },
  },
  {
    slug: 'carlisle-bay-guide',
    title: 'Carlisle Bay Guide — Beaches and Snorkelling Near Bridgetown Port',
    metaDescription:
      'Carlisle Bay Barbados guide for cruise passengers. Distance from Bridgetown port, best beaches, shipwreck snorkelling, turtle swims, and top shore excursions.',
    image: '/images/snorkel-carlisle.jpg',
    imageAlt:
      'Carlisle Bay snorkelling guide for cruise passengers at Bridgetown Barbados cruise port.',
    intro:
      'Carlisle Bay is the crescent-shaped harbour at the heart of Bridgetown — a UNESCO World Heritage setting with calm turquoise water, white sand, beach clubs, and the famous marine park where snorkellers explore shipwrecks and swim with sea turtles.',
    sections: [
      {
        heading: 'Distance from Bridgetown Cruise Port',
        content:
          'Carlisle Bay begins roughly 1.5 miles (2.4 km) south of the cruise terminal. Walk the waterfront in 10–15 minutes, or take a 5-minute taxi for $10–15 USD. This proximity makes Carlisle Bay the default beach choice for Barbados cruise passengers.',
      },
      {
        heading: 'Snorkelling and Marine Park',
        content:
          'Carlisle Bay Marine Park protects six shipwrecks in relatively shallow water, creating habitat for tropical fish, rays, starfish, and sea turtles. Snorkel boat tours depart from the bay and include equipment. Independent snorkellers can rent gear at beach clubs like Boatyard or Pebbles.',
      },
      {
        heading: 'Best Beach Clubs for Cruise Passengers',
        content:
          'Savvy on the Bay, Boatyard, and Pebbles Beach offer loungers, bars, showers, and water sports with day-pass or excursion pricing. The Barbados Beach Day excursion includes lounger access arranged by the operator at Savvy on the Bay — a reliable option on busy ship days.',
      },
      {
        heading: 'Return-to-Ship Considerations',
        content:
          'Because Carlisle Bay is so close to port, independent beachgoers have flexibility — but still return 60–90 minutes before all-aboard. Organised turtle swim and snorkel tours include pier transfers timed to your ship\'s schedule.',
      },
    ],
    relatedTours: ['barbados-beach-day', 'carlisle-bay-beach-and-snorkel', 'swim-with-turtles-tour'],
    relatedGuides: ['swim-with-turtles-barbados', 'barbados-port-guide', 'best-barbados-shore-excursions'],
  },
  {
    slug: 'swim-with-turtles-barbados',
    title: 'Swim with Turtles in Barbados — Cruise Passenger Guide',
    metaDescription:
      'How to swim with sea turtles in Barbados from your cruise ship. Carlisle Bay turtle tours, best excursions, etiquette, and tips for Bridgetown cruise passengers.',
    image: '/images/sea-turtle.jpg',
    imageAlt:
      'Green sea turtle swimming underwater in clear turquoise Barbados water — swim with turtles guide for cruise passengers at Bridgetown port.',
    intro:
      'Barbados is one of the Caribbean\'s best destinations for swimming with sea turtles in the wild. Carlisle Bay\'s protected waters host green and hawksbill turtles accustomed to snorkellers — but responsible viewing keeps these animals safe for future generations.',
    sections: [
      {
        heading: 'Where to Swim with Turtles',
        content:
          'Carlisle Bay, minutes from the Bridgetown cruise port, is the primary turtle-snorkelling area. Boat tours anchor at known turtle gathering spots and provide snorkel gear, instruction, and safety briefings. Shore-based snorkelling from beach clubs can also yield turtle sightings but boat tours offer more consistent encounters.',
      },
      {
        heading: 'Best Shore Excursion',
        content:
          'The Barbados Beach Day and Turtle Swim / Swim with Turtles Barbados excursion combines a snorkel boat ride with Carlisle Bay beach time — 6 hours, moderate activity, beverage included. It is the popular turtle experience for cruise passengers with return planning around your ship call.',
      },
      {
        heading: 'Turtle Swim Etiquette',
        content:
          'Never touch, ride, or chase turtles. Maintain arm\'s-length distance and let them approach you. Avoid sunscreen on your skin before entering the water — use reef-safe products. Do not feed turtles. Follow your guide\'s instructions at all times.',
      },
      {
        heading: 'Who Is This Best For?',
        content:
          'Families with confident young swimmers, couples, and first-time snorkellers seeking a signature Caribbean memory. Moderate swimming ability is recommended. Not ideal for passengers who cannot swim or have serious mobility limitations.',
      },
    ],
    relatedTours: ['swim-with-turtles-tour', 'carlisle-bay-beach-and-snorkel', 'bajan-paradise'],
    relatedGuides: ['carlisle-bay-guide', 'best-barbados-shore-excursions', 'barbados-port-guide'],
  },
  {
    slug: 'mount-gay-rum-distillery-guide',
    title: 'Mount Gay Rum Distillery Guide — Barbados Cruise Port Visit',
    metaDescription:
      'Mount Gay Rum distillery guide for Barbados cruise passengers. Distance from Bridgetown, tasting tours, history, taxi fares, and best rum shore excursions.',
    image: '/images/mount-gay-rum.jpg',
    imageAlt:
      'Mount Gay Rum distillery barrels and tasting — guide for cruise passengers visiting from Bridgetown Barbados.',
    intro:
      'Mount Gay Rum has distilled on Barbados since 1703, making it the world\'s oldest rum brand. The visitor centre north of Bridgetown offers tastings, museum exhibits, and guided experiences that distil three centuries of island heritage into an hour or two.',
    sections: [
      {
        heading: 'Location and Distance from Cruise Port',
        content:
          'Mount Gay\'s primary visitor experience is at Brandons, St. Michael — approximately 4 miles (6.4 km) north of the Bridgetown cruise terminal, or about 15 minutes by taxi (confirm the fare before you leave). Some combination tours include Mount Gay with Harrison\'s Cave or island highlights.',
      },
      {
        heading: 'What to Expect',
        content:
          'Tours cover rum production, ageing in oak barrels, and Barbados\' sugar-cane heritage. Tastings compare multiple expressions — from smooth sipping rums to bolder blends. Must be 18+ with valid ID. The experience is largely indoor, making it an excellent rainy-day or heat-relief option.',
      },
      {
        heading: 'Booking Tips for Cruise Passengers',
        content:
          'Short-format rum experiences fit 4–5 hour port days. Pair with a Bridgetown walking tour or Carlisle Bay beach for a full day. Shore excursions include transport and cruise-friendly return planning timing — valuable when you plan to taste generously.',
      },
    ],
    relatedTours: ['mount-gay-rum-distillery-tour', 'barbados-food-and-heritage-tour', 'highlights-of-barbados'],
    relatedGuides: ['oistins-fish-fry-guide', 'barbados-port-guide', 'one-day-in-barbados-from-a-cruise-ship'],
  },
  {
    slug: 'oistins-fish-fry-guide',
    title: 'Oistins Fish Fry Guide — Barbados Cruise Passenger Tips',
    metaDescription:
      'Oistins Fish Fry tips for Barbados cruise passengers: location from Bridgetown, Friday-night vs daytime reality, food culture, and when a shore excursion helps.',
    image: '/images/oistins-fish-fry.jpg',
    imageAlt:
      'South coast Barbados near Oistins — planning context for cruise passengers researching the Oistins Fish Fry.',
    intro:
      'Oistins is a south-coast fishing town famous for its Friday-night fish fry — grilled catch, music and a lively local atmosphere. For cruise passengers the key question is timing: evening fish fry energy rarely fits a same-day ship departure unless your itinerary overnight in Barbados.',
    sections: [
      {
        heading: 'Where Oistins sits from Bridgetown cruise port',
        content:
          'Oistins is on the south coast, a taxi or organised transfer from the Bridgetown cruise terminal — not a casual walk from the pier. Journey time depends on traffic and pickup point; confirm fares with a licensed taxi at the terminal rather than relying on any single published dollar range.',
      },
      {
        heading: 'Friday night fish fry vs a daytime call',
        content:
          'The classic Friday fish fry runs into the evening. If your ship sails the same afternoon, treat the night market as inspiration rather than a reliable same-day plan. Day-calling passengers usually get more from Bridgetown or Carlisle Bay time, or a daytime food-and-heritage style tour that finishes with a clear return buffer.',
      },
      {
        heading: 'What to expect from Bajan fish-fry culture',
        content:
          'Menus often feature flying fish and other local catch with sides such as macaroni pie or plantain, plus drinks from local bars. Exact vendors, prices and opening patterns vary. Bring cash options in BBD or USD and keep valuables discreet in busy night crowds.',
      },
      {
        heading: 'Cruise-day practicality',
        content:
          'If you go independently, pre-arrange return transport and leave earlier than you think you need. Organised food or island tours can reduce timing risk on short calls. There is no dedicated Oistins Fish Fry product page on this site — related daytime options include our Food and Heritage tour and other Bridgetown-friendly experiences.',
      },
    ],
    relatedTours: ['barbados-food-and-heritage-tour', 'mount-gay-rum-distillery-tour', 'highlights-of-barbados'],
    relatedGuides: ['mount-gay-rum-distillery-guide', 'barbados-port-guide', 'is-barbados-safe-for-cruise-passengers'],
  },
  {
    slug: 'is-barbados-safe-for-cruise-passengers',
    title: 'Is Barbados Safe for Cruise Passengers? — Port Day Safety Guide',
    metaDescription:
      'Barbados safety guide for cruise passengers. Bridgetown port area safety, taxi tips, beach security, scams to avoid, and practical advice for your shore day.',
    image: '/images/bridgetown-port.jpg',
    imageAlt:
      'Cruise ships at Bridgetown Barbados cruise terminal — safety guide for cruise passengers exploring shore excursions.',
    intro:
      'Barbados is among the safer Caribbean destinations for cruise passengers, with a stable government, strong tourism infrastructure, and a welcoming culture. Common-sense precautions keep your Bridgetown port day smooth and enjoyable.',
    sections: [
      {
        heading: 'Bridgetown and Port Area Safety',
        content:
          'The cruise terminal and waterfront tourist zones are heavily trafficked and generally safe during daylight. Stick to main streets when walking to downtown Bridgetown. Avoid isolated areas after dark unless on an organised evening tour. Store valuables in your ship cabin; carry only what you need ashore.',
      },
      {
        heading: 'Taxis and Transportation',
        content:
          'Use licensed taxis from the official cruise terminal stand. Agree fares in advance. Avoid unlicensed drivers soliciting inside the port unless verified by terminal staff. Keep your ship\'s pier location card and emergency contact numbers handy.',
      },
      {
        heading: 'Beach and Water Safety',
        content:
          'Carlisle Bay\'s west-facing beaches have calm water suitable for swimming. East-coast beaches like Bathsheba have powerful surf — admire from lookout points unless with a knowledgeable guide. Wear reef-safe sunscreen and stay hydrated in tropical heat.',
      },
      {
        heading: 'Health and Emergency Info',
        content:
          'Barbados has modern medical facilities in Bridgetown. Drink bottled water if you have a sensitive stomach. Emergency services: dial 211 for police, 311 for fire, 511 for ambulance. US and UK consular services are available in Bridgetown for serious incidents.',
      },
    ],
    relatedTours: ['barbados-beach-day', 'highlights-of-barbados', 'barbados-food-and-heritage-tour'],
    relatedGuides: ['barbados-port-guide', 'can-you-explore-barbados-without-an-excursion', 'carlisle-bay-guide'],
  },
  {
    slug: 'can-you-explore-barbados-without-an-excursion',
    title: 'Can You Explore Barbados Without an Excursion? — DIY Port Guide',
    metaDescription:
      'Explore Barbados without a shore excursion. What cruise passengers can do independently from Bridgetown — Carlisle Bay walk, downtown shopping, taxis, and when to book tours.',
    image: '/images/hero-carlisle-bay.jpg',
    imageAlt:
      'Independent exploration of Carlisle Bay Barbados without a shore excursion from Bridgetown cruise port.',
    intro:
      'Yes — cruise passengers can explore significant parts of Barbados independently from Bridgetown. The key is matching DIY plans to your port hours and comfort with local transportation.',
    sections: [
      {
        heading: 'What Works Well Without a Tour',
        content:
          'Walking downtown Bridgetown for shopping and sightseeing. Taxis or walking to Carlisle Bay for beach and snorkelling. Mount Gay Rum visitor centre via taxi (15 minutes). Local restaurants and cafes in the capital. Duty-free shopping at the cruise terminal.',
      },
      {
        heading: 'What Is Better With an Organised Excursion',
        content:
          'Harrison\'s Cave (transport + timed entry). Turtle snorkel boat trips (equipment + boat access). East-coast scenic drives to Bathsheba. Discover Scuba and fishing charters. Any experience where planned return buffer-to-ship timing reduces stress.',
      },
      {
        heading: 'DIY Carlisle Bay Beach Day',
        content:
          'Walk or taxi to Carlisle Bay (1.5 miles from port). Pay day-pass at Boatyard or Pebbles for loungers and facilities, or find public beach access. Rent snorkel gear locally. Set alarms for return — allow 60–90 minutes before all-aboard for traffic and terminal security.',
      },
      {
        heading: 'Cost Comparison',
        content:
          'Beach-club day passes and rentals vary by venue. Organised beach excursions may bundle transfers and loungers — compare inclusions on the product page and confirm current details before booking. For distant attractions like Harrison\'s Cave, organised tours often match DIY taxi costs while adding guide value and ship return planning.',
      },
    ],
    relatedTours: ['barbados-beach-day', 'harrisons-cave-tour', 'barbados-food-and-heritage-tour'],
    relatedGuides: ['barbados-port-guide', 'carlisle-bay-guide', 'one-day-in-barbados-from-a-cruise-ship'],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
