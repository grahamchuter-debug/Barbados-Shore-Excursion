export interface PhotoCredit {
  id: string;
  file: string;
  title: string;
  description: string;
  photographer: string;
  sourceUrl: string;
  licence: string;
  licenceUrl: string;
  modifications: string;
  attributionRequired: boolean;
  masterProductIds: string[];
}

const resized = "Resized for this website. Longest side 1920 pixels, JPEG quality 82.";

export const PHOTO_CREDITS: PhotoCredit[] = [
  {
    id: "hawksbill-turtle",
    file: "/images/hawksbill-turtle.jpg",
    title: "Hawksbill turtle",
    description: "A hawksbill turtle underwater. Photographed off Saba, not in Carlisle Bay.",
    photographer: "magicOlf",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Hawksbill_turtle_off_the_coast_of_Saba.jpg",
    licence: "CC BY-SA 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    modifications: resized,
    attributionRequired: true,
    masterProductIds: ["WAT-BRB-BGI-TURTLE-001"],
  },
  {
    id: "carlisle-bay-overview",
    file: "/images/carlisle-bay-overview.jpg",
    title: "Carlisle Bay, Barbados",
    description: "Carlisle Bay from the hillside, with the beach and anchored boats.",
    photographer: "Pontificalibus",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Carlisle_Bay,_Barbados.jpg",
    licence: "CC0 1.0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    modifications: resized,
    attributionRequired: false,
    masterProductIds: ["WAT-BRB-BGI-TURTLE-001", "WAT-BRB-BGI-BEACH-001", "WAT-BRB-BGI-BAJAN-001"],
  },
  {
    id: "carlisle-bay-hughes",
    file: "/images/carlisle-bay-hughes.jpg",
    title: "Carlisle Bay beach and umbrellas",
    description: "Carlisle Bay beach, Barbados, with loungers, umbrellas and clear water.",
    photographer: "P. Hughes",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Carlisle_Bay_-_Barbados.jpg",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    modifications: resized,
    attributionRequired: true,
    masterProductIds: ["WAT-BRB-BGI-BEACH-001", "WAT-BRB-BGI-TURTLE-001"],
  },
  {
    id: "carlisle-bay-beach",
    file: "/images/carlisle-bay-beach.jpg",
    title: "Carlisle Bay beach",
    description: "Palm-lined sand and loungers at Carlisle Bay.",
    photographer: "JZimmerman (WMF)",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Carlisle_Bay_Beach.jpeg",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    modifications: resized,
    attributionRequired: true,
    masterProductIds: ["WAT-BRB-BGI-TURTLE-001", "WAT-BRB-BGI-BEACH-001"],
  },
  {
    id: "bathsheba",
    file: "/images/bathsheba.jpg",
    title: "Bathsheba, Barbados",
    description: "The Atlantic coast at Bathsheba, with rock formations and palms.",
    photographer: "Postdlf",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Bathsheba,_Barbados_08.jpg",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    modifications: resized,
    attributionRequired: true,
    masterProductIds: ["WAT-BRB-BGI-HIGHLIGHTS-001", "WAT-BRB-BGI-BAJAN-001"],
  },
  {
    id: "cherry-tree-hill",
    file: "/images/cherry-tree-hill.jpg",
    title: "Cherry Tree Hill",
    description: "Green hills at Cherry Tree Hill, Barbados.",
    photographer: "Diego Tirira",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:BB_Cherry_Tree_Hill_1010_(11)_(17005361357).jpg",
    licence: "CC BY-SA 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    modifications: resized,
    attributionRequired: true,
    masterProductIds: ["WAT-BRB-BGI-HIGHLIGHTS-001", "WAT-BRB-BGI-BAJAN-001"],
  },
  {
    id: "morgan-lewis-windmill",
    file: "/images/morgan-lewis-windmill.jpg",
    title: "Morgan Lewis Windmill",
    description: "Morgan Lewis Windmill in Barbados.",
    photographer: "TaroSingh",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Barbados-morgan-lewis-mill.jpg",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    modifications: resized,
    attributionRequired: true,
    masterProductIds: ["WAT-BRB-BGI-HIGHLIGHTS-001", "WAT-BRB-BGI-BAJAN-001"],
  },
  {
    id: "st-johns-church",
    file: "/images/st-johns-church.jpg",
    title: "St John's Parish Church",
    description: "St John's Parish Church, Barbados.",
    photographer: "Rennboot",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:St._John%27s_Church,_Barbados.jpg",
    licence: "CC BY 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by/3.0/",
    modifications: resized,
    attributionRequired: true,
    masterProductIds: ["WAT-BRB-BGI-HIGHLIGHTS-001", "WAT-BRB-BGI-BAJAN-001"],
  },
  {
    id: "harrisons-cave-pool",
    file: "/images/harrisons-cave-pool.jpg",
    title: "Harrison's Cave pool",
    description: "An illuminated underground pool in Harrison's Cave.",
    photographer: "Berit from Redhill, Surrey, UK",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Harrisons_Cave_(6835262484).jpg",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    modifications: resized,
    attributionRequired: true,
    masterProductIds: ["WAT-BRB-BGI-CAVE-001"],
  },
  {
    id: "harrisons-cave-formations",
    file: "/images/harrisons-cave-formations.jpg",
    title: "Harrison's Cave formations",
    description: "Limestone formations inside Harrison's Cave.",
    photographer: "Berit from Redhill, Surrey, UK",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Harrisons_Cave_(6976862065).jpg",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    modifications: resized,
    attributionRequired: true,
    masterProductIds: ["WAT-BRB-BGI-CAVE-001"],
  },
  {
    id: "harrisons-cave-columns",
    file: "/images/harrisons-cave-third.jpg",
    title: "Harrison's Cave columns",
    description: "Flowstone and columns inside Harrison's Cave.",
    photographer: "Berit from Redhill, Surrey, UK",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Harrisons_Cave_(6989193817).jpg",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    modifications: resized,
    attributionRequired: true,
    masterProductIds: ["WAT-BRB-BGI-CAVE-001"],
  },
];

export function creditsFor(ids: string[]): PhotoCredit[] {
  return ids.map((id) => PHOTO_CREDITS.find((item) => item.id === id)).filter((item): item is PhotoCredit => Boolean(item));
}
