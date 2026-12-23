export interface CountyLocation {
  slug: string;
  countyName: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  courthouseName: string;
  courthouseAddress: string;
  citiesCovered: string[];
  heroLead: string;
  insiderAdvantage: string;
  localInsights: { title: string; detail: string }[];
  courtList: string[];
  faqs: { question: string; answer: string }[];
}

export const COUNTY_LOCATIONS: CountyLocation[] = [
  {
    slug: "harris-county",
    countyName: "Harris County",
    h1: "Harris County Criminal Defense Lawyer",
    seoTitle: "Harris County Criminal Defense Lawyer | Former Harris County Chief Prosecutor",
    metaDescription:
      "Facing misdemeanor or felony charges at the Harris County Criminal Justice Center in downtown Houston? Former Harris County Chief Prosecutor Aaron Chapman defends cases in every Houston criminal court.",
    courthouseName: "Harris County Criminal Justice Center",
    courthouseAddress: "1201 Franklin St., Houston, TX 77002",
    citiesCovered: [
      "Houston",
      "Katy",
      "Cypress",
      "Spring",
      "Pasadena",
      "Humble",
      "Baytown",
      "Bellaire",
      "West University Place",
      "Tomball",
    ],
    heroLead:
      "Every Harris County criminal court has its own docket rhythms, bond expectations, and prosecutorial culture. After spending more than a decade inside the Harris County District Attorney's Office—including serving as Chief Prosecutor across multiple felony district courts and specialized divisions—Aaron Chapman knows this courthouse from the inside out.",
    insiderAdvantage:
      "When you walk into 1201 Franklin Street with a former Harris County Chief Prosecutor, the State knows your counsel understands their internal intake standards, Grand Jury screening thresholds, and felony trial valuation.",
    localInsights: [
      {
        title: "16 County Criminal Courts at Law & 29 Felony District Courts",
        detail:
          "Misdemeanors are heard in Harris County Criminal Courts at Law (Courts 1–16), while felonies are randomly assigned across 29 active Felony District Courts (174th–497th). Knowing each court's pretrial preferences, reset policies, and motion schedules prevents costly missteps.",
      },
      {
        title: "24/7 Probable Cause Court & Bond Reform Nuances",
        detail:
          "Harris County uses round-the-clock magistration following arrests at the Joint Processing Center (700 N. San Jacinto St.). Early defense advocacy can challenge excessive felony bail and narrow overly broad protective orders or GPS/interlock bond conditions.",
      },
      {
        title: "Harris County Grand Jury Packets",
        detail:
          "Harris County Grand Juries review felony indictments continuously. Submitting a disciplined, prosecutor-caliber defense packet before presentation can secure a No-Bill—ending a felony before it ever reaches a trial docket.",
      },
      {
        title: "Pre-Trial Intervention (PTI) & Diversion Opportunities",
        detail:
          "For eligible first-time clients in DWI, theft, or possession cases, Harris County offers structured diversion paths that result in full dismissal and expunction eligibility when properly navigated.",
      },
    ],
    courtList: [
      "Harris County Felony District Courts (174th–497th Criminal District Courts)",
      "Harris County Criminal Courts at Law Nos. 1–16",
      "Harris County Probable Cause / Magistration Court",
      "Houston Municipal Courts & Harris County Justice of the Peace Courts",
    ],
    faqs: [
      {
        question: "Where do Harris County criminal court hearings take place?",
        answer:
          "Virtually all Harris County misdemeanor and felony court appearances take place at the Harris County Criminal Justice Center at 1201 Franklin St. in downtown Houston.",
      },
      {
        question: "How quickly should I hire a lawyer after an arrest in Harris County?",
        answer:
          "Immediately—ideally within 24 to 72 hours. Bond conditions, Emergency Protective Orders (MOEPs), and the 15-day DWI license suspension deadline start running right away.",
      },
    ],
  },
  {
    slug: "montgomery-county",
    countyName: "Montgomery County",
    h1: "Montgomery County Criminal Defense Lawyer",
    seoTitle: "Montgomery County Criminal Defense Lawyer | Conroe & The Woodlands Defense",
    metaDescription:
      "Arrested in Conroe, The Woodlands, Spring, or Montgomery County? Former Chief Prosecutor Aaron Chapman defends DWI, felony, assault, and drug charges in Montgomery County courts.",
    courthouseName: "Montgomery County Courthouse & Lee G. Alworth Building",
    courthouseAddress: "301 N. Main St. / 207 W. Phillips St., Conroe, TX 77301",
    citiesCovered: [
      "Conroe",
      "The Woodlands",
      "Magnolia",
      "Montgomery",
      "Willis",
      "Shenandoah",
      "Oak Ridge North",
      "Porter",
      "New Caney",
      "Splendora",
    ],
    heroLead:
      "Montgomery County has a well-earned reputation as one of the toughest prosecutorial jurisdictions in Texas. From DWI checkpoints along I-45 and Lake Conroe to felony indictments in Conroe district courts, defending a case in Montgomery County demands meticulous preparation and courtroom credibility.",
    insiderAdvantage:
      "Montgomery County prosecutors rarely fold to bluffing—they respond to thorough legal motions, forensic challenges, and a defense lawyer with genuine felony trial credentials. Aaron Chapman brings over a decade of chief-prosecutor trial experience directly into Montgomery County courtrooms.",
    localInsights: [
      {
        title: "Stricter Plea & Sentencing Climate Than Harris County",
        detail:
          "Charges that might receive lenient diversion in Houston are frequently prosecuted aggressively in Conroe—especially DWI, THC/controlled substance felonies, and family violence allegations. Early strategic preparation is essential.",
      },
      {
        title: "Montgomery County Sheriff's Office & DPS Highway Enforcement",
        detail:
          "I-45, Highway 242, FM 1488, and The Woodlands corridors see heavy DWI and narcotics interdiction stops. Auditing dashcam/bodycam video for unlawful traffic stops and prolonged roadside detentions is a frontline defense tool.",
      },
      {
        title: "District & County Courts at Law in Downtown Conroe",
        detail:
          "We represent clients across Montgomery County's County Courts at Law and Criminal District Courts, handling everything from bond reductions and ALR hearings to contested suppression hearings and jury trials.",
      },
    ],
    courtList: [
      "Montgomery County District Courts (9th, 221st, 359th, 410th, 435th Judicial Districts)",
      "Montgomery County Courts at Law (Nos. 1–6)",
      "Montgomery County Justice of the Peace Courts (Precincts 1–5)",
      "Conroe, Shenandoah & Oak Ridge North Municipal Courts",
    ],
    faqs: [
      {
        question: "Are criminal penalties harsher in Montgomery County than in Houston?",
        answer:
          "The Texas Penal Code statutory ranges are identical statewide, but Montgomery County prosecutors and juries are historically more conservative on plea offers and jail/prison recommendations—making experienced trial-ready defense counsel even more critical.",
      },
      {
        question: "Do I have to drive to downtown Houston to meet with Aaron Chapman?",
        answer:
          "No. We offer convenient 24/7 phone and secure video consultations for Montgomery County, The Woodlands, and Conroe clients, as well as in-person meetings by appointment.",
      },
    ],
  },
];

export function getLocationBySlug(slug: string): CountyLocation | undefined {
  return COUNTY_LOCATIONS.find((l) => l.slug === slug);
}
