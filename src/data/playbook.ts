export interface PlaybookItem {
  id: string;
  label: string;
  statute: string;
  prosecutorApproach: {
    title: string;
    points: string[];
  };
  defenseCounter: {
    title: string;
    points: string[];
  };
  criticalWindow: string;
}

export const PLAYBOOK_ITEMS: PlaybookItem[] = [
  {
    id: "domestic-violence",
    label: "Domestic Violence",
    statute: "TEX. PENAL CODE § 22.01 / § 25.11",
    prosecutorApproach: {
      title: "How the Harris County DA Builds the Case",
      points: [
        "Enforces a strict 'no-drop' policy—moving forward even when the complaining witness wants charges dismissed.",
        "Relies heavily on 911 audio, body-worn camera statements under excited utterance exceptions, and Magistrate's Orders of Emergency Protection (MOEP).",
        "Pushes for an Affirmative Finding of Family Violence, which permanently strips federal firearm rights and upgrades any future allegation to a 3rd-degree felony.",
      ],
    },
    defenseCounter: {
      title: "How Former Chief Prosecutor Aaron Chapman Counters",
      points: [
        "Builds a proactive Grand Jury defense packet (for felony impeding-breath or repeat allegations) before an indictment ever locks in.",
        "Dissects body-cam footage, inconsistent injury photos, self-defense indicators, and motive to fabricate before the DA's trial narrative hardens.",
        "Petitions immediately to modify restrictive MOEP conditions so you can return home or see your children while fighting for an outright dismissal.",
      ],
    },
    criticalWindow:
      "First 72 hours after arrest: Bond conditions, a mandatory 4-hour family-violence hold (H.B. 2492), and Emergency Protective Orders (61–91 days, or 91–121 with a deadly weapon under S.B. 2196) are set immediately at magistration.",
  },
  {
    id: "dwi",
    label: "DWI & Intoxication",
    statute: "TEX. PENAL CODE CH. 49",
    prosecutorApproach: {
      title: "How the Harris County DA Builds the Case",
      points: [
        "Treats Standardized Field Sobriety Tests (SFSTs) and officer observations as conclusive proof of 'loss of normal use of mental or physical faculties.'",
        "Introduces breath (Intoxilyzer 9000) or hospital/warrant blood draws—often relying on retrograde extrapolation to claim a higher BAC at the time of driving.",
        "Aggressively enhances charges for BAC ≥ 0.15 (Class A), child passengers (State Jail Felony), or prior convictions (3rd-Degree Felony).",
      ],
    },
    defenseCounter: {
      title: "How Former Chief Prosecutor Aaron Chapman Counters",
      points: [
        "Requests your Administrative License Revocation (ALR) hearing within 15 days to protect your driver's license and cross-examine the arresting officer under oath early.",
        "Audits the traffic stop for Fourth Amendment reasonable-suspicion defects, blood-warrant affidavit flaws, and crime-lab chain-of-custody errors.",
        "Challenges NHTSA scoring deviations on dashcam/bodycam—where uneven pavement, footwear, or medical conditions invalidate the state's 'clues.'",
      ],
    },
    criticalWindow:
      "15-Day Hard Deadline: You have exactly 15 days from arrest/notice to request an ALR hearing before Texas DPS automatically suspends your license.",
  },
  {
    id: "white-collar",
    label: "White-Collar & Fraud",
    statute: "TEX. PENAL CODE CH. 32 / 36",
    prosecutorApproach: {
      title: "How Financial Crimes Prosecutors Build the Case",
      points: [
        "Conducts months-long covert investigations using grand jury subpoenas, bank record tracing, and digital forensics before you ever hear from an investigator.",
        "Aggregates separate transactions under § 31.09 / § 32.03 to jump misdemeanor figures into 1st- or 2nd-degree felony exposure.",
        "Looks for careless statements made during 'informal' detective interviews or employer HR inquiries to prove criminal intent to defraud.",
      ],
    },
    defenseCounter: {
      title: "How Former Financial Crimes Chief Aaron Chapman Counters",
      points: [
        "Intervenes pre-indictment—drawing on years leading the Harris County Financial Crimes & Public Corruption divisions and commercial litigation at Susman Godfrey.",
        "Reframes civil contract disputes, accounting errors, or lack of fraudulent intent directly with investigators before criminal charges are filed.",
        "Protects professional licenses, corporate standing, and parallel civil exposure with discreet, surgical defense strategy.",
      ],
    },
    criticalWindow:
      "Pre-Indictment Stage: Contact counsel the moment you receive a target letter, subpoena, or investigator phone call—never 'explain your side' alone.",
  },
  {
    id: "felony-violent",
    label: "Robbery & Aggravated Assault",
    statute: "TEX. PENAL CODE § 22.02 / § 29.03",
    prosecutorApproach: {
      title: "How Felony Trial Divisions Build the Case",
      points: [
        "Seeks Deadly Weapon findings ('3g' / Article 42A.054 offenses) that eliminate judge-ordered probation and double parole eligibility thresholds.",
        "Stacks co-defendant statements, cell-site tower data, and surveillance fragments to allege 'Law of Parties' liability even if you never held a weapon.",
        "Uses high bond requests and steep initial plea offers to pressure quick guilty pleas before full discovery is reviewed.",
      ],
    },
    defenseCounter: {
      title: "How Former Chief Prosecutor Aaron Chapman Counters",
      points: [
        "Prepares every serious felony as if it is going to a Harris or Montgomery County jury—because prosecutors only offer dismissals or real reductions when they respect trial readiness.",
        "Attacks suggestive lineups, unreliable co-defendant incentives, self-defense / defense-of-property claims, and unconstitutional searches.",
        "Moves aggressively for bond reductions, examining trials, and Grand Jury no-bills when the state's probable cause is thin.",
      ],
    },
    criticalWindow:
      "Pre-Grand Jury Window: Early independent investigation preserves surveillance video and witness statements before they are overwritten or lost.",
  },
  {
    id: "drugs-organized",
    label: "Drugs & Organized Crime",
    statute: "TEX. HEALTH & SAFETY CH. 481 / § 71.02",
    prosecutorApproach: {
      title: "How Narcotics & Organized Crime Units Build the Case",
      points: [
        "Uses pretext traffic stops, prolonged roadside detentions, and K-9 alerts to justify warrantless vehicle searches.",
        "Files Engaging in Organized Criminal Activity (§ 71.02) to bump underlying felony punishments up an entire felony degree.",
        "Relies on 'affirmative links'—claiming proximity in a shared car or home proves knowing possession or intent to deliver.",
      ],
    },
    defenseCounter: {
      title: "How Former Chief Prosecutor Aaron Chapman Counters",
      points: [
        "Files targeted Motions to Suppress challenging illegal stops, Rodriguez detention extensions, defective search warrants, and Miranda violations.",
        "Demands full forensic lab validation—challenging weight measurements (adulterants/dilutants) and controlled substance penalty group classifications.",
        "Dismantles 'combination' conspiracy theories in organized crime indictments to collapse inflated felony enhancements.",
      ],
    },
    criticalWindow:
      "Evidence Preservation: Dashcam, bodycam, and dispatch logs have strict retention limits—early formal preservation letters are essential.",
  },
];

export interface TimelineStep {
  step: string;
  phase: string;
  timing: string;
  headline: string;
  whatHappens: string;
  howWeAct: string;
}

export const TEXAS_TIMELINE: TimelineStep[] = [
  {
    step: "01",
    phase: "Arrest & Magistration",
    timing: "Hours 0 – 48",
    headline: "Probable Cause Review, Bail & Protective Orders",
    whatHappens:
      "After booking into Harris County Jail (1200 Baker St.) or Montgomery County Jail (Conroe), a magistrate determines probable cause, sets bail, and imposes restrictive bond conditions or an MOEP.",
    howWeAct:
      "We intervene immediately to fight excessive bail, protect your Fifth Amendment right to remain silent, and stop damaging bond terms before they derail your job or family.",
  },
  {
    step: "02",
    phase: "Initial Court Settings",
    timing: "Weeks 1 – 6",
    headline: "Arraignment & Michael Morton Act Discovery",
    whatHappens:
      "Your case is assigned to a County Criminal Court at Law (misdemeanors) or a Felony District Court. Under Texas's Michael Morton Act (Art. 39.14), the prosecution must disclose offense reports, videos, and lab records.",
    howWeAct:
      "We lock down every piece of bodycam, 911 audio, warrant affidavit, and witness statement—and launch our own independent defense investigation while memories and video are fresh.",
  },
  {
    step: "03",
    phase: "Grand Jury (Felonies)",
    timing: "Months 1 – 3",
    headline: "Indictment vs. No-Bill Opportunity",
    whatHappens:
      "In Texas, every felony must be presented to a Grand Jury. Prosecutors present a one-sided summary unless defense counsel submits a formal Grand Jury defense packet.",
    howWeAct:
      "As a former Harris County Chief Prosecutor who presented hundreds of cases to Grand Juries, Aaron knows exactly what exculpatory evidence persuades grand jurors to return a 'No-Bill'—ending the felony outright.",
  },
  {
    step: "04",
    phase: "Motions & Negotiation",
    timing: "Months 2 – 6",
    headline: "Suppression Hearings & Strategic Leverage",
    whatHappens:
      "Legal defects—illegal traffic stops, defective search warrants, unreliable witnesses, or missing statutory elements—are litigated before the judge.",
    howWeAct:
      "We leverage constitutional motions and forensic gaps to seek outright dismissals, charge reductions, or deferred/diversion resolutions that preserve your record for expunction or nondisclosure.",
  },
  {
    step: "05",
    phase: "Trial or Record Clearing",
    timing: "Resolution",
    headline: "Jury Trial Readiness & Protecting Your Future",
    whatHappens:
      "If the State refuses a fair dismissal or outcome, your case proceeds to a Harris or Montgomery County jury trial where the prosecution bears the burden of proof beyond a reasonable doubt.",
    howWeAct:
      "With over a decade of felony jury trials—from DWIs to murders and complex financial prosecutions—we step into the courtroom prepared to win, then guide eligible dismissals straight to full expunction.",
  },
];

export interface TexasPenaltyTier {
  id: string;
  level: string;
  statute: string;
  confinement: string;
  fine: string;
  examples: string[];
  collateralRisks: string[];
}

export const TEXAS_PENALTIES: TexasPenaltyTier[] = [
  {
    id: "class-b",
    level: "Class B Misdemeanor",
    statute: "Tex. Penal Code § 12.22",
    confinement: "Up to 180 days in County Jail",
    fine: "Up to $2,000",
    examples: [
      "First-offense DWI (BAC under 0.15)",
      "Theft ($100 to under $750)",
      "Possession of Marijuana (under 2 oz)",
      "Criminal Trespass or Terroristic Threat",
    ],
    collateralRisks: [
      "Permanent criminal record if convicted",
      "Driver's license suspension (DWI)",
      "Background check barriers for employment & housing",
    ],
  },
  {
    id: "class-a",
    level: "Class A Misdemeanor",
    statute: "Tex. Penal Code § 12.21",
    confinement: "Up to 1 year in County Jail",
    fine: "Up to $4,000",
    examples: [
      "Assault — Family Member (1st offense)",
      "DWI with BAC ≥ 0.15 or 2nd DWI",
      "Theft ($750 to under $2,500)",
      "Unlawful Carrying of a Weapon (certain contexts)",
    ],
    collateralRisks: [
      "Lifetime federal firearm ban if Family Violence finding is entered",
      "Professional license disciplinary action",
      "Enhancement predicate for future felony charges",
    ],
  },
  {
    id: "state-jail",
    level: "State Jail Felony",
    statute: "Tex. Penal Code § 12.35",
    confinement: "180 days to 2 years in State Jail",
    fine: "Up to $10,000",
    examples: [
      "Possession of Controlled Substance (< 1g Penalty Group 1)",
      "DWI with Child Passenger",
      "Theft ($2,500 to under $30,000)",
      "Unauthorized Use of a Motor Vehicle / Credit Card Abuse",
    ],
    collateralRisks: [
      "Loss of voting rights (during sentence) & firearm possession rights",
      "State jail time is served day-for-day unless diligent participation credit applies",
      "Severe immigration & career consequences",
    ],
  },
  {
    id: "third-degree",
    level: "3rd-Degree Felony",
    statute: "Tex. Penal Code § 12.34",
    confinement: "2 to 10 years in Texas Prison (TDCJ)",
    fine: "Up to $10,000",
    examples: [
      "Assault Family Member — Impeding Breath/Blood (Strangulation)",
      "Assault Family Member — 2nd Offense / Continuous Family Violence",
      "Felon in Possession of a Firearm",
      "3rd DWI Offense or Theft ($30,000 to under $150,000)",
    ],
    collateralRisks: [
      "Permanent felony record & loss of gun rights",
      "Substantial prison exposure without strong mitigation or dismissal",
      "Enhanced habitual/repeat offender exposure on any future charge",
    ],
  },
  {
    id: "second-degree",
    level: "2nd-Degree Felony",
    statute: "Tex. Penal Code § 12.33",
    confinement: "2 to 20 years in Texas Prison (TDCJ)",
    fine: "Up to $10,000",
    examples: [
      "Aggravated Assault (Serious Bodily Injury or Deadly Weapon)",
      "Robbery or Burglary of a Habitation",
      "Intoxication Manslaughter",
      "White-Collar Fraud / Theft ($150,000 to under $300,000)",
    ],
    collateralRisks: [
      "Deadly weapon findings restrict probation eligibility and delay parole",
      "Asset forfeiture and steep restitution orders",
      "Lifelong reputational and career impact",
    ],
  },
  {
    id: "first-degree",
    level: "1st-Degree Felony",
    statute: "Tex. Penal Code § 12.32",
    confinement: "5 to 99 years or Life in Texas Prison (TDCJ)",
    fine: "Up to $10,000",
    examples: [
      "Aggravated Robbery",
      "Aggravated Assault of a Family Member (Deadly Weapon + SBI)",
      "Engaging in Organized Criminal Activity (enhanced)",
      "Large-scale White-Collar Theft/Fraud ($300,000+) or Trafficking",
    ],
    collateralRisks: [
      "Minimum 5-year prison exposure (15 years if enhanced)",
      "Aggravated ('3g') parole rules requiring half of sentence served before eligibility",
      "Demands trial-tested former chief prosecutor representation from day one",
    ],
  },
];
