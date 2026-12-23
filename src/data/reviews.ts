export type ReviewCategory =
  | "felony"
  | "dwi"
  | "assault"
  | "domestic-violence"
  | "dismissal"
  | "communication";

export interface ClientReview {
  id: string;
  author: string;
  rating: 5;
  timeframe: string;
  highlight: string;
  quote: string;
  categories: ReviewCategory[];
  practiceSlugs: string[];
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: "keisha-butler",
    author: "Keisha Butler",
    rating: 5,
    timeframe: "Google Verified Review",
    highlight: "All Charges Dismissed Promptly — Potential Federal Exposure",
    quote:
      "Mr. Chapman was terrific right from the jump start. I was literally facing a lot of time with possible fed charge. He helped me get everything together so fast for my case. Always responded quickly when I reached out. I highly recommend him for anyone. He got all my charges dismissed promptly... he will definitely do everything in his power to get you the best result possible.",
    categories: ["felony", "dismissal", "communication"],
    practiceSlugs: [
      "white-collar-crimes",
      "engaging-in-organized-crime",
      "drug-offenses",
      "aggravated-robbery",
    ],
  },
  {
    id: "ashley-martinez",
    author: "Ashley Martinez",
    rating: 5,
    timeframe: "Google Verified Review",
    highlight: "DWI Charge Dismissed",
    quote:
      "I would highly recommend Aaron Chapman. I was impressed by this lawyer's expertise. He handled my case with professionalism. I was charged with a DWI and with all his hard work my case was dismissed! He was always available to answer my questions and concerns.",
    categories: ["dwi", "dismissal", "communication"],
    practiceSlugs: ["dwi", "expunction-nondisclosure"],
  },
  {
    id: "li-kobe",
    author: "Li Kobe",
    rating: 5,
    timeframe: "Google Verified Review",
    highlight: "Aggravated Assault w/ Deadly Weapon — Dismissed",
    quote:
      "Amazing lawyer! Got both my cases dismissed for Agg assault with a deadly weapon-felony & my probation dismissed in terms for a class & $360 fine! Very much appreciate it. Really recommend.",
    categories: ["assault", "felony", "dismissal"],
    practiceSlugs: [
      "assault-aggravated-assault",
      "weapons-charges",
      "aggravated-robbery",
    ],
  },
  {
    id: "jacob-tijerina",
    author: "Jacob Tijerina",
    rating: 5,
    timeframe: "Google Verified Review",
    highlight: "3rd-Degree Felony — Zero Jail Time",
    quote:
      "Using Aaron Chapman as my lawyer was the best decision I've had in a long time. Considering the severity of my case (3rd degree felony) he worked hard to get the best outcome (no jail time) and I am beyond grateful! Always keeping me updated and truthful in all the facts of the case. He is very knowledgeable and easy to talk to.",
    categories: ["felony", "communication"],
    practiceSlugs: [
      "drug-offenses",
      "theft-burglary",
      "weapons-charges",
      "unauthorized-use-motor-vehicle",
    ],
  },
  {
    id: "frederick-okoli",
    author: "Frederick Okoli",
    rating: 5,
    timeframe: "Google Verified Review",
    highlight: "Thorough Investigation — Answered Every Call & Text",
    quote:
      "Aaron Chapman Law, PLLC is an exceptionally astute lawyer standing out in excellent performance from any lawyer I have dealt with. My son encountered an unfortunate incident with the girlfriend which involved the police and, consequently, a court matter... He made thorough investigations about the incident and defended the case with professional knowledge and wealth of experience. He answered every phone call, responded to every text message and provided answers to every question. All through the duration of the case, I had peace of mind.",
    categories: ["domestic-violence", "communication"],
    practiceSlugs: ["domestic-violence", "assault-aggravated-assault"],
  },
  {
    id: "gifted-hands",
    author: "Gifted Hands USA",
    rating: 5,
    timeframe: "Google Verified Review",
    highlight: "All Charges Dropped",
    quote:
      "I am writing this review with joy and gratitude from the bottom of my heart. All my charges were dropped because of the hard work and dedication that was applied to my case by Aaron Chapman Law, PLLC. I will highly recommend anyone dealing with legal issues to reach out to Aaron Chapman Law, PLLC for legal representation.",
    categories: ["dismissal"],
    practiceSlugs: [
      "theft-burglary",
      "prostitution-solicitation",
      "expunction-nondisclosure",
    ],
  },
  {
    id: "david-tejeda",
    author: "David Tejeda",
    rating: 5,
    timeframe: "Google Verified Review",
    highlight: "Case Dismissed — Always Responsive",
    quote:
      "Dismissed my case, was there all the times and answered all my questions without a problem. Gave me more time than I should have expected, and everything came out great. Thanks!",
    categories: ["dismissal", "communication"],
    practiceSlugs: ["domestic-violence", "dwi", "unauthorized-use-motor-vehicle"],
  },
  {
    id: "gee-bone",
    author: "Gee Bone",
    rating: 5,
    timeframe: "Google Verified Review",
    highlight: "Deep Command of Case Law",
    quote:
      "Very knowledgeable with case law, works tirelessly every day. Would choose him again hands down.",
    categories: ["felony"],
    practiceSlugs: [
      "white-collar-crimes",
      "engaging-in-organized-crime",
      "aggravated-robbery",
    ],
  },
  {
    id: "wilbert-williams",
    author: "Wilbert Williams",
    rating: 5,
    timeframe: "Google Verified Review",
    highlight: "Straightforward Trial Counsel",
    quote:
      "One of the best attorneys I've ever had. Attorney Chapman is a straightforward attorney that gets the best results. I'm very thankful to have had him as an attorney. Highly recommended — if I could give him ten stars I would.",
    categories: ["dismissal"],
    practiceSlugs: ["theft-burglary", "prostitution-solicitation"],
  },
];

export function getReviewsForPractice(slug: string, count = 2): ClientReview[] {
  const matched = CLIENT_REVIEWS.filter((r) => r.practiceSlugs.includes(slug));
  if (matched.length >= count) {
    return matched.slice(0, count);
  }
  const fallback = CLIENT_REVIEWS.filter((r) => !matched.includes(r));
  return [...matched, ...fallback].slice(0, count);
}
