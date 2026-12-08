const PORTAL_DATA = {
  // Exact SHA-256 hash for passcode: GITE2026
  passHash: "860f4b8c324e4c7036d802960e3e72716f1b61d14b3c0b9a9b93b37a0b8c587f",

  notices: [
    "Welcome to GITE Academic Hub • Official D.El.Ed Digital Portal of Govt. Institute of Teacher Education, Malappuram.",
    "Zevora College Union (2026–27): Semester 1–4 Question Papers, Study Notes & Syllabus Guide are live.",
    "ദിവസേനയുള്ള K-TET മലയാളം പ്രാക്ടീസ് ചോദ്യങ്ങൾ എല്ലാ ദിവസവും പുതുക്കുന്നതാണ്."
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
    { q: "‘ശ്രമപരാജയ സിദ്ധാന്തം’ (Trial and Error Theory) ആവിഷ്കരിച്ച മനഃശാസ്ത്രജ്ഞൻ ആര്?", o: ["ഇവാൻ പാവ്‌ലോവ്", "എഡ്വേർഡ് തോൺഡൈക്ക്", "ബി.എഫ്. സ്കിന്നർ", "ജീൻ പിയാഷെ"], a: 1 },
    { q: "കുട്ടികളുടെ ബൗദ്ധിക വികാസത്തെ (Cognitive Development) നാല് ഘട്ടങ്ങളായി തിരിച്ചത് ആര്?", o: ["ലെവ് വൈഗോട്സ്കി", "ലോറൻസ് കോൾബർഗ്", "ജീൻ പിയാഷെ", "ജെറോം ബ്രൂണർ"], a: 2 },
    { q: "‘സോൺ ഓഫ് പ്രോക്സിമൽ ഡെവലപ്‌മെന്റ്’ (ZPD) എന്ന ആശയം മുന്നോട്ടുവെച്ചത് ആര്?", o: ["ലെവ് വൈഗോട്സ്കി", "സിഗ്മണ്ട് ഫ്രോയിഡ്", "എറിക് എറിക്സൺ", "എബ്രഹാം മാസ്ലോ"], a: 0 },
    { q: "ദേശീയ വിദ്യാഭ്യാസ നയം (NEP 2020) ശുപാർശ ചെയ്യുന്ന പാഠ്യപദ്ധതി ഘടന ഏതാണ്?", o: ["10+2", "5+3+3+4", "5+4+3+2", "6+3+3+2"], a: 1 },
    { q: "നിരന്തരവും സമഗ്രവുമായ മൂല്യനിർണ്ണയം (CCE) പ്രധാനമായും ലക്ഷ്യമിടുന്നത് എന്തിനെയാണ്?", o: ["വാർഷിക പരീക്ഷയ്ക്ക് മാത്രം", "പഠിതാവിന്റെ സമഗ്ര വികസനം", "കുട്ടികൾക്ക് റാങ്ക് നൽകൽ", "മനഃപാഠമാക്കൽ"], a: 1 }
  ]
};
