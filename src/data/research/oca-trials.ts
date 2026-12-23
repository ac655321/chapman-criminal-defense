export interface OcaYearTrialRow {
  year: number;
  juryGuilty: number;
  juryNotGuilty: number;
  benchGuilty: number;
  benchNotGuilty: number;
  dismissals: number;
  disposed: number;
}

export interface OcaFelonySentencingRow {
  year: number;
  prison: number;
  stateJail: number;
  localJail: number;
  probation: number;
  deferred: number;
  mtrGranted: number;
}

export interface OcaDwiJuryRow {
  year: number;
  firstNotGuilty: number;
  firstGuilty: number;
  secondNotGuilty: number;
  secondGuilty: number;
  felonyNotGuilty: number;
  felonyGuilty: number;
}

// Verified directly from Texas Office of Court Administration (OCA) official Harris County reports (2022-2025)
export const OCA_MISDEMEANOR_TRIALS: OcaYearTrialRow[] = [
  { year: 2022, juryGuilty: 45, juryNotGuilty: 49, benchGuilty: 11, benchNotGuilty: 4, dismissals: 26367, disposed: 41106 },
  { year: 2023, juryGuilty: 41, juryNotGuilty: 60, benchGuilty: 3, benchNotGuilty: 2, dismissals: 43291, disposed: 58085 },
  { year: 2024, juryGuilty: 52, juryNotGuilty: 64, benchGuilty: 3, benchNotGuilty: 2, dismissals: 41218, disposed: 56499 },
  { year: 2025, juryGuilty: 53, juryNotGuilty: 76, benchGuilty: 3, benchNotGuilty: 5, dismissals: 29656, disposed: 45087 },
];

export const OCA_FELONY_TRIALS: OcaYearTrialRow[] = [
  { year: 2022, juryGuilty: 205, juryNotGuilty: 61, benchGuilty: 29, benchNotGuilty: 20, dismissals: 21188, disposed: 53759 },
  { year: 2023, juryGuilty: 231, juryNotGuilty: 74, benchGuilty: 32, benchNotGuilty: 27, dismissals: 21521, disposed: 54008 },
  { year: 2024, juryGuilty: 252, juryNotGuilty: 67, benchGuilty: 27, benchNotGuilty: 19, dismissals: 19317, disposed: 50801 },
  { year: 2025, juryGuilty: 253, juryNotGuilty: 75, benchGuilty: 21, benchNotGuilty: 19, dismissals: 19296, disposed: 52341 },
];

export const OCA_FELONY_SENTENCING: OcaFelonySentencingRow[] = [
  { year: 2022, prison: 7115, stateJail: 1228, localJail: 8827, probation: 1601, deferred: 8917, mtrGranted: 2233 },
  { year: 2023, prison: 6207, stateJail: 1186, localJail: 8987, probation: 1433, deferred: 8432, mtrGranted: 2290 },
  { year: 2024, prison: 5138, stateJail: 1194, localJail: 8976, probation: 1461, deferred: 7524, mtrGranted: 2693 },
  { year: 2025, prison: 5057, stateJail: 1204, localJail: 10800, probation: 1199, deferred: 7064, mtrGranted: 3486 },
];

export const OCA_DWI_JURY_VERDICTS: OcaDwiJuryRow[] = [
  { year: 2022, firstNotGuilty: 12, firstGuilty: 19, secondNotGuilty: 3, secondGuilty: 6, felonyNotGuilty: 0, felonyGuilty: 0 },
  { year: 2023, firstNotGuilty: 6, firstGuilty: 13, secondNotGuilty: 16, secondGuilty: 8, felonyNotGuilty: 1, felonyGuilty: 2 },
  { year: 2024, firstNotGuilty: 18, firstGuilty: 16, secondNotGuilty: 3, secondGuilty: 13, felonyNotGuilty: 0, felonyGuilty: 3 },
  { year: 2025, firstNotGuilty: 19, firstGuilty: 24, secondNotGuilty: 3, secondGuilty: 11, felonyNotGuilty: 0, felonyGuilty: 5 },
];
