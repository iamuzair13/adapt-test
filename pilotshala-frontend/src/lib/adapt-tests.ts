export type AdaptTestSlug = "apq" | "cognitive" | "maths" | "fast" | "control";

export type AdaptTestSession = {
  id: number;
  label: string;
  hasExample: boolean;
  content?: {
    title?: string;
    intro?: string;
    sectionTitle?: string;
    bullets?: string[];
  };
  example?: {
    question: string;
    options: Array<string | { kind: "dots"; dots: string[] }>;
    correctOptionIndex: number;
    reasonLines: string[];
  };
};

export type AdaptTestContent = {
  slug: AdaptTestSlug;
  title: string;
  intro: string;
  measuresTitle: string;
  measures: string[];
  sessions: AdaptTestSession[];
};

const makeSessions = (count: number): AdaptTestSession[] =>
  Array.from({ length: count }).map((_, i) => ({
    id: i + 1,
    label: `Session ${i + 1}`,
    hasExample: true,
  }));

export const ADAPT_TESTS: Record<AdaptTestSlug, AdaptTestContent> = {
  apq: {
    slug: "apq",
    title: "APQ (Aviation Personality Questionnaire)",
    intro: "This test assesses personality and behavioural traits relevant to aviation.",
    measuresTitle: "It measures how well you can:",
    measures: [
      "Follow procedures",
      "Stay disciplined",
      "Handle pressure",
      "Work responsibly",
      "Maintain consistency",
    ],
    sessions: makeSessions(5),
  },
  cognitive: {
    slug: "cognitive",
    title: "Cognitive Test",
    intro: "A cognitive test refers to a test that assesses your mental abilities.",
    measuresTitle: "It measures how well you can:",
    measures: [
      "Think and understand",
      "Solve problems",
      "Calculate quickly",
      "Remember information",
      "Focus and multitask",
      "React fast and accurately",
    ],
    sessions: [
      {
        id: 1,
        label: "Session 1",
        hasExample: true,
        content: {
          title: "Numerical Ability Test:",
          intro:
            "It checks how fast and correctly you can calculate, compare, and understand numbers.",
          sectionTitle: "What is tested:",
          bullets: [
            "Basic addition, subtraction, multiplication, division",
            "Percentages",
            "Ratios & proportions",
            "Averages",
            "Speed/time/distance",
            "Simple data interpretation (tables, charts)",
          ],
        },
        example: {
          question:
            "A pilot flies at a speed of 240 km/h. How much distance will the aircraft cover in 30 minutes?",
          options: ["60 km", "100 km", "120 km", "180 km"],
          correctOptionIndex: 2,
          reasonLines: [
            "30 minutes = 0.5 hours",
            "Distance = 240 × 0.5 = 120 km",
          ],
        },
      },
      {
        id: 2,
        label: "Session 2",
        hasExample: true,
        content: {
          title: "Logical Reasoning:",
          intro:
            " is the ability to think clearly and make correct decisions using logic, not guesswork.",
          sectionTitle: "In a logical reasoning test, you may see:",
          bullets: [
            "Pattern and sequence questions",
            "Statements and conclusions",
            "Puzzles and arrangements",
            "Cause-effect questions",
            "Syllogisms (if–then logic)",
          ],
        },
        example: {
          question:
            "2, 4, 8, 16, ___?",
          options: ["18", "24", "32", "30"],
          correctOptionIndex: 2,
          reasonLines: [
            "Each number is multiplied by 2.",
          ],
        },
      },
      {
        id: 3,
        label: "Session 3",
        hasExample: true,
        content: {
          title: "Spatial Orientation:",
          intro:
            "  is the ability to understand your position and movement in space.",
          sectionTitle: "You may be asked to:",
          bullets: [
            "Identify left / right / up / down after rotation",
            "Understand maps, diagrams, or cockpit displays",
            "Predict how an object will look after turning or flipping",
          ],
        },
        example: {
          question:
            "You are facing West. You turn 270° clockwise, then 180°",
          options: ["North", "South", "East", "West"],
          correctOptionIndex: 0,
          reasonLines: [
            "Facing West initially.",
            "Turn 270° clockwise: 90° clockwise = North, 180° clockwise = East, 270° clockwise = South",
            "Then turn 180° from South: 180° from South = North",
          ],
        },
      },
      {
        id: 4,
        label: "Session 4",
        hasExample: true,
        content: {
          title: "Pattern Recognition:",
          intro:
            "   is the ability to identify rules, trends, or sequences in numbers, shapes, symbols, or figures and predict the next correct item.",
          sectionTitle: "You may be asked to:",
          bullets: [
            "Number sequences (e.g. 2, 4, 8, ?)",
            "Shape or symbol sequences",
            "Finding the odd one out",
            "Completing a visual pattern",
          ],
        },
        example: {
          question:
            "Odd one out",
          options: [
            { kind: "dots", dots: ["red", "blue", "red"] },
            { kind: "dots", dots: ["green", "green", "green"] },
            { kind: "dots", dots: ["red", "red", "red"] },
            { kind: "dots", dots: ["blue", "green", "blue"] },
          ],
          correctOptionIndex: 3,
          reasonLines: [
            "(Others follow a single-color or symmetric pattern)",
          ],
        },
      },
      // ...makeSessions(3).map((s) => ({
      //   ...s,
      //   id: s.id + 2,
      //   label: `Session ${s.id + 2}`,
      // })),
    ],
  },
  maths: {
    slug: "maths",
    title: "Maths/Physics/English",
    intro: "This test evaluates your core aptitude in maths, physics, and english.",
    measuresTitle: "It measures how well you can:",
    measures: [
      "Apply basic formulas",
      "Reason logically",
      "Understand written instructions",
      "Work under time pressure",
    ],
    sessions: makeSessions(5),
  },
  fast: {
    slug: "fast",
    title: "Fast",
    intro: "This test evaluates speed + accuracy under strict time limits.",
    measuresTitle: "It measures how well you can:",
    measures: ["Maintain speed", "Avoid mistakes", "Stay focused"],
    sessions: makeSessions(5),
  },
  control: {
    slug: "control",
    title: "Control & Corrdination",
    intro: "This test evaluates hand-eye control and coordination.",
    measuresTitle: "It measures how well you can:",
    measures: ["Coordinate", "Maintain control", "Respond quickly"],
    sessions: makeSessions(5),
  },
};

export function getAdaptTestContent(slug: string): AdaptTestContent | null {
  if (slug in ADAPT_TESTS) return ADAPT_TESTS[slug as AdaptTestSlug];
  return null;
}
