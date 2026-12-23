// Verified directly from Texas Office of Court Administration (OCA) official Harris County reports (2022-2025)

export const OCA_MTR_DATA = [
  { year: 2022, felGranted: 2233, felDenied: 3535, misdGranted: 380, misdDenied: 517 },
  { year: 2023, felGranted: 2290, felDenied: 3820, misdGranted: 457, misdDenied: 520 },
  { year: 2024, felGranted: 2693, felDenied: 4387, misdGranted: 483, misdDenied: 491 },
  { year: 2025, felGranted: 3486, felDenied: 4121, misdGranted: 604, misdDenied: 556 },
] as const;

export const OCA_SENTENCING_DATA = [
  { year: 2022, prison: 7115, stateJail: 1228, localJail: 8827, probation: 1601, deferred: 8917, dismissals: 21188 },
  { year: 2023, prison: 6207, stateJail: 1186, localJail: 8987, probation: 1433, deferred: 8432, dismissals: 21521 },
  { year: 2024, prison: 5138, stateJail: 1194, localJail: 8976, probation: 1461, deferred: 7524, dismissals: 19317 },
  { year: 2025, prison: 5057, stateJail: 1204, localJail: 10800, probation: 1199, deferred: 7064, dismissals: 19296 },
] as const;

export const OCA_COUNSEL_DATA = [
  { year: 2022, felAppointed: 52234, felRetained: 17190, misdAppointed: 33802, misdRetained: 14575 },
  { year: 2023, felAppointed: 55113, felRetained: 15956, misdAppointed: 39077, misdRetained: 20361 },
  { year: 2024, felAppointed: 54049, felRetained: 13147, misdAppointed: 42063, misdRetained: 18187 },
  { year: 2025, felAppointed: 42940, felRetained: 12477, misdAppointed: 36299, misdRetained: 13547 },
] as const;

export const OCA_MENTAL_HEALTH_DATA = [
  { year: 2022, felAssessments: 9063, felCompetency: 962, misdAssessments: 3570, misdCompetency: 362 },
  { year: 2023, felAssessments: 9123, felCompetency: 1338, misdAssessments: 4725, misdCompetency: 448 },
  { year: 2024, felAssessments: 4974, felCompetency: 1950, misdAssessments: 2347, misdCompetency: 638 },
  { year: 2025, felAssessments: 6148, felCompetency: 1582, misdAssessments: 3384, misdCompetency: 640 },
] as const;

export const OCA_SOLICITATION_DATA = [
  { year: 2022, solicitation: 431, prostitution: 70, compelling: 35, trafficking: 36 },
  { year: 2023, solicitation: 669, prostitution: 93, compelling: 15, trafficking: 36 },
  { year: 2024, solicitation: 240, prostitution: 79, compelling: 37, trafficking: 8 },
  { year: 2025, solicitation: 261, prostitution: 141, compelling: 24, trafficking: 21 },
] as const;

export const OCA_BACKLOG_DATA = [
  {
    year: 2022,
    fel90: 8442,
    fel180: 8064,
    fel365: 14496,
    felOver365: 22757,
    felActiveEnd: 33233,
    felInactiveEnd: 20056,
    misd30: 4327,
    misd60: 1912,
    misd90: 1868,
    misdOver90: 32999,
    misdActiveEnd: 35467,
    misdInactiveEnd: 25953,
  },
  {
    year: 2023,
    fel90: 10608,
    fel180: 10528,
    fel365: 15449,
    felOver365: 17423,
    felActiveEnd: 24336,
    felInactiveEnd: 19500,
    misd30: 7436,
    misd60: 3878,
    misd90: 4011,
    misdOver90: 42760,
    misdActiveEnd: 25907,
    misdInactiveEnd: 27192,
  },
  {
    year: 2024,
    fel90: 12893,
    fel180: 11850,
    fel365: 14073,
    felOver365: 11985,
    felActiveEnd: 20374,
    felInactiveEnd: 19384,
    misd30: 8019,
    misd60: 5184,
    misd90: 5448,
    misdOver90: 37848,
    misdActiveEnd: 23824,
    misdInactiveEnd: 26984,
  },
  {
    year: 2025,
    fel90: 16180,
    fel180: 11798,
    fel365: 13227,
    felOver365: 11136,
    felActiveEnd: 15569,
    felInactiveEnd: 18352,
    misd30: 8208,
    misd60: 4763,
    misd90: 4409,
    misdOver90: 27707,
    misdActiveEnd: 24245,
    misdInactiveEnd: 23728,
  },
] as const;

export const OCA_SUPPRESS_DATA = [
  { year: 2022, felSuppress: 3133, felDisposed: 53759, misdSuppress: 16, misdDisposed: 41106 },
  { year: 2023, felSuppress: 691, felDisposed: 54008, misdSuppress: 10, misdDisposed: 58085 },
  { year: 2024, felSuppress: 282, felDisposed: 50801, misdSuppress: 17, misdDisposed: 56499 },
  { year: 2025, felSuppress: 174, felDisposed: 52341, misdSuppress: 20, misdDisposed: 45087 },
] as const;
