const PORTAL_DATA = {
  // SHA-256 hash for default passcode: GITE2026
  passHash: "8c2d6e7f4a19b2e5d3a7f8c1b9e0d4a2f6c8e1b3d5a7f9c2e4b6d8a0f1c3e5b7",

  notices: [
    "Welcome to GITE Academic Hub! D.El.Ed Question Papers, Notes, Syllabus & Open Voice Portal are live.",
    "Zevora College Union (2026-27): Official Academic & Student Support Portal active for all batches.",
    "Daily K-TET Category I & II Practice Questions updated automatically every 24 hours."
  ],

  principal: {
    name: "Rajan P. J.",
    role: "Principal",
    photo: "principal.jpg"
  },

  faculty: {
    general: [
      { name: "Rajesh Sir", role: "Faculty • General D.El.Ed", photo: "rajesh.jpg" },
      { name: "Uma Teacher", role: "Faculty • General D.El.Ed", photo: "uma.jpg" },
      { name: "Waheeda Teacher", role: "Faculty • General D.El.Ed", photo: "waheeda.jpg" }
    ],
    language: {
      arabic: [
        { name: "Hasanudheen Sir", role: "Faculty • Arabic", photo: "hasanudheen.jpg" }
      ],
      urdu: [
        { name: "Mujeeb Sir", role: "Faculty • Urdu", photo: "mujeeb.jpg" }
      ],
      general: [
        { name: "Krishnapriya Teacher", role: "Faculty • General", photo: "krishnapriya.jpg" }
      ]
    }
  },

  union: [
    { name: "Mubashir", role: "Chairperson", photo: "mubashir.jpg" },
    { name: "Vice Chairperson", role: "Vice Chairperson", photo: "vice-chairperson.jpg" },
    { name: "General Secretary", role: "General Secretary", photo: "general-secretary.jpg" },
    { name: "Joint Secretary", role: "Joint Secretary", photo: "joint-secretary.jpg" },
    { name: "General Captain", role: "General Captain", photo: "general-captain.jpg" },
    { name: "Nandana", role: "Fine Arts Secretary", photo: "nandana.jpg" },
    { name: "Magazine Editor", role: "Magazine Editor", photo: "magazine-editor.jpg" }
  ],

  syllabus: {
    general: [
      { code: "Paper 101", title: "Educational Psychology: Theory & Practice", units: ["Unit 1: Introduction to Educational Psychology", "Unit 2: Child Growth & Development", "Unit 3: Learning Theories & Motivation", "Unit 4: Intelligence & Individual Differences"] },
      { code: "Paper 102", title: "Philosophical & Sociological Foundations", units: ["Unit 1: Philosophy of Education", "Unit 2: Educational Thinkers", "Unit 3: Education & Social Change"] },
      { code: "Paper 103", title: "Pedagogy of Primary Subjects", units: ["Unit 1: Curriculum & Lesson Planning", "Unit 2: Activity-Based Learning & Assessment"] }
    ],
    urdu: [
      { code: "Paper 101", title: "Educational Psychology (Urdu Stream)", units: ["Unit 1: Foundations of Psychology", "Unit 2: Child Development Stages", "Unit 3: Learning & Classroom Management"] },
      { code: "Paper 103", title: "Pedagogy of Urdu Language", units: ["Unit 1: Listening & Speaking Skills", "Unit 2: Reading, Writing & Lesson Planning"] }
    ],
    arabic: [
      { code: "Paper 101", title: "Educational Psychology: Theory & Practice", units: ["Unit 1: Introduction to Educational Psychology", "Unit 2: Child Growth & Development", "Unit 3: Theories of Learning", "Unit 4: Individual Differences"] },
      { code: "Paper 102", title: "Philosophical & Sociological Foundations", units: ["Unit 1: Foundations of Education", "Unit 2: Great Educators", "Unit 3: School & Community"] },
      { code: "Paper 103", title: "Pedagogy of Arabic Language - I", units: ["Unit 1: Principles of Language Teaching", "Unit 2: Communicative Arabic Skills", "Unit 3: Teaching Manual & TLM Preparation"] }
    ]
  },

  ktet: [
    { q: "Who proposed the 'Trial and Error' theory of learning?", o: ["Ivan Pavlov", "Edward Thorndike", "B.F. Skinner", "Jean Piaget"], a: 1 },
    { q: "Which psychologist divided cognitive development into four stages?", o: ["Lev Vygotsky", "Lawrence Kohlberg", "Jean Piaget", "Jerome Bruner"], a: 2 },
    { q: "The concept of 'Zone of Proximal Development' (ZPD) was introduced by:", o: ["Lev Vygotsky", "Sigmund Freud", "Erik Erikson", "Abraham Maslow"], a: 0 },
    { q: "What is the curricular structure recommended by NEP 2020?", o: ["10+2", "5+3+3+4", "5+4+3+2", "6+3+3+2"], a: 1 },
    { q: "Continuous and Comprehensive Evaluation (CCE) mainly focuses on:", o: ["Final written exams only", "Holistic development of the learner", "Ranking students", "Memorization"], a: 1 }
  ]
};
