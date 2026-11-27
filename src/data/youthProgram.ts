export const youthProgram = {
  name: "Teen Muay Thai",
  ageRange: "Ages 13–15",
  scheduleSummary: "3 classes per week",
  classDaysTimes: "Class days & times to be announced",
  price: "$80/month",
  launchStatus: "Launch date to be announced",
  placementNote:
    "13-year-olds are placed into Teen classes based on individual readiness, not age alone.",
  transitionNote: "Students transition into adult classes at age 16.",
} as const;

export type YouthProgram = typeof youthProgram;
