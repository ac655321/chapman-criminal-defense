export interface PracticeChargeRow {
  charge: string;
  statute: string;
  classification: string;
  penaltyRange: string;
}

export interface PracticeFAQ {
  question: string;
  answer: string;
}

export interface PracticeArea {
  slug: string;
  title: string;
  shortTitle: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  category: "Violent & Family" | "White-Collar & Complex" | "DWI & Narcotics" | "Property & Record Clearing";
  statuteBadge: string;
  featured: boolean;
  summary: string;
  heroLead: string;
  prosecutorInsight: string;
  charges: PracticeChargeRow[];
  defenses: { title: string; detail: string }[];
  immediateSteps: string[];
  faqs: PracticeFAQ[];
  relatedSlugs: string[];
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    slug: "domestic-violence",
    title: "Domestic Violence & Family Assault",
    shortTitle: "Domestic Violence",
    h1: "Houston Domestic Violence Defense Lawyer",
    seoTitle: "Houston Domestic Violence Lawyer | Former Harris County Chief Prosecutor",
    metaDescription:
      "Charged with Assault Family Member, Impeding Breath, or Continuous Family Violence in Houston? Former Harris County Chief Prosecutor Aaron Chapman defends your freedom, record, and gun rights.",
    category: "Violent & Family",
    statuteBadge: "TEX. PENAL CODE § 22.01 / § 25.11",
    featured: true,
    summary:
      "Assault Family Member, Impeding Breath/Blood (Strangulation), Continuous Family Violence, and MOEP modifications across Harris and Montgomery Counties.",
    heroLead:
      "Harris County prosecutors enforce strict no-drop policies in family violence cases—meaning charges rarely disappear just because a partner asks to drop them. You need a former Harris County Chief Prosecutor who knows how these cases are evaluated, indicted, and dismantled.",
    prosecutorInsight:
      "Having prosecuted and supervised felony family violence dockets in Harris County, Aaron Chapman knows the exact evidentiary thresholds the DA relies on—911 recordings, officer body-cam statements, injury photos, and prior history—and how to challenge them early, including submitting targeted Grand Jury defense packets in felony cases.",
    charges: [
      {
        charge: "Assault — Family Member (1st Offense)",
        statute: "Tex. Penal Code § 22.01(a)(1)",
        classification: "Class A Misdemeanor",
        penaltyRange: "Up to 1 year in county jail; fine up to $4,000",
      },
      {
        charge: "Assault — Family Member (Prior Conviction)",
        statute: "Tex. Penal Code § 22.01(b)(2)(A)",
        classification: "3rd-Degree Felony",
        penaltyRange: "2 to 10 years in TDCJ prison; fine up to $10,000",
      },
      {
        charge: "Assault — Family Member (Impeding Breath or Blood)",
        statute: "Tex. Penal Code § 22.01(b)(2)(B)",
        classification: "3rd-Degree Felony (2nd-Degree if prior)",
        penaltyRange: "2 to 10 years in TDCJ prison (2–20 if enhanced); fine up to $10,000",
      },
      {
        charge: "Continuous Violence Against the Family",
        statute: "Tex. Penal Code § 25.11",
        classification: "3rd-Degree Felony",
        penaltyRange: "2 to 10 years in TDCJ prison; fine up to $10,000",
      },
      {
        charge: "Aggravated Assault — Family Member (Deadly Weapon + SBI)",
        statute: "Tex. Penal Code § 22.02(b)(1)",
        classification: "1st-Degree Felony",
        penaltyRange: "5 to 99 years or Life in TDCJ prison; fine up to $10,000",
      },
    ],
    defenses: [
      {
        title: "Self-Defense & Defense of Property",
        detail:
          "Under Texas Penal Code Chapter 9, you have the right to use proportionate force when reasonably necessary to protect yourself. Police often arrest whoever was less visibly injured without investigating who initiated the confrontation.",
      },
      {
        title: "Challenging Hearsay & Body-Cam Statements",
        detail:
          "Prosecutors routinely attempt to try cases without a cooperative witness by stretching 'excited utterance' exceptions. Under the Confrontation Clause (Crawford v. Washington), testimonial statements made after an emergency ends can often be excluded.",
      },
      {
        title: "Grand Jury Defense Packets (Felony No-Bills)",
        detail:
          "In felony strangulation or repeat-offender cases, submitting affidavits, medical context, and exculpatory communications to the Harris County Grand Jury can stop an indictment completely.",
      },
      {
        title: "Modifying Magistrate's Orders of Emergency Protection (MOEP)",
        detail:
          "Under 2025 Texas law (S.B. 2196), an MOEP can bar you from your home and children for 61 to 91 days (or 91 to 121 days if a deadly weapon is alleged). We petition the court promptly to modify overly broad protective orders while protecting you from accidental bond violations.",
      },
    ],
    immediateSteps: [
      "Strictly obey every term of your Magistrate's Order of Emergency Protection (MOEP) and bond conditions—even if the other party initiates contact.",
      "Do not send texts, voicemails, or social media messages explaining 'what really happened'—prosecutors pull every word into evidence.",
      "Preserve photos of any defensive injuries you sustained, witness names, and Ring/home camera footage before it auto-deletes.",
      "Speak with a defense attorney before making any statement to a detective or investigator.",
    ],
    faqs: [
      {
        question: "Can the complaining witness drop domestic violence charges in Harris County?",
        answer:
          "No. Once an arrest is made, the State of Texas—not the individual—controls the prosecution. While an Affidavit of Non-Prosecution can be part of a broader defense strategy, it rarely causes a dismissal on its own without skilled legal advocacy challenging the State's remaining evidence.",
      },
      {
        question: "Does an Affirmative Finding of Family Violence affect my gun rights in Texas?",
        answer:
          "Yes. Under federal law (18 U.S.C. § 922(g)(9)) and Texas law, a conviction—and in many circumstances even deferred adjudication involving a family violence finding—triggers severe firearm restrictions and upgrades any future allegation to a felony. Avoiding an affirmative finding is a primary defense priority.",
      },
      {
        question: "How long does a Magistrate's Order of Emergency Protection (MOEP) last?",
        answer:
          "Under Texas Code of Criminal Procedure Art. 17.292 (as amended by S.B. 2196 effective Sept. 1, 2025), an MOEP now lasts 61 to 91 days for most family violence arrests, and 91 to 121 days if a deadly weapon was alleged. An attorney can motion the court to modify unworkable terms.",
      },
    ],
    relatedSlugs: ["assault-aggravated-assault", "weapons-charges", "expunction-nondisclosure"],
  },
  {
    slug: "dwi",
    title: "DWI & Alcohol Offenses",
    shortTitle: "DWI Defense",
    h1: "Houston DWI Defense Lawyer",
    seoTitle: "Houston DWI Lawyer | Former Harris County Prosecutor | 15-Day ALR Defense",
    metaDescription:
      "Arrested for DWI in Houston, Harris County, or Montgomery County? You have 15 days to fight license suspension. Former prosecutor Aaron Chapman defends 1st DWI, Felony DWI, and Intoxication Manslaughter.",
    category: "DWI & Narcotics",
    statuteBadge: "TEX. PENAL CODE CH. 49",
    featured: true,
    summary:
      "First-offense DWI, BAC ≥ 0.15 enhancements, DWI with Child Passenger, Felony DWI, Intoxication Manslaughter, and urgent 15-day ALR hearings.",
    heroLead:
      "A DWI arrest triggers two separate battles immediately: the criminal case in court and an Administrative License Revocation (ALR) proceeding with Texas DPS. You have exactly 15 days from arrest to demand an ALR hearing—and early defense intervention can expose fatal flaws in the State's stop, field tests, or blood draw.",
    prosecutorInsight:
      "Having tried DWI and felony intoxication cases inside the Harris County DA's Office, Aaron Chapman knows where police DWI investigations break down: unlawful traffic stops, improperly administered NHTSA field sobriety tests, Intoxilyzer calibration gaps, and sloppy blood-warrant affidavits.",
    charges: [
      {
        charge: "First-Offense DWI (BAC < 0.15)",
        statute: "Tex. Penal Code § 49.04",
        classification: "Class B Misdemeanor",
        penaltyRange: "72 hours to 180 days in jail; fine up to $2,000; license suspension",
      },
      {
        charge: "DWI with BAC ≥ 0.15 or 2nd DWI Offense",
        statute: "Tex. Penal Code § 49.04(d) / § 49.09(a)",
        classification: "Class A Misdemeanor",
        penaltyRange: "Up to 1 year in jail (30-day min. on 2nd); fine up to $4,000; ignition interlock",
      },
      {
        charge: "DWI with Child Passenger (Under 15)",
        statute: "Tex. Penal Code § 49.045",
        classification: "State Jail Felony",
        penaltyRange: "180 days to 2 years in State Jail; fine up to $10,000",
      },
      {
        charge: "3rd or Subsequent DWI Offense",
        statute: "Tex. Penal Code § 49.09(b)",
        classification: "3rd-Degree Felony",
        penaltyRange: "2 to 10 years in TDCJ prison; fine up to $10,000",
      },
      {
        charge: "Intoxication Assault / Intoxication Manslaughter",
        statute: "Tex. Penal Code § 49.07 / § 49.08",
        classification: "3rd-Degree / 2nd-Degree Felony",
        penaltyRange: "2 to 10 years (Assault) or 2 to 20 years (Manslaughter); fine up to $10,000",
      },
    ],
    defenses: [
      {
        title: "Challenging the Traffic Stop (4th Amendment)",
        detail:
          "If the officer lacked lawful reasonable suspicion to initiate the stop or prolonged the detention without cause, every piece of evidence gathered afterward—video, tests, and BAC—can be suppressed.",
      },
      {
        title: "Auditing Standardized Field Sobriety Tests",
        detail:
          "HGN, Walk-and-Turn, and One-Leg Stand tests are only scientifically validated when given strictly according to NHTSA protocols. Medical conditions, uneven Houston roadways, flashing strobe lights, and improper instructions destroy their reliability.",
      },
      {
        title: "Forensic Breath & Blood Lab Scrutiny",
        detail:
          "Blood vials must follow strict refrigeration, preservative, chain-of-custody, and gas chromatography protocols. Fermentation, improper venipuncture, or rising-BAC timing frequently undermine the State's number.",
      },
      {
        title: "ALR Hearing Discovery Leverage",
        detail:
          "Requesting your ALR hearing within 15 days doesn't just fight your driver's license suspension—it gives us an early opportunity to lock in the arresting officer's sworn testimony before the criminal trial.",
      },
    ],
    immediateSteps: [
      "Contact a DWI attorney immediately to request your Texas DPS ALR hearing within the strict 15-day window.",
      "Write down everything you remember while fresh: where you were stopped, lighting/road conditions, footwear, medical issues, and what the officer said.",
      "Keep all paperwork from jail release, including your temporary driving permit (DIC-25) and bond interlock instructions.",
    ],
    faqs: [
      {
        question: "What happens if I miss the 15-day ALR deadline after a Houston DWI arrest?",
        answer:
          "Texas DPS will automatically suspend your driver's license on the 40th day after notice—for 90 days to 2 years depending on whether you refused or failed testing and your prior history. Even if suspended, we can often obtain an Occupational Driver's License.",
      },
      {
        question: "Can a first-time DWI be dismissed or kept off my record in Harris County?",
        answer:
          "Yes. Depending on the facts, constitutional challenges, or forensic weaknesses, DWI charges can be dismissed outright, reduced to a non-DWI offense such as Obstruction of a Highway, or resolved through pre-trial intervention pathways that protect your clean record.",
      },
      {
        question: "Will I have to install an ignition interlock device on my vehicle?",
        answer:
          "Ignition interlock is generally mandatory as a bond condition for second or subsequent DWIs, DWI with a child passenger, or high-BAC (≥ 0.15) cases, and sometimes imposed by judges on first offenses. We advocate to keep bond terms as workable as possible.",
      },
    ],
    relatedSlugs: ["drug-offenses", "expunction-nondisclosure", "assault-aggravated-assault"],
  },
  {
    slug: "white-collar-crimes",
    title: "White-Collar & Financial Crimes",
    shortTitle: "White-Collar Crimes",
    h1: "Houston White-Collar Crime & Fraud Defense Lawyer",
    seoTitle: "Houston White-Collar Crime Lawyer | Former Financial Crimes Chief Prosecutor",
    metaDescription:
      "Under investigation or indicted for fraud, embezzlement, forgery, credit card abuse, or public corruption in Houston? Former Chief Prosecutor of Financial Crimes & Public Corruption Aaron Chapman delivers discreet, elite defense.",
    category: "White-Collar & Complex",
    statuteBadge: "TEX. PENAL CODE CH. 32 / 33 / 36",
    featured: true,
    summary:
      "Discreet pre-indictment and trial representation for fraud, embezzlement, forgery, credit card abuse, computer security breaches, and public corruption.",
    heroLead:
      "White-collar prosecutions threaten your liberty, career, professional licenses, and family reputation before a single courtroom hearing happens. Few defense lawyers in Texas bring Aaron Chapman's exact combination: NYU Law, commercial litigation experience at Susman Godfrey, and former Chief Prosecutor of the Harris County Financial Crimes and Public Corruption divisions.",
    prosecutorInsight:
      "Financial crimes units spend months tracing bank records and issuing grand jury subpoenas before confronting a target. Because Aaron led those exact divisions at the Harris County DA's Office, he understands how prosecutors build intent—and how to dismantle a financial prosecution early, often before charges are ever filed.",
    charges: [
      {
        charge: "Credit Card or Debit Card Abuse",
        statute: "Tex. Penal Code § 32.31",
        classification: "State Jail Felony (3rd-Degree if elderly)",
        penaltyRange: "180 days to 2 years in State Jail; fine up to $10,000",
      },
      {
        charge: "Forgery (Base Offense & Financial Instruments — Updated S.B. 1379)",
        statute: "Tex. Penal Code § 32.21",
        classification: "State Jail Felony to 2nd-Degree Felony",
        penaltyRange: "180 days State Jail up to 20 years depending on instrument & value ladder",
      },
      {
        charge: "Breach of Computer Security / Cyber Fraud",
        statute: "Tex. Penal Code § 33.02",
        classification: "Class B Misdemeanor to 1st-Degree Felony",
        penaltyRange: "Scaled by aggregate loss amount up to 5–99 years / Life",
      },
      {
        charge: "Embezzlement / Fiduciary Misapplication / Aggregate Theft",
        statute: "Tex. Penal Code § 31.03 / § 32.45",
        classification: "State Jail to 1st-Degree Felony ($300,000+)",
        penaltyRange: "180 days up to 99 years or Life; full restitution",
      },
      {
        charge: "Bribery, Tampering & Public Corruption Offenses",
        statute: "Tex. Penal Code Ch. 36 / Ch. 37 / Ch. 39",
        classification: "2nd-Degree / 3rd-Degree Felony",
        penaltyRange: "2 to 20 years in TDCJ prison; forfeiture of office/license",
      },
    ],
    defenses: [
      {
        title: "Pre-Indictment Intervention",
        detail:
          "The strongest win in white-collar defense is the indictment that never happens. Early counsel communication with prosecutors and investigators can resolve misunderstandings as civil contract disputes rather than felony charges.",
      },
      {
        title: "Attacking Criminal Intent ('Mens Rea')",
        detail:
          "Accounting discrepancies, aggressive business disputes, or failed investments are not crimes. The State must prove intentional or knowing deception beyond a reasonable doubt.",
      },
      {
        title: "Forensic Accounting & Value-Ladder Challenges",
        detail:
          "Texas felony degrees jump sharply at $2,500, $30,000, $150,000, and $300,000. Disputing inflated loss calculations and improper transaction aggregation can slash prison exposure or collapse the State's theory.",
      },
      {
        title: "Parallel Civil & Regulatory Protection",
        detail:
          "Drawing on Susman Godfrey commercial litigation experience, we coordinate criminal defense with civil lawsuits, SEC/TDI/licensing boards, and employer inquiries so you don't waive Fifth Amendment protections.",
      },
    ],
    immediateSteps: [
      "Do not sit for an 'informal' interview with detectives, federal agents, or corporate compliance investigators without defense counsel present.",
      "Never delete emails, texts, or financial files—allegations of evidence tampering (§ 37.09) are often easier for prosecutors to prove than the underlying fraud.",
      "Preserve contracts, invoices, accounting records, and communications showing good-faith authorization.",
    ],
    faqs: [
      {
        question: "Should I hire a lawyer if I haven't been arrested, only contacted by an investigator?",
        answer:
          "Yes—immediately. Pre-indictment representation is often the single highest-leverage phase of a white-collar case. Statements made to investigators without counsel almost never stop an investigation and routinely become Exhibit A at trial.",
      },
      {
        question: "Can a business or contract dispute be turned into a felony theft prosecution?",
        answer:
          "Prosecutors sometimes overreach into civil disputes when a business partner or employer files a criminal complaint. Demonstrating that a disagreement belongs in civil court—not criminal court—is a core defense strategy we regularly execute.",
      },
    ],
    relatedSlugs: ["theft-burglary", "engaging-in-organized-crime", "expunction-nondisclosure"],
  },
  {
    slug: "aggravated-robbery",
    title: "Robbery & Aggravated Robbery",
    shortTitle: "Aggravated Robbery",
    h1: "Houston Aggravated Robbery Defense Lawyer",
    seoTitle: "Houston Aggravated Robbery Lawyer | 1st-Degree Felony Defense",
    metaDescription:
      "Facing Robbery or 1st-Degree Felony Aggravated Robbery charges in Houston? Former Harris County Chief Prosecutor Aaron Chapman defends high-stakes felony trials across Harris and Montgomery Counties.",
    category: "Violent & Family",
    statuteBadge: "TEX. PENAL CODE § 29.02 / § 29.03",
    featured: true,
    summary:
      "1st-degree felony Aggravated Robbery, Deadly Weapon allegations, Law of Parties conspiracy defenses, and high-stakes felony jury trial defense.",
    heroLead:
      "Aggravated Robbery is a 1st-degree felony carrying 5 to 99 years or Life in Texas prison—and because it is an aggravated ('3g') offense, parole eligibility is severely restricted. When your entire future is on the line, you need a trial-tested former Harris County felony chief prosecutor.",
    prosecutorInsight:
      "In robbery prosecutions, the State frequently relies on shaky eyewitness identifications, grainy security video, cell-tower estimates, or incentivized co-defendants testifying under plea deals. Having tried serious violent felonies in Harris County district courts, Aaron knows how to expose weak identifications and challenge 'Law of Parties' overreach.",
    charges: [
      {
        charge: "Robbery",
        statute: "Tex. Penal Code § 29.02",
        classification: "2nd-Degree Felony",
        penaltyRange: "2 to 20 years in TDCJ prison; fine up to $10,000",
      },
      {
        charge: "Aggravated Robbery (Deadly Weapon, SBI, or Victim 65+/Disabled)",
        statute: "Tex. Penal Code § 29.03",
        classification: "1st-Degree Felony (Aggravated '3g')",
        penaltyRange: "5 to 99 years or Life in TDCJ prison; fine up to $10,000",
      },
    ],
    defenses: [
      {
        title: "Attacking Eyewitness Identification & Photo Lineups",
        detail:
          "High-stress encounters, dim lighting, and suggestive police photo arrays cause frequent misidentifications. We scrutinize compliance with Texas Code of Criminal Procedure Art. 38.20 lineup safeguards.",
      },
      {
        title: "Challenging 'Law of Parties' Liability",
        detail:
          "Mere presence at the scene or driving a vehicle without knowing another person intended an armed robbery does not legally make you guilty of Aggravated Robbery.",
      },
      {
        title: "Exposing Co-Defendant Plea Deals",
        detail:
          "Under Texas's accomplice-witness rule (Art. 38.14), a conviction cannot rest on an accomplice's testimony alone without independent corroboration tending to connect you to the offense.",
      },
      {
        title: "Suppressing Unlawful Stops & Cell-Phone Searches",
        detail:
          "We challenge warrantless searches, defective geofence/tower warrants, and coerced custodial interrogations to exclude critical state evidence.",
      },
    ],
    immediateSteps: [
      "Invoke your right to remain silent and request an attorney immediately—do not try to 'clear your name' with robbery detectives.",
      "Document alibi witnesses, receipts, GPS/phone location logs, and surveillance cameras immediately before records overwrite.",
      "Do not discuss case details on recorded jail phone calls or tablet messaging systems.",
    ],
    faqs: [
      {
        question: "Can I get probation for Aggravated Robbery in Texas?",
        answer:
          "Because Aggravated Robbery is an Article 42A.054 ('3g') offense, a judge cannot grant regular community supervision after a conviction—only a jury can recommend probation (if eligible), or deferred adjudication may be possible through strategic negotiation or charge reduction.",
      },
      {
        question: "What makes a Robbery charge 'Aggravated' in Texas?",
        answer:
          "Robbery becomes Aggravated Robbery (a 1st-degree felony) if the person causes serious bodily injury, uses or exhibits a deadly weapon, or causes bodily injury/threatens a victim who is 65 or older or disabled.",
      },
    ],
    relatedSlugs: ["assault-aggravated-assault", "engaging-in-organized-crime", "weapons-charges"],
  },
  {
    slug: "assault-aggravated-assault",
    title: "Assault & Aggravated Assault",
    shortTitle: "Assault & Agg. Assault",
    h1: "Houston Assault & Aggravated Assault Defense Lawyer",
    seoTitle: "Houston Assault & Aggravated Assault Lawyer | Former Chief Prosecutor",
    metaDescription:
      "Charged with Assault Bodily Injury or Felony Aggravated Assault with a Deadly Weapon in Houston? Former Harris County Chief Prosecutor Aaron Chapman fights for dismissals and self-defense acquittals.",
    category: "Violent & Family",
    statuteBadge: "TEX. PENAL CODE § 22.01 / § 22.02",
    featured: true,
    summary:
      "Misdemeanor Assault Bodily Injury, Felony Aggravated Assault with a Deadly Weapon, Serious Bodily Injury allegations, and Texas self-defense claims.",
    heroLead:
      "Texas law gives citizens robust rights to defend themselves, their families, and their property—yet police routinely arrest the wrong party after a chaotic altercation. An Aggravated Assault with a Deadly Weapon charge carries up to 20 years in prison and requires immediate, trial-ready defense.",
    prosecutorInsight:
      "Prosecutors evaluate assault cases through injury photos, 911 tone, and whether a 'deadly weapon' (which can include a car, bottle, or even hands under Texas case law) was alleged. We build the full factual context early—including witnesses, video, and prior aggressor history—to dismantle one-sided police reports.",
    charges: [
      {
        charge: "Assault by Threat or Offensive Contact",
        statute: "Tex. Penal Code § 22.01(a)(2)–(3)",
        classification: "Class C Misdemeanor",
        penaltyRange: "Fine up to $500 (no jail, but leaves an assault record if paid)",
      },
      {
        charge: "Assault Causing Bodily Injury",
        statute: "Tex. Penal Code § 22.01(a)(1)",
        classification: "Class A Misdemeanor",
        penaltyRange: "Up to 1 year in county jail; fine up to $4,000",
      },
      {
        charge: "Assault on a Public Servant / Security Officer",
        statute: "Tex. Penal Code § 22.01(b)(1)",
        classification: "3rd-Degree Felony",
        penaltyRange: "2 to 10 years in TDCJ prison; fine up to $10,000",
      },
      {
        charge: "Aggravated Assault (Serious Bodily Injury or Deadly Weapon)",
        statute: "Tex. Penal Code § 22.02",
        classification: "2nd-Degree Felony (1st-Degree if enhanced)",
        penaltyRange: "2 to 20 years in TDCJ prison (5–99 if 1st-Degree); fine up to $10,000",
      },
    ],
    defenses: [
      {
        title: "Self-Defense & Stand Your Ground (Tex. Penal Code Ch. 9)",
        detail:
          "Texas law does not require you to retreat when you have a right to be present and did not provoke the attack. We assemble video, medical records, and witness testimony proving justified self-defense.",
      },
      {
        title: "Challenging 'Deadly Weapon' & 'Serious Bodily Injury' Findings",
        detail:
          "Elevating a misdemeanor fight into a 2nd-degree felony hinges on strict statutory definitions. Defeating the deadly weapon or SBI element dramatically reduces exposure or collapses the felony indictment.",
      },
      {
        title: "Grand Jury No-Bill Strategy",
        detail:
          "Before a felony indictment ever issues in Harris or Montgomery County, we can present a comprehensive defense packet showing self-defense, mutual combat, or witness bias directly to the Grand Jury.",
      },
    ],
    immediateSteps: [
      "Photograph any defensive bruises, scratches, or torn clothing immediately.",
      "Collect names and phone numbers of independent witnesses and note nearby businesses with exterior cameras.",
      "Do not post about the incident on social media or discuss it with anyone other than your attorney.",
    ],
    faqs: [
      {
        question: "Can an Aggravated Assault with a Deadly Weapon charge be dismissed in Houston?",
        answer:
          "Yes. Through Grand Jury no-bills, self-defense evidence, witness credibility challenges, and trial readiness, felony Aggravated Assault charges can be dismissed or reduced—preserving your freedom and clean record.",
      },
      {
        question: "Does a Class C assault ticket matter?",
        answer:
          "Yes. Simply paying a Class C assault ticket enters a permanent conviction on your record. Always consult a defense lawyer to fight for a dismissal and subsequent expunction.",
      },
    ],
    relatedSlugs: ["domestic-violence", "weapons-charges", "aggravated-robbery"],
  },
  {
    slug: "drug-offenses",
    title: "Drug Crimes & Controlled Substances",
    shortTitle: "Drug Offenses",
    h1: "Houston Drug Crime Defense Lawyer",
    seoTitle: "Houston Drug Possession & Trafficking Lawyer | Harris County Defense",
    metaDescription:
      "Arrested for drug possession, Penalty Group 1–4 controlled substances, or intent to deliver in Houston? Former Harris County Chief Prosecutor Aaron Chapman challenges illegal searches and fights for dismissals.",
    category: "DWI & Narcotics",
    statuteBadge: "TEX. HEALTH & SAFETY CH. 481",
    featured: true,
    summary:
      "Possession of Controlled Substances (Penalty Groups 1–4), THC/vape felony cartridges, Possession with Intent to Deliver, and 4th Amendment suppression defense.",
    heroLead:
      "In Texas, even a tiny amount of a Penalty Group 1 substance—or a single THC vape cartridge (Penalty Group 2)—is prosecuted as a felony. Most drug cases are won or lost on the legality of the traffic stop, search warrant, and forensic lab testing.",
    prosecutorInsight:
      "Narcotics prosecutions depend heavily on warrantless vehicle searches, 'plain smell' claims, K-9 alerts, and 'affirmative links' when multiple people are in a car or apartment. Aaron scrutinizes every second of body-cam video and lab paperwork to file winning Motions to Suppress.",
    charges: [
      {
        charge: "Possession of Marijuana (Under 2 oz / 2–4 oz)",
        statute: "Tex. Health & Safety Code § 481.121",
        classification: "Class B / Class A Misdemeanor",
        penaltyRange: "Up to 180 days–1 year in jail (diversion options often available)",
      },
      {
        charge: "Possession of Controlled Substance — PG 1 or PG 2 (< 1g, incl. THC vapes)",
        statute: "Tex. Health & Safety Code § 481.115 / § 481.116",
        classification: "State Jail Felony",
        penaltyRange: "180 days to 2 years in State Jail; fine up to $10,000",
      },
      {
        charge: "Possession of Controlled Substance — PG 1 (1g to < 4g)",
        statute: "Tex. Health & Safety Code § 481.115(c)",
        classification: "3rd-Degree Felony",
        penaltyRange: "2 to 10 years in TDCJ prison; fine up to $10,000",
      },
      {
        charge: "Manufacture / Delivery / Intent to Deliver (PG 1: 4g to 400g+)",
        statute: "Tex. Health & Safety Code § 481.112",
        classification: "1st-Degree Felony (Enhanced above 400g)",
        penaltyRange: "5 to 99 years or Life (15–99 yrs for 400g+); fines up to $250,000",
      },
    ],
    defenses: [
      {
        title: "4th Amendment Motions to Suppress",
        detail:
          "If officers extended a routine traffic stop without reasonable suspicion (Rodriguez v. United States), conducted a warrantless search without valid consent, or relied on a stale confidential informant warrant, the drugs get suppressed—forcing dismissal.",
      },
      {
        title: "Challenging 'Affirmative Links' (Shared Vehicles & Homes)",
        detail:
          "Proximity alone does not prove knowing possession. When contraband is found in a borrowed car, trunk, or shared residence, the State must prove specific affirmative links tying you to knowing control.",
      },
      {
        title: "Crime Lab & Aggregate Weight Scrutiny",
        detail:
          "Field drug test kits are notoriously prone to false positives. We demand certified lab testing, chain-of-custody verification, and accurate net-weight measurements.",
      },
    ],
    immediateSteps: [
      "Do not consent to additional searches of phones, homes, or vehicles, and do not answer police questions about ownership or sources.",
      "Note exactly why the officer claimed they stopped you and how long you were detained on the roadside.",
      "Contact a defense attorney early to evaluate pre-trial diversion, suppression motions, and record-protection options.",
    ],
    faqs: [
      {
        question: "Why is a THC vape pen or edible a felony in Texas?",
        answer:
          "Unlike flower marijuana, concentrated THC oils, waxes, and edibles fall under Penalty Group 2 of the Texas Controlled Substances Act—making even less than 1 gram a State Jail Felony.",
      },
      {
        question: "Can a first-time drug possession charge be dismissed in Harris County?",
        answer:
          "Often yes—either through a constitutional Motion to Suppress, lab issues, or pre-trial intervention/diversion programs that lead to dismissal and eligibility for expunction.",
      },
    ],
    relatedSlugs: ["dwi", "engaging-in-organized-crime", "weapons-charges"],
  },
  {
    slug: "engaging-in-organized-crime",
    title: "Engaging in Organized Criminal Activity",
    shortTitle: "Organized Crime",
    h1: "Houston Organized Crime Defense Lawyer",
    seoTitle: "Houston Engaging in Organized Criminal Activity Lawyer | Tex. Penal Code § 71.02",
    metaDescription:
      "Charged with Engaging in Organized Criminal Activity (§ 71.02) in Houston? Former Harris County Chief Prosecutor Aaron Chapman defends complex multi-defendant conspiracy indictments.",
    category: "White-Collar & Complex",
    statuteBadge: "TEX. PENAL CODE § 71.02",
    featured: true,
    summary:
      "Multi-defendant indictments, 'combination' conspiracy defenses, and dismantling felony enhancements under Texas Penal Code Chapter 71.",
    heroLead:
      "Texas prosecutors use Engaging in Organized Criminal Activity (§ 71.02) as a massive hammer—turning an ordinary theft, fraud, burglary, or narcotics allegation into an enhanced felony one full degree higher simply by alleging three or more people collaborated.",
    prosecutorInsight:
      "Having prosecuted complex multi-defendant organized crime and financial rings inside the Harris County DA's Office, Aaron Chapman knows the exact legal weak spots in § 71.02 indictments—especially the State's strict burden to prove a continuing 'combination' rather than an isolated group incident.",
    charges: [
      {
        charge: "Engaging in Organized Criminal Activity (Underlying State Jail Felony)",
        statute: "Tex. Penal Code § 71.02(b)",
        classification: "Enhanced to 3rd-Degree Felony",
        penaltyRange: "2 to 10 years in TDCJ prison; fine up to $10,000",
      },
      {
        charge: "Engaging in Organized Criminal Activity (Underlying 3rd-Degree Felony)",
        statute: "Tex. Penal Code § 71.02(b)",
        classification: "Enhanced to 2nd-Degree Felony",
        penaltyRange: "2 to 20 years in TDCJ prison; fine up to $10,000",
      },
      {
        charge: "Engaging in Organized Criminal Activity (Underlying 2nd-Degree / 1st-Degree)",
        statute: "Tex. Penal Code § 71.02(b)",
        classification: "1st-Degree Felony (15–99 yrs if underlying 1st-Degree)",
        penaltyRange: "5 to 99 years (or 15–99 / Life); fine up to $10,000",
      },
    ],
    defenses: [
      {
        title: "No 'Combination' (Continuity Requirement)",
        detail:
          "Under Texas Court of Criminal Appeals precedent (Nguyen v. State), merely committing a single crime with two friends is NOT a 'combination.' The State must prove an intent to establish, maintain, or participate in a continuing course of criminal activity.",
      },
      {
        title: "Severance From Co-Defendants",
        detail:
          "In sprawling multi-defendant cases, juries can unfairly lump passive participants with main actors. Filing strategic Motions for Severance protects you from guilt by association.",
      },
      {
        title: "Challenging Wiretaps, Geofences & Digital Forensics",
        detail:
          "Complex organized crime cases often rely on phone extractions, pole cameras, and multi-agency warrants—giving seasoned defense counsel fertile ground for suppression challenges.",
      },
    ],
    immediateSteps: [
      "Do not communicate with co-defendants or alleged co-conspirators about the case—phone records and jail calls are closely monitored.",
      "Retain an attorney experienced in complex, document-heavy felony discovery immediately.",
      "Do not discuss your case with investigators hoping for a 'deal' without written immunity or formal attorney negotiation.",
    ],
    faqs: [
      {
        question: "Do I have to be in a street gang to be charged with Engaging in Organized Crime?",
        answer:
          "No. Texas Penal Code § 71.02 is routinely used in retail theft rings, catalytic converter cases, auto theft, check fraud, and multi-person drug cases—any allegation involving three or more people collaborating in a continuing course of enumerated crimes.",
      },
      {
        question: "How much does an Organized Crime charge increase my sentence?",
        answer:
          "It elevates the punishment one category higher than the most serious underlying offense (and raises the minimum sentence of an underlying 1st-degree felony from 5 years to 15 years).",
      },
    ],
    relatedSlugs: ["white-collar-crimes", "aggravated-robbery", "theft-burglary"],
  },
  {
    slug: "theft-burglary",
    title: "Theft & Burglary",
    shortTitle: "Theft & Burglary",
    h1: "Houston Theft & Burglary Defense Lawyer",
    seoTitle: "Houston Theft & Burglary Defense Lawyer | Harris County Attorney",
    metaDescription:
      "Charged with shoplifting, felony theft, burglary of a building, or burglary of a habitation in Houston? Former Harris County Chief Prosecutor Aaron Chapman defends your record and freedom.",
    category: "Property & Record Clearing",
    statuteBadge: "TEX. PENAL CODE CH. 30 / CH. 31",
    featured: false,
    summary:
      "Misdemeanor & felony theft across Texas value thresholds, Burglary of a Vehicle, Building, or Habitation, and protecting your career from crimes of moral turpitude.",
    heroLead:
      "Even a misdemeanor theft conviction is classified as a 'crime of moral turpitude'—creating devastating consequences for employment, professional licensing, and immigration status. Burglary of a habitation carries up to 20 years or Life in prison. We fight to keep your record clean.",
    prosecutorInsight:
      "In theft cases, prosecutors rely on store valuation estimates, loss-prevention reports, and aggregation statutes. In burglary cases, they must prove criminal intent at the exact moment of entry—a critical element that often collapses under cross-examination.",
    charges: [
      {
        charge: "Theft (Under $100 / $100–$749 / $750–$2,499)",
        statute: "Tex. Penal Code § 31.03",
        classification: "Class C / Class B / Class A Misdemeanor",
        penaltyRange: "Up to $500 fine up to 1 year in jail & $4,000 fine",
      },
      {
        charge: "Felony Theft ($2,500 to $300,000+)",
        statute: "Tex. Penal Code § 31.03(e)(4)–(7)",
        classification: "State Jail to 1st-Degree Felony",
        penaltyRange: "180 days in State Jail up to 5–99 years or Life",
      },
      {
        charge: "Burglary of a Building / Burglary of a Vehicle",
        statute: "Tex. Penal Code § 30.02 / § 30.04",
        classification: "State Jail Felony / Class A Misdemeanor",
        penaltyRange: "Up to 1 year (Vehicle) or 180 days–2 years State Jail (Building)",
      },
      {
        charge: "Burglary of a Habitation",
        statute: "Tex. Penal Code § 30.02(c)(2) / (d)",
        classification: "2nd-Degree Felony (1st-Degree if felony intent)",
        penaltyRange: "2 to 20 years (or 5–99 years / Life); fine up to $10,000",
      },
    ],
    defenses: [
      {
        title: "Lack of Intent to Deprive / Claim of Right",
        detail:
          "Mistake, accidental checkout error, permission, or a good-faith belief of ownership defeats the specific intent required for Texas theft convictions.",
      },
      {
        title: "Challenging Inflated Property Valuations",
        detail:
          "Fair market value—not inflated retail replacement cost—controls felony thresholds. Challenging valuation can knock a State Jail Felony down to a misdemeanor.",
      },
      {
        title: "Diversion & Clean-Record Preservation",
        detail:
          "For eligible first-time clients, securing a dismissal or pre-trial diversion prevents a permanent moral-turpitude conviction and preserves future expunction eligibility.",
      },
    ],
    immediateSteps: [
      "Do not sign store 'civil demand' admissions or speak with loss-prevention investigators without legal advice.",
      "Gather receipts, bank records, texts, or proof of authorization.",
      "Contact a defense attorney before your first court setting to explore dismissal options.",
    ],
    faqs: [
      {
        question: "Why is a misdemeanor theft conviction so damaging to my career?",
        answer:
          "Theft is legally categorized as a crime of moral turpitude (dishonesty). Background checks flag it immediately for finance, healthcare, corporate, education, and licensing employers—making dismissal and expunction critical.",
      },
    ],
    relatedSlugs: ["white-collar-crimes", "aggravated-robbery", "expunction-nondisclosure"],
  },
  {
    slug: "weapons-charges",
    title: "Weapons & Firearm Charges",
    shortTitle: "Weapons Charges",
    h1: "Houston Weapons & Felon in Possession Defense Lawyer",
    seoTitle: "Houston Weapons & Felon in Possession Lawyer | Texas Firearms Defense",
    metaDescription:
      "Charged with Unlawful Possession of a Firearm by a Felon or Unlawful Carrying of a Weapon in Houston? Former Harris County Chief Prosecutor Aaron Chapman defends your rights.",
    category: "Violent & Family",
    statuteBadge: "TEX. PENAL CODE CH. 46",
    featured: false,
    summary:
      "Unlawful Possession of a Firearm by a Felon (§ 46.04), Unlawful Carrying of a Weapon (UCW), prohibited places, and search-and-seizure challenges.",
    heroLead:
      "Despite Texas's permitless carry laws, weapons prosecutions remain aggressive across Harris and Montgomery Counties—especially Unlawful Possession of a Firearm by a Felon (a 3rd-degree felony) and UCW linked to DWI, family violence orders, or prohibited locations like Houston airports.",
    prosecutorInsight:
      "Weapons charges almost always stem from a traffic stop, airport TSA screening, or home search. Challenging the legality of the stop/search and proving lack of knowing possession in a shared vehicle are frequently case-ending defenses.",
    charges: [
      {
        charge: "Unlawful Carrying of a Weapon (UCW)",
        statute: "Tex. Penal Code § 46.02",
        classification: "Class A Misdemeanor (3rd-Degree if 51% alcohol premises)",
        penaltyRange: "Up to 1 year in jail / $4,000 fine (or 2–10 yrs if felony)",
      },
      {
        charge: "Places Weapons Prohibited (Airports, Schools, Courthouses)",
        statute: "Tex. Penal Code § 46.03",
        classification: "3rd-Degree Felony (or Class A in certain contexts)",
        penaltyRange: "2 to 10 years in TDCJ prison; fine up to $10,000",
      },
      {
        charge: "Unlawful Possession of a Firearm by a Felon",
        statute: "Tex. Penal Code § 46.04(a)",
        classification: "3rd-Degree Felony",
        penaltyRange: "2 to 10 years in TDCJ prison; fine up to $10,000",
      },
      {
        charge: "Possession of Firearm While Subject to Protective Order / Family Violence",
        statute: "Tex. Penal Code § 46.04(b)–(c)",
        classification: "Class A Misdemeanor (Federal felony risk under 18 U.S.C. § 922(g))",
        penaltyRange: "Up to 1 year state jail + severe federal exposure",
      },
    ],
    defenses: [
      {
        title: "Suppressing Illegal Vehicle & Home Searches",
        detail:
          "If officers lacked probable cause or valid consent to search your glovebox, console, trunk, or residence, the firearm must be excluded from evidence.",
      },
      {
        title: "Five-Year Home Possession Exception (§ 46.04(a)(2))",
        detail:
          "Under Texas state law, a person with a prior felony may possess a firearm at their own residence 5 years after release from confinement or supervision (though federal law differs—requiring careful legal navigation).",
      },
      {
        title: "Lack of Knowing Possession (TSA & Shared Vehicles)",
        detail:
          "In airport luggage cases (IAH/Hobby) or shared cars, proving accidental oversight or lack of intentional/knowing possession is a powerful defense to secure dismissal.",
      },
    ],
    immediateSteps: [
      "Do not make admissions about ownership or how long a firearm has been in a vehicle or bag.",
      "Do not assume Texas state exceptions protect you from federal firearm laws—consult counsel immediately.",
    ],
    faqs: [
      {
        question: "What happens if TSA finds a gun in my carry-on bag at Bush (IAH) or Hobby Airport?",
        answer:
          "While criminal prosecution is possible under § 46.03, Texas law provides specific defenses for travelers who promptly depart the screening area when notified, alongside separate federal TSA civil penalties. Early representation helps protect your record.",
      },
    ],
    relatedSlugs: ["assault-aggravated-assault", "domestic-violence", "drug-offenses"],
  },
  {
    slug: "unauthorized-use-motor-vehicle",
    title: "Unauthorized Use of a Motor Vehicle",
    shortTitle: "UUMV",
    h1: "Houston Unauthorized Use of a Motor Vehicle (UUMV) Lawyer",
    seoTitle: "Houston UUMV Defense Lawyer | Unauthorized Use of a Motor Vehicle",
    metaDescription:
      "Charged with Unauthorized Use of a Motor Vehicle (UUMV) in Houston or Harris County? Former Harris County Chief Prosecutor Aaron Chapman defends State Jail Felony auto charges.",
    category: "Property & Record Clearing",
    statuteBadge: "TEX. PENAL CODE § 31.07",
    featured: false,
    summary:
      "Defending State Jail Felony UUMV allegations involving borrowed vehicles, rental disputes, mistaken consent, and mistaken identity.",
    heroLead:
      "Unlike theft, prosecutors don't have to prove you intended to permanently steal a vehicle to charge you with Unauthorized Use of a Motor Vehicle (UUMV)—making it a State Jail Felony that frequently ensnares people over miscommunicated loans, rental extensions, or domestic disputes.",
    prosecutorInsight:
      "UUMV cases often collapse when defense counsel proves the driver had effective consent—or a reasonable good-faith mistake of fact that they had permission from an authorized user.",
    charges: [
      {
        charge: "Unauthorized Use of a Motor Vehicle (UUMV)",
        statute: "Tex. Penal Code § 31.07",
        classification: "State Jail Felony",
        penaltyRange: "180 days to 2 years in State Jail; fine up to $10,000",
      },
    ],
    defenses: [
      {
        title: "Mistake of Fact / Reasonable Belief of Consent",
        detail:
          "If a friend, partner, or acquaintance let you borrow a car without telling you it belonged to someone else—or was overdue to a rental company—you lacked the culpable mental state required for UUMV.",
      },
      {
        title: "Rental & Dealership Civil Disputes",
        detail:
          "Late rental returns or payment disputes are frequently reported as 'stolen' to force collection. Presenting receipts and communication logs can persuade prosecutors to dismiss the felony.",
      },
    ],
    immediateSteps: [
      "Save all text messages, Venmo/Zelle receipts, and rental agreements showing permission or payment attempts.",
      "Speak with a lawyer before giving a recorded statement to auto-theft detectives.",
    ],
    faqs: [
      {
        question: "Is UUMV a felony in Texas?",
        answer:
          "Yes. Unauthorized Use of a Motor Vehicle is a State Jail Felony carrying 180 days to 2 years in State Jail and up to a $10,000 fine—even if the car is returned undamaged.",
      },
    ],
    relatedSlugs: ["theft-burglary", "engaging-in-organized-crime", "expunction-nondisclosure"],
  },
  {
    slug: "prostitution-solicitation",
    title: "Prostitution & Solicitation",
    shortTitle: "Prostitution & Solicitation",
    h1: "Houston Prostitution & Solicitation Defense Lawyer",
    seoTitle: "Houston Solicitation & Prostitution Defense Lawyer | Discreet Representation",
    metaDescription:
      "Arrested in a Houston sting for Solicitation of Prostitution (a State Jail Felony in Texas)? Former Harris County Chief Prosecutor Aaron Chapman provides discreet, decisive defense.",
    category: "Property & Record Clearing",
    statuteBadge: "TEX. PENAL CODE § 43.02 / § 43.021",
    featured: false,
    summary:
      "Discreet representation for Solicitation of Prostitution (State Jail Felony under § 43.021) and Prostitution stings across Harris and Montgomery Counties.",
    heroLead:
      "Texas made Solicitation of Prostitution a **State Jail Felony** in 2021—turning sting arrests in Houston hotels and online decoy operations into life-altering felony indictments that threaten careers, marriages, and professional licenses. Discretion and swift legal intervention are paramount.",
    prosecutorInsight:
      "Undercover vice stings frequently blur the line between ambiguous text messages and an explicit fee-for-sex agreement. Aaron reviews every text log, audio recording, and police report privately to challenge entrapment, lack of explicit agreement, or secure discreet diversion and dismissal.",
    charges: [
      {
        charge: "Prostitution (Offering/Agreeing — 1st Offense)",
        statute: "Tex. Penal Code § 43.02",
        classification: "Class B Misdemeanor (escalates with priors)",
        penaltyRange: "Up to 180 days in jail; fine up to $2,000",
      },
      {
        charge: "Solicitation of Prostitution (1st Offense)",
        statute: "Tex. Penal Code § 43.021",
        classification: "State Jail Felony (3rd-Degree w/ prior; 2nd-Degree if under 18)",
        penaltyRange: "180 days to 2 years in State Jail; fine up to $10,000",
      },
    ],
    defenses: [
      {
        title: "Lack of Explicit Agreement & Ambiguous Communications",
        detail:
          "Vague online messages or paying for companionship without an unambiguous agreement to exchange a fee for sexual conduct do not satisfy the statute.",
      },
      {
        title: "Entrapment & Overzealous Sting Tactics",
        detail:
          "When undercover officers persistently induce someone who had no predisposition to commit an offense, entrapment and constitutional defenses apply.",
      },
      {
        title: "Discreet Pre-Indictment & Diversion Resolution",
        detail:
          "Protecting your privacy, family, and professional reputation is central. We pursue Grand Jury no-bills, dismissals, and record-sealing pathways quietly and efficiently.",
      },
    ],
    immediateSteps: [
      "Do not explain yourself to undercover officers or vice detectives after arrest.",
      "Contact defense counsel promptly—confidential virtual consultations are available 24/7.",
    ],
    faqs: [
      {
        question: "Is Solicitation of Prostitution really a felony in Texas?",
        answer:
          "Yes. Under Texas Penal Code § 43.021, even a first-time solicitation arrest is charged as a State Jail Felony carrying up to 2 years in State Jail and a $10,000 fine.",
      },
    ],
    relatedSlugs: ["expunction-nondisclosure", "white-collar-crimes", "drug-offenses"],
  },
  {
    slug: "expunction-nondisclosure",
    title: "Expunctions & Nondisclosures",
    shortTitle: "Record Clearing",
    h1: "Houston Expunction & Nondisclosure Lawyer",
    seoTitle: "Houston Expunction & Record Sealing Lawyer | Clear Your Texas Record",
    metaDescription:
      "Clear a dismissed arrest, Grand Jury no-bill, acquittal, or deferred adjudication in Harris or Montgomery County. Former prosecutor Aaron Chapman handles Texas expunctions and orders of nondisclosure.",
    category: "Property & Record Clearing",
    statuteBadge: "TEX. CODE CRIM. PROC. CH. 55A / GOV'T CODE CH. 411",
    featured: false,
    summary:
      "Complete destruction of dismissed arrest records (Expunction) and sealing of eligible deferred adjudications and convictions (Order of Nondisclosure).",
    heroLead:
      "Even when your criminal case is dismissed or no-billed by a Grand Jury, your arrest record and mugshot remain visible on background checks until you legally clear them. We help Houston professionals, students, and families erase past charges and move forward cleanly.",
    prosecutorInsight:
      "Expunction petitions must strictly notify every arresting agency, clerk, DPS repository, and prosecutorial database—missing even one agency leaves lingering background-check hits. We draft thorough petitions and coordinate directly with Harris and Montgomery County prosecutors to avoid unnecessary delays.",
    charges: [
      {
        charge: "Full Expunction (Complete Record Destruction)",
        statute: "Tex. Code Crim. Proc. Ch. 55A",
        classification: "Dismissals, Acquittals, No-Bills, Pardons & Qualifying Diversions",
        penaltyRange: "Permanently deletes arrest, court, and DPS records; you may legally deny the arrest",
      },
      {
        charge: "Order of Nondisclosure (Record Sealing)",
        statute: "Tex. Gov't Code Ch. 411, Subch. E-1",
        classification: "Completed Deferred Adjudication & Select 1st-Time Misdemeanors (incl. certain DWIs)",
        penaltyRange: "Seals records from private employers, landlords, and public background checks",
      },
    ],
    defenses: [
      {
        title: "Immediate Expunction After Acquittal or Prosecutor Agreement",
        detail:
          "After a Not Guilty verdict, qualifying pre-trial intervention dismissal, or early prosecutor waiver, you don't always have to wait out the full statute of limitations.",
      },
      {
        title: "First-Time DWI Nondisclosure Eligibility",
        detail:
          "Texas law allows many first-time DWI offenders (with BAC under 0.15 and no accident involving another person) to seal their record after statutory waiting periods.",
      },
    ],
    immediateSteps: [
      "Gather your cause number, county of arrest, and final disposition paperwork (or let us pull it for you).",
      "Schedule a quick flat-fee eligibility review to confirm whether you qualify now or your exact upcoming eligibility date.",
    ],
    faqs: [
      {
        question: "If my case was dismissed, isn't it already off my record?",
        answer:
          "No. A dismissal stops the prosecution, but the arrest record, fingerprints, and court docket remain publicly searchable on background checks until a judge signs an Order of Expunction.",
      },
      {
        question: "What is the difference between an expunction and a nondisclosure?",
        answer:
          "An expunction completely destroys the arrest and court records so you can legally deny the arrest occurred. An Order of Nondisclosure seals the record from private employers and the general public, while law enforcement and certain state licensing boards may still view it.",
      },
    ],
    relatedSlugs: ["dwi", "domestic-violence", "theft-burglary"],
  },
];

export function getPracticeBySlug(slug: string): PracticeArea | undefined {
  return PRACTICE_AREAS.find((p) => p.slug === slug);
}
