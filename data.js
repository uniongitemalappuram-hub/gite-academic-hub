const PORTAL_DATA = {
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
    { q: "നിരന്തരവും സമഗ്രവുമായ മൂല്യനിർണ്ണയം (CCE) പ്രധാനമായും ലക്ഷ്യമിടുന്നത് എന്തിനെയാണ്?", o: ["വാർഷിക പരീക്ഷയ്ക്ക് മാത്രം", "പഠിതാവിന്റെ സമഗ്ര വികസനം", "കുട്ടികൾക്ക് റാങ്ക് നൽകൽ", "മനഃപാഠമാക്കൽ"], a: 1 },
    { q: "വിദ്യാഭ്യാസ അവകാശ നിയമം (RTE Act 2009) ഇന്ത്യയിൽ നിലവിൽ വന്നത് എന്ന്?", o: ["2009 ഏപ്രിൽ 1", "2010 ഏപ്രിൽ 1", "2010 ജൂൺ 1", "2009 ഓഗസ്റ്റ് 15"], a: 1 },
    { q: "‘കിന്റർഗാർട്ടൻ’ (Kindergarten) വിദ്യാഭ്യാസ സമ്പ്രദായത്തിന്റെ ഉപജ്ഞാതാവ് ആര്?", o: ["മരിയ മോണ്ടിസോറി", "ഫ്രെഡറിക് ഫ്രോബൽ", "ജോൺ ഡ്യൂയി", "റൂസ്സോ"], a: 1 },
    { q: "‘ബഹുമുഖ ബുദ്ധി സിദ്ധാന്തം’ (Multiple Intelligence Theory) ആവിഷ്കരിച്ചത് ആര്?", o: ["ഹോവാർഡ് ഗാർഡ്നർ", "ചാൾസ് സ്പിയർമാൻ", "ആൽഫ്രഡ് ബിനെ", "സ്റ്റേൺബെർഗ്"], a: 0 },
    { q: "ക്ലാസിക്കൽ കണ്ടീഷനിംഗ് (Classical Conditioning) പരീക്ഷണത്തിന് പാവ്‌ലോവ് ഉപയോഗിച്ച ജീവി ഏതാണ്?", o: ["എലി", "പ്രാവ്", "നായ", "പൂച്ച"], a: 2 },
    { q: "ഓപ്പറന്റ് കണ്ടീഷനിംഗ് (Operant Conditioning) സിദ്ധാന്തത്തിന്റെ ഉപജ്ഞാതാവ് ആര്?", o: ["ബി.എഫ്. സ്കിന്നർ", "തോൺഡൈക്ക്", "കോഹ്‌ലർ", "ബന്ദൂര"], a: 0 },
    { q: "ഉൾക്കാഴ്ചാ പഠനം (Insight Learning) ആവിഷ്കരിച്ച ഗെസ്റ്റാൾട്ട് മനഃശാസ്ത്രജ്ഞൻ ആര്?", o: ["വൂൾഫ്ഗാങ് കോഹ്‌ലർ", "മാക്സ് വെർത്തിമർ", "കുർട്ട് കോഫ്ക", "കുർട്ട് ലെവിൻ"], a: 0 },
    { q: "സാമൂഹിക പഠന സിദ്ധാന്തം (Social Learning Theory) മുന്നോട്ടുവെച്ചത് ആര്?", o: ["ആൽബർട്ട് ബന്ദൂര", "വൈഗോട്സ്കി", "പിയാഷെ", "ബ്രൂണർ"], a: 0 },
    { q: "‘സ്കാഫോൾഡിംഗ്’ (Scaffolding) എന്ന പദം ഏത് മനഃശാസ്ത്രജ്ഞനുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", o: ["ജെറോം ബ്രൂണർ & വൈഗോട്സ്കി", "സ്കിന്നർ", "പാവ്‌ലോവ്", "തോൺഡൈക്ക്"], a: 0 },
    { q: "ആദ്യത്തെ ബുദ്ധിമാപന ശോധകം (Intelligence Test) തയ്യാറാക്കിയത് ആര്?", o: ["ആൽഫ്രഡ് ബിനെ", "ടെർമാൻ", "വെഷ്‌ലർ", "ഗാർഡ്നർ"], a: 0 },
    { q: "ധാർമ്മിക വികാസ സിദ്ധാന്തം (Moral Development Theory) ആവിഷ്കരിച്ചത് ആര്?", o: ["ലോറൻസ് കോൾബർഗ്", "എറിക് എറിക്സൺ", "ജീൻ പിയാഷെ", "ഫ്രോയിഡ്"], a: 0 },
    { q: "മനോവിശ്ലേഷണ സിദ്ധാന്തത്തിന്റെ (Psychoanalytic Theory) ഉപജ്ഞാതാവ് ആര്?", o: ["സിഗ്മണ്ട് ഫ്രോയിഡ്", "കാൾ യുങ്", "ആൽഫ്രഡ് അഡ്‌ലർ", "എറിക്സൺ"], a: 0 },
    { q: "‘പ്രൊജക്റ്റ് രീതി’ (Project Method) വിദ്യാഭ്യാസ രംഗത്ത് കൊണ്ടുവന്നത് ആര്?", o: ["കിൽപാട്രിക്", "ജോൺ ഡ്യൂയി", "റൂസ്സോ", "പെസ്റ്റലോസി"], a: 0 },
    { q: "വാക്കുകൾ തിരിച്ചറിയാനും വായിക്കാനും ബുദ്ധിമുട്ട് നേരിടുന്ന പഠനവൈകല്യം ഏതാണ്?", o: ["ഡിസ്‌ലെക്സിയ (Dyslexia)", "ഡിസ്‌ഗ്രാഫിയ", "ഡിസ്‌കാൽക്കുലിയ", "ഡിസ്‌പ്രാക്സിയ"], a: 0 },
    { q: "ഗണിതക്രിയകൾ ചെയ്യുന്നതിൽ നേരിടുന്ന പഠനവൈകല്യം ഏതാണ്?", o: ["ഡിസ്‌കാൽക്കുലിയ (Dyscalculia)", "ഡിസ്‌ലെക്സിയ", "ഡിസ്‌ഗ്രാഫിയ", "അഫാസിയ"], a: 0 },
    { q: "എഴുതുന്നതിൽ നേരിടുന്ന പഠനവൈകല്യം ഏത് പേരിൽ അറിയപ്പെടുന്നു?", o: ["ഡിസ്‌ഗ്രാഫിയ (Dysgraphia)", "ഡിസ്‌ലെക്സിയ", "ഡിസ്‌കാൽക്കുലിയ", "ഓട്ടിസം"], a: 0 },
    { q: "ദേശീയ പാഠ്യപദ്ധതി ചട്ടക്കൂട് (NCF 2005) ഊന്നൽ നൽകുന്ന പഠനസമീപനം ഏതാണ്?", o: ["ജ്ഞാനനിർമ്മിതി വാദം (Constructivism)", "വ്യവഹാരവാദം", "മനഃപാഠമാക്കൽ", "അധ്യാപക കേന്ദ്രീകൃത പഠനം"], a: 0 },
    { q: "‘പ്രകൃതിയിലേക്ക് മടങ്ങുക’ (Back to Nature) എന്ന് ആഹ്വാനം ചെയ്ത വിദ്യാഭ്യാസ ചിന്തകൻ ആര്?", o: ["റൂസ്സോ", "പ്ലേറ്റോ", "അരിസ്റ്റോട്ടിൽ", "ജോൺ ലോക്ക്"], a: 0 },
    { q: "‘അടിസ്ഥാന വിദ്യാഭ്യാസം’ (Basic Education / നയി താലിം) ആവിഷ്കരിച്ചത് ആര്?", o: ["മഹാത്മാഗാന്ധി", "രവീന്ദ്രനാഥ ടാഗോർ", "സ്വാമി വിവേകാനന്ദൻ", "അരബിന്ദോ"], a: 0 },
    { q: "‘വിശ്വഭാരതി’ സർവ്വകലാശാല സ്ഥാപിച്ച മഹാൻ ആര്?", o: ["രവീന്ദ്രനാഥ ടാഗോർ", "മഹാത്മാഗാന്ധി", "മദൻ മോഹൻ മാളവ്യ", "ഡോ. എസ്. രാധാകൃഷ്ണൻ"], a: 0 },
    { q: "ആവശ്യങ്ങളുടെ ശ്രേണി സിദ്ധാന്തം (Hierarchy of Needs) ആവിഷ്കരിച്ച മനഃശാസ്ത്രജ്ഞൻ ആര്?", o: ["എബ്രഹാം മാസ്ലോ", "കാൾ റോജേഴ്സ്", "സ്കിന്നർ", "തോൺഡൈക്ക്"], a: 0 }
  ]
};
