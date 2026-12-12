/* ===== The only file you edit day to day. =====
   Every project below is a draft (hidden). To publish one: fill it in, then set draft: false.
   To add a project, copy a whole block { ... }, paste it after another block, and change the slug. */

const SITE = {
  name: "Sylver Challa",
  tagline: "Mechanical engineering student working toward vehicle dynamics and aerodynamics.",
  email: "challamarcsylver@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/marcsylver" }
    // { label: "LinkedIn", url: "https://www.linkedin.com/in/your-handle" }
  ]
};

const PROJECTS = [
  {
    slug: "acceleration-cancelling",   // unique, lowercase, hyphens; never change it later
    title: "Acceleration-cancelling system",
    draft: true,                       // true = hidden; false = published
    featured: false,                   // true = shows under "Selected work"
    category: "",                      // leave empty for now
    date: "2026",
    tools: ["CAD", "Prototyping"],
    summary: "A mechanism that cancels the push you feel when a vehicle brakes.",
    links: [],
    images: [
      { src: "images/placeholder.svg", caption: "Describe what this image shows." }
    ],
    notes: [
      ["Objective", "What it had to do and why it matters. Constraints such as team size, budget and timeline."],
      ["My contribution", ["Designed ...", "Built ...", "Tested ..."]],
      ["Results", "How it performed against the objective. If it fell short, what you learned."],
      ["Technical details", "Short: tools, method, key numbers."]
    ]
  },
  {
    slug: "suspension-simulator",
    title: "Suspension simulator",
    draft: true,
    featured: false,
    category: "",
    date: "2026",
    tools: ["Python", "Colab"],
    summary: "A quarter-car model driven over a bump, with the damper tuned for comfort and grip.",
    links: [],
    images: [
      { src: "images/placeholder.svg", caption: "Body height after a 50 mm step, three damper settings." }
    ],
    notes: [
      ["Objective", "Model one corner of a car, drive it over a bump and tune the damper."],
      ["My contribution", ["Wrote the equations of motion", "Solved them numerically in Python", "Compared three damper settings"]],
      ["Results", "A sentence about what you found, then a table:", { table: [
        ["Damper setting", "Damping ratio", "Settling time"],
        ["Low", "", ""],
        ["Medium", "", ""],
        ["High", "", ""]
      ] }],
      ["Technical details", "Short: tools, method, key numbers."]
    ]
  },
  {
    slug: "bracket-vibration",
    title: "How a bracket shakes",
    draft: true,
    featured: false,
    category: "",
    date: "2026",
    tools: ["Fusion", "Modal analysis"],
    summary: "Natural frequencies of an L-bracket, then ribs placed where the mode shape said to.",
    links: [],
    images: [
      { src: "images/placeholder.svg", caption: "Mode 1 animation frame." },
      { src: "images/placeholder.svg" }
    ],
    notes: [
      ["Objective", "Find the speeds an L-shaped aluminium bracket likes to vibrate at, then move them."],
      ["My contribution", ["Modeled the bracket", "Ran modal analysis for five modes", "Added ribs and compared the shifts"]],
      ["Results", "Add your frequency table and which rib worked better."],
      ["Technical details", "Short: tools, method, key numbers."]
    ]
  },
  {
    slug: "cooling-curve",
    title: "How things cool down",
    draft: true,
    featured: false,
    category: "",
    date: "2026",
    tools: ["Python", "Thermometer"],
    summary: "A mug of hot water cooling, fitted with Newton's law of cooling to extract the time constant.",
    links: [],
    images: [
      "images/placeholder.svg"
    ],
    notes: [
      ["Objective", "Measure something cooling, then predict it."],
      ["My contribution", ["Measured temperature every 30 seconds", "Fitted the curve by least squares", "Tested a prediction at an unmeasured time"]],
      ["Results", "Add both time constants and how far off the prediction was."],
      ["Technical details", "Short: tools, method, key numbers."]
    ]
  }
];
