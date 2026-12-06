/* ===== The only file you edit day to day. ===== */
/*https://marcsylver.github.io/Portfolio/*/

const SITE = {
  name: "Sylver Challa",
  tagline: "Mechanical engineering student working toward vehicle dynamics and aerodynamics.",
  email: "challamarcsylver@gmail.com",
  number: "4699274557",
  links: [
    { label: "GitHub", url: "https://github.com/marcsylver" },
    //{ label: "LinkedIn", url: "https://www.linkedin.com/in/your-handle" }
  ]
};

/* One block per project. Order here is the order on the site.
   featured: true   shows under "Selected work" (3 to 5 works best)
   draft: true      hides the project everywhere until it is ready
   category: ""     leave empty for now; fill it in later and "All projects" groups itself
   images           first image is the cover. type is a short label: Photo, CAD, Simulated,
                    Measured, Schematic, AI-generated
   notes            [heading, text] pairs. Add, remove or rename them freely. */
const PROJECTS = [
  {
    slug: "acceleration-cancelling",
    title: "Acceleration-cancelling system",
    featured: true,
    draft: false,
    date: "2026",
    role: "Design and build",
    tools: ["CAD", "Prototyping"],
    category: "",
    summary: "A mechanism that cancels the push you feel when a vehicle brakes.",
    tags: ["Mechanism design", "Prototyping"],
    links: [{ label: "Code on GitHub", url: "https://github.com/your-username/your-repo" }],
    images: [
      { src: "images/placeholder.svg", caption: "Cover image: your best photo of the prototype.", type: "Photo" },
      { src: "images/placeholder.svg", caption: "A sketch or CAD view.", type: "CAD" }
    ],
    notes: [
      ["Brief", "Cancel the felt push of linear acceleration, for example during braking."],
      ["Approach", "Describe the v1 ramp prototype and what v2 changes."],
      ["Outcome", "Add what you measured and what you learned."]
    ]
  },
  {
    slug: "suspension-simulator",
    title: "Suspension simulator",
    featured: true,
    draft: false,
    date: "2026",
    role: "Simulation",
    tools: ["Python", "Colab"],
    category: "",
    summary: "A quarter-car model driven over a bump, with the damper tuned for comfort and grip.",
    tags: ["Vehicle dynamics", "Python"],
    links: [{ label: "Code on GitHub", url: "https://github.com/your-username/your-repo" }],
    images: [
      { src: "images/placeholder.svg", caption: "Body height after a 50 mm step, three damper settings.", type: "Simulated" }
    ],
    notes: [
      ["Brief", "Model one corner of a car, drive it over a bump and tune the damper."],
      ["Approach", "Quarter-car model with two second-order equations, solved numerically in Python. Damper swept from low to high."],
      ["Outcome", "Add your plots, your damper recommendation and why."]
    ]
  },
  {
    slug: "bracket-vibration",
    title: "How a bracket shakes",
    featured: true,
    draft: false,
    date: "2026",
    role: "Simulation study",
    tools: ["Fusion", "Modal analysis"],
    category: "",
    summary: "Natural frequencies of an L-bracket, then ribs placed where the mode shape said to.",
    tags: ["CAD", "FEA"],
    links: [],
    images: [
      { src: "images/placeholder.svg", caption: "Mode 1 animation frame.", type: "Simulated" },
      { src: "images/placeholder.svg", caption: "The bracket model.", type: "CAD" }
    ],
    notes: [
      ["Brief", "Find the speeds an L-shaped aluminium bracket likes to vibrate at, then move them."],
      ["Approach", "Modal analysis for five modes. A rib where mode 1 moved most, then one where it barely moved, and compare the shifts."],
      ["Outcome", "Add your frequency table and which rib worked better."]
    ]
  },
  {
    slug: "cooling-curve",
    title: "How things cool down",
    featured: false,
    draft: false,
    date: "2026",
    role: "Experiment",
    tools: ["Python", "Thermometer"],
    category: "",
    summary: "A mug of hot water cooling, fitted with Newton's law of cooling to extract the time constant.",
    tags: ["Experiment", "Data analysis"],
    links: [],
    images: [
      { src: "images/placeholder.svg", caption: "Measured points with the fitted curve.", type: "Measured" }
    ],
    notes: [
      ["Brief", "Measure something cooling, then predict it."],
      ["Approach", "Temperature every 30 seconds, log trick for a straight-line least-squares fit, prediction tested at an unmeasured time."],
      ["Outcome", "Add both time constants and how far off the prediction was."]
    ]
  }
];
