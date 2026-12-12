/* ===== The only file you edit day to day. =====
   Every project below is a draft (hidden). To publish one: fill it in, then set draft: false.
   To add a project, copy a whole block { ... }, paste it after another block, and change the slug. */

// Live site: https://marcsylver.github.io/Portfolio/

const SITE = {
  name: "Sylver Challa",
  tagline: "Mechanical engineering student interested in analysis and simulation for aerodynamics and vehicle dynamics.",
  email: "challamarcsylver@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/marcsylver" }
    // { label: "LinkedIn", url: "https://www.linkedin.com/in/your-handle" }
  ]
};

const PROJECTS = [
  {
    slug: "modal-analysis",   // unique, lowercase, hyphens; never change it later
    title: "Bracket modal shapes",
    draft: false,                       // true = hidden; false = published
    featured: true,                   // true = shows under "Selected work"
    category: "",                      // leave empty for now
    date: "2026",
    tools: ["Fusion 360 (3D CAD, FEA)"],
    summary: "A study of the natural frequencies of a bracket and how different ribs can affect its handling of vibrations.",
    links: [],
    images: [
       "images/project1/study-view.png",
      { src: "images/project1/study-view.png", caption: "Initial view of the modal analysis." },
       {src: "images/project1/no-rib.png", caption: " Analysis result without rib"},
       {src: "images/project1/rib1.png", caption: " Analysis result with center rib. Thickness 5mm"},
       {src: "images/project1/rib2.png", caption: " Analysis result with twin ribs. Thickness 2mm"}
    ],
    notes: [
      ["Objective", "Study the basics of modal analysis and the process of modifying a geometry to better handle loading scenarios and vibrations."],
     ["Results", "Comparison of the first three modal frequencies across each L-bracket rib configuration under fixed-fixed mounting constraints:", { table: [
  ["Configuration", "Mode 1 Frequency (Hz)", "Mode 2 Frequency (Hz)", "Mode 3 Frequency (Hz)"],
  ["No Rib", "8,001.123", "14,277.18", "17,460.00"],
  ["Rib 1 (Center Rib)", "7,972.349", "14,509.62", "17,554.26"],
  ["Rib 2 (Twin Side Ribs)", "7,989.488", "14,404.93", "17,536.269"]
] }, "Because the bracket is bolted at both ends the principal bending shape is already prevented."+
     " Thus, although the twin ribs configuration offers a better resistance to static stress, the no rib version is preferred in case vibration is the only concern"+ 
     " because it uses less material and has a high enough modal frequency"],
 ["Technical details", "Focused the modifications on the first modal frequency since the higher modes were very unlikely in the loading scenario I considered"]
    ]
  },






   
  {
    slug: "mitigate-acceleration",
    title: "Linear acceleration mitigation",
    draft: false,
    featured: true,
    category: "",
    date: "2026",
    tools: ["Python", "Colab"],
    summary: "A quarter-car model driven over a bump, with the damper tuned for comfort and grip.",
    links: [],
    images: [
      { src: "images/placeholder.svg", caption: "Body height after a 50 mm step, three damper settings." }
       { video: "https://youtube.com/shorts/R8KwOoPnA5E?si=TjEbwu8HTvnUgFM0", caption: "Ramp fit test." },
       { video: "https://youtube.com/shorts/88vPeQomku0?si=u_DyrVAdLwGx3dW1", caption: "Demo finished assembly." },
       
    ],
    notes: [
      ["Objective", "Model one corner of a car, drive it over a bump and tune the damper."],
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
      ["Results", "Add both time constants and how far off the prediction was."],
      ["Technical details", "Short: tools, method, key numbers."]
    ]
  }
];
