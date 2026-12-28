export const subjects = [
  {
    id: "mathematics",
    name: "Mathematics",
    shortName: "Maths",
    category: "Core subject",
    icon: "01",
    color: "emerald",
    description:
      "Build confidence with numbers, algebra, geometry and the skills to solve unfamiliar problems.",
    topics: [
      {
        title: "Number and operations",
        description:
          "Work with fractions, decimals, percentages, ratios and the rules of arithmetic.",
        lessons: ["Fractions and decimals", "Ratio and proportion", "Percentages"],
      },
      {
        title: "Algebra",
        description:
          "Use expressions, equations and patterns to represent and solve problems.",
        lessons: ["Simplifying expressions", "Linear equations", "Sequences"],
      },
      {
        title: "Geometry and measurement",
        description:
          "Explore shapes, angles, perimeter, area and practical measurement.",
        lessons: ["Angles and polygons", "Area and perimeter", "Volume"],
      },
    ],
  },
  {
    id: "integrated-science",
    name: "Integrated Science",
    shortName: "Science",
    category: "Core subject",
    icon: "02",
    color: "blue",
    description:
      "Connect ideas from biology, chemistry and physics to understand the world around you.",
    topics: [
      {
        title: "Living things",
        description:
          "Study cells, body systems, plant processes and how organisms interact.",
        lessons: ["Cells and organisation", "Nutrition", "Ecosystems"],
      },
      {
        title: "Matter and materials",
        description:
          "Describe the states of matter, mixtures and simple chemical changes.",
        lessons: ["States of matter", "Mixtures and separation", "Elements"],
      },
      {
        title: "Energy and forces",
        description:
          "Understand common forms of energy, motion, forces and electricity.",
        lessons: ["Forms of energy", "Forces and motion", "Simple circuits"],
      },
    ],
  },
];

export const questionsBySubject = {
  mathematics: [
    { id: "math-1", question: "What is 3/4 written as a percentage?", options: ["25%", "50%", "75%", "80%"], answer: 2, difficulty: "Easy", topic: "Fractions and decimals" },
    { id: "math-2", question: "Solve for x: 2x + 5 = 17.", options: ["5", "6", "11", "12"], answer: 1, difficulty: "Easy", topic: "Linear equations" },
    { id: "math-3", question: "A rectangle is 8 cm long and 5 cm wide. What is its area?", options: ["13 cm²", "26 cm²", "40 cm²", "80 cm²"], answer: 2, difficulty: "Easy", topic: "Area and perimeter" },
    { id: "math-4", question: "Simplify the ratio 18:24.", options: ["2:3", "3:4", "4:5", "6:8"], answer: 1, difficulty: "Medium", topic: "Ratio and proportion" },
    { id: "math-5", question: "What is the next number in the sequence 4, 7, 10, 13, ...?", options: ["14", "15", "16", "17"], answer: 2, difficulty: "Easy", topic: "Sequences" },
    { id: "math-6", question: "Find the mean of 6, 8, 10 and 12.", options: ["8", "9", "10", "36"], answer: 1, difficulty: "Medium", topic: "Number and operations" },
    { id: "math-7", question: "Two angles in a triangle are 45° and 65°. Find the third angle.", options: ["60°", "70°", "80°", "90°"], answer: 1, difficulty: "Medium", topic: "Angles and polygons" },
    { id: "math-8", question: "What is 15% of 200?", options: ["15", "20", "30", "35"], answer: 2, difficulty: "Medium", topic: "Percentages" },
    { id: "math-9", question: "A cube has sides of 3 cm. What is its volume?", options: ["9 cm³", "18 cm³", "27 cm³", "36 cm³"], answer: 2, difficulty: "Medium", topic: "Volume" },
    { id: "math-10", question: "If y = 3x - 2, what is y when x = 5?", options: ["11", "13", "15", "17"], answer: 1, difficulty: "Hard", topic: "Algebra" },
  ],
  "integrated-science": [
    { id: "sci-1", question: "Which part of a plant absorbs most water from the soil?", options: ["Flower", "Leaf", "Root", "Stem"], answer: 2, difficulty: "Easy", topic: "Living things" },
    { id: "sci-2", question: "What is the process by which green plants make food using sunlight?", options: ["Respiration", "Photosynthesis", "Digestion", "Evaporation"], answer: 1, difficulty: "Easy", topic: "Nutrition" },
    { id: "sci-3", question: "Which state of matter has a fixed volume but takes the shape of its container?", options: ["Gas", "Liquid", "Solid", "Vapour"], answer: 1, difficulty: "Easy", topic: "States of matter" },
    { id: "sci-4", question: "Which method is most suitable for separating sand from water?", options: ["Filtration", "Freezing", "Magnetism", "Sieving"], answer: 0, difficulty: "Medium", topic: "Mixtures and separation" },
    { id: "sci-5", question: "Which organ pumps blood around the human body?", options: ["Brain", "Heart", "Kidney", "Lung"], answer: 1, difficulty: "Easy", topic: "Cells and organisation" },
    { id: "sci-6", question: "What is the main source of energy for Earth?", options: ["Moon", "Sun", "Wind", "Coal"], answer: 1, difficulty: "Easy", topic: "Forms of energy" },
    { id: "sci-7", question: "In a simple circuit, which material is a good electrical conductor?", options: ["Copper", "Plastic", "Rubber", "Wood"], answer: 0, difficulty: "Medium", topic: "Simple circuits" },
    { id: "sci-8", question: "A force can change an object's ____.", options: ["colour only", "motion or shape", "temperature only", "mass"], answer: 1, difficulty: "Medium", topic: "Forces and motion" },
    { id: "sci-9", question: "Which organism is a producer in a food chain?", options: ["Grass", "Hawk", "Mouse", "Snake"], answer: 0, difficulty: "Medium", topic: "Ecosystems" },
    { id: "sci-10", question: "Which of these is an element?", options: ["Air", "Salt water", "Oxygen", "Soil"], answer: 2, difficulty: "Hard", topic: "Elements" },
  ],
};

export const allQuestions = subjects.flatMap((subject) =>
  questionsBySubject[subject.id].map((question) => ({
    ...question,
    subjectId: subject.id,
    subjectName: subject.name,
  })),
);
