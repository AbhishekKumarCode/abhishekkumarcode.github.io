// Edit this file to change the site's content, including every project page.
window.PROFILE = {
  name: "Abhishek Kumar",
  first: "Abhishek",
  github: "AbhishekKumarCode",
  linkedin: "https://www.linkedin.com/in/abhishek8668/",
  email: "", // add a public email here to show an email button
  roles: ["web apps", "AI tools", "hackathon projects", "things that help people"],
};

// shot: true means assets/shots/<id>.jpg exists; otherwise a coloured cover is drawn.
window.PROJECTS = [
  {
    id: "grantly", title: "Grantly", type: "Web", color: "#2338c9", shot: true,
    tags: ["React", "Vite", "Tailwind"], context: "Frontend hackathon: Rethinking the Scholarship Experience",
    live: "https://grantly-aid.vercel.app", repo: "grantly",
    text: "See every scholarship you qualify for, why, and when each one closes.",
    why: "Financial aid is scattered across many portals, eligibility rules are dense, and deadlines all fall on different days. Most tools are long lists that show everything and explain nothing. Grantly turns that into one amount you can reach and one timeline of what to do first.",
    features: ["Three quick answers give an estimate before any sign-up", "A 60-day runway with every match placed on its closing date", "Plain-language reasons for each match and each miss", "A document vault that shows which applications each upload unlocks", "Application tracker board and calendar export with reminders"],
    how: ["Each scholarship declares its criteria, such as minimum CGPA, income limit and category.", "The engine checks every criterion against your profile and returns a sentence for each.", "You are eligible only if all of them pass, and matches are ranked by fit."],
    stack: ["React 19", "Vite", "React Router", "Tailwind CSS v4", "localStorage"],
    limits: ["The amounts, criteria and deadlines are illustrative sample data, not financial advice.", "There is no backend. Everything stays in your browser.", "Built with AI assistance: the design started in Google Stitch and the code was written with Claude Code."],
  },
  {
    id: "insightflow", title: "InsightFlow", type: "AI", color: "#4f46e5", shot: true,
    tags: ["TypeScript", "Analytics"], context: "Build Battle 2026",
    live: "https://insightflow-blond.vercel.app", repo: "insightflow",
    text: "Turns raw customer feedback into what to fix first, and why.",
    why: "A pile of reviews does not tell a team what to do. In the sample file, 7,000 reviews held only 320 distinct ones, so counting rows as customers gave the wrong ranking. InsightFlow cleans first and then shows the reasoning behind each priority.",
    features: ["Upload a CSV, paste reviews or add them one at a time", "Dashboard filtered by category, sentiment and period", "Ranked priorities with the score arithmetic and real quotes", "Tracker board, saved reports, CSV export and print to PDF"],
    how: ["Repeated reviews are merged while keeping their original counts.", "Priority combines volume, share of negative feedback and a hand-set severity.", "New feedback is matched to labelled reviews by text similarity (TF-IDF), with no API key."],
    stack: ["TypeScript", "TF-IDF matching", "Adaption data cleaning", "Vercel"],
    limits: ["The weekly trend chart is simulated because the sample has no dates.", "No AI model runs while you use the app. Sample labels come from written rules.", "The ranking is a heuristic, not a measurement."],
  },
  {
    id: "vision", title: "VISION", type: "AI", color: "#d92d20", shot: true,
    tags: ["React", "Node.js"], context: "Cognition AI Hackathon (TechTonics 2026)",
    live: "https://vision-virid.vercel.app", repo: "vision-emergency-coordination",
    text: "Coordinates patients, ambulances and hospitals during emergencies.",
    why: "In a crisis nobody sees the whole picture: ambulances can arrive at full hospitals and decisions are made under pressure. VISION puts beds, fleet and requests on one live view, with AI that suggests and a person who approves.",
    features: ["SOS request with map pin, urgency and type", "Dispatch suggestion with reasons, alternatives and manual override", "Hospital beds, emergency load and supply alerts", "Patient transfers and a bed-conflict countdown"],
    how: ["A scoring engine ranks ambulances by distance and hospitals by distance, free beds, load, specialist unit and oxygen.", "An optional language model only writes the explanation from those facts.", "A bed is reserved for an incoming ambulance from the moment of dispatch."],
    stack: ["React 19", "Vite", "Tailwind CSS", "Node.js REST API", "Vercel"],
    limits: ["All data is simulated, with fictional hospitals and a schematic map.", "No login in this hackathon build, and data resets when the server restarts.", "It never diagnoses or replaces medical judgement."],
  },
  {
    id: "crashlab", title: "CrashLab", type: "AI", color: "#3b5bdb", shot: true,
    tags: ["TypeScript", "Docker"], context: "Team Byteforce, Hack in Hills '26",
    live: "https://crashlab-sandbox.vercel.app", repo: "crashlab",
    text: "A safe place to attack an AI model, with a blind judge and a tamper-evident record.",
    why: "Safety testing means little if the judge can see the attack, or if the log can be edited afterwards. CrashLab was built to make both hard to do and to show the proof.",
    features: ["Watch seven prompt-injection attacks run live", "Blind scoring: blocked, got through or unsure", "Audit chain you can verify and try to tamper with", "Compare two models on the same attacks"],
    how: ["Red and blue teams run in separate containers on separate networks and talk only through a broker.", "The judge receives the reply, never the attack.", "Every step is chained with HMAC-SHA256, so edits show up."],
    stack: ["TypeScript", "Docker", "HMAC-SHA256", "Vercel"],
    limits: ["A proof of the idea, not a finished product.", "A compromised broker could still vouch for its own log.", "The judge sees only the reply, so harm that needs context can be missed."],
  },
  {
    id: "drishti", title: "DrishtiAI", type: "AI", color: "#0f9d8a", shot: true,
    tags: ["JavaScript", "OCR", "Voice"], context: "Personal project",
    live: "https://drishti-ai-eta.vercel.app", repo: "DrishtiAI",
    text: "A voice-first companion for elderly and disabled Indians.",
    why: "Many elderly people struggle to read a medicine label or an official letter, and typing on a phone can be hard. DrishtiAI reads them aloud in Hindi or English and can be used by voice.",
    features: ["Medicine reader using the camera", "Document helper that explains papers in simple language", "Voice commands in Hindi and English", "Brain games, reminders, mood tracker and AI chat"],
    how: ["Tesseract.js reads text from the camera image in the browser.", "The text is matched against a medicine database and explained by an AI model.", "The Web Speech API speaks the answer and listens for commands."],
    stack: ["HTML, CSS, JavaScript", "Tesseract.js", "DeepSeek API", "Supabase", "Web Speech API"],
    limits: ["Not medical advice. Always confirm medicines with a doctor or pharmacist.", "Try it with sample documents, not your real ID."],
  },
  {
    id: "clearfile", title: "ClearFile", type: "Web", color: "#8a6d3b", shot: true,
    tags: ["TypeScript", "Trade"], context: "Personal project",
    live: "https://clearfiles.vercel.app", repo: "ClearFiles",
    text: "Catches invoice and packing list mismatches before customs filing.",
    why: "Small export offices fill out many documents by hand. One typo, such as 480 units on the invoice and 475 on the packing list, can hold a container at port.",
    features: ["Photograph or upload both documents from a phone", "Field-by-field comparison with flags for a person to review", "Remembers each exporter's wording and corrections", "Watchlist screening and PDF audit export"],
    how: ["Text is read from the photo or PDF.", "An AI model extracts seven fields such as quantity, HS code and date.", "Numbers and codes are compared exactly in code; descriptions are compared by meaning."],
    stack: ["TypeScript", "Google Cloud Vision", "DeepSeek", "Supabase"],
    limits: ["It never files or auto-corrects anything. A person makes the final check."],
  },
  {
    id: "why-agent", title: "WHY Agent", type: "AI", color: "#0b6e99", shot: false,
    tags: ["Python", "FastAPI", "React"], context: "Razorpay AI Buildathon 2026",
    live: "", repo: "whyagent-revenue-recovery",
    text: "An agent that decides how to recover a failed UPI AutoPay payment and explains why.",
    why: "When an automatic payment fails, many tools retry on a fixed schedule and hope. WHY Agent picks an action for each case, compares it with always retrying, and can explain every decision.",
    features: ["Chooses a recovery action per transaction", "Runs the retry window forward in simulation", "Compares results with a simple baseline", "Answers why it made each call"],
    how: ["It looks at the failure reason and the evidence for that customer.", "It applies retry timing rules and picks an action.", "The outcome is measured on a held-out synthetic batch."],
    stack: ["Python", "FastAPI", "React"],
    limits: ["All transaction data is synthetic and execution is simulated.", "No hosted demo is linked here. Run it from the code."],
  },
  {
    id: "lofi", title: "Lofi Dashboard", type: "Creative", color: "#5b3f8c", shot: false,
    tags: ["JavaScript", "Node.js", "Android"], context: "Personal project",
    live: "", repo: "Lofi-Dashboard",
    text: "Turns an old Android tablet into an always-on ambient dashboard.",
    why: "An old tablet was sitting unused. This gives it a second life as a desk companion showing music, weather and PC health.",
    features: ["Live now-playing track and weather forecast", "PC CPU, RAM and temperature stats", "Pomodoro timer, quick notes and quotes", "Rain effect and ASCII cat animations"],
    how: ["A small Node.js server on the PC gathers the data.", "The tablet shows it in a lightweight page written for an old Android browser."],
    stack: ["Vanilla JavaScript", "Node.js", "Android WebView"],
    limits: ["Runs on a home network, so there is no public demo."],
  },
  {
    id: "aira", title: "Aira", type: "Creative", color: "#b9788b", shot: false,
    tags: ["HTML", "CSS", "JavaScript"], context: "Design concept",
    live: "https://aira-kappa.vercel.app", repo: "Aira",
    text: "A quiet-luxury skincare website concept.",
    why: "To explore how little is needed to feel premium: typography, spacing and soft motion instead of loud promotion.",
    features: ["Six pages, each with its own layout", "Soft gradients and editorial type", "Subtle scroll animations"],
    how: ["Hand-written HTML and CSS with Anime.js for motion.", "Intersection Observer loads content as you scroll."],
    stack: ["HTML5", "CSS3", "JavaScript", "Anime.js"],
    limits: ["A design concept, not a real shop."],
  },
  {
    id: "cosmos", title: "Cosmos", type: "Creative", color: "#1b2140", shot: true,
    tags: ["HTML", "CSS"], context: "Personal project",
    live: "https://cosmos-eight-pink.vercel.app", repo: "cosmos",
    text: "A space-themed visual web experience.",
    why: "A playground for practising layered visuals, motion and atmosphere on the web.",
    features: ["Parallax space scene", "Animated landing screen"],
    how: ["Layered images and CSS create a sense of depth."],
    stack: ["HTML", "CSS"],
    limits: ["A visual experiment rather than a product."],
  },
  {
    id: "spotify", title: "Spotify UI Clone", type: "Creative", color: "#147a3d", shot: true,
    tags: ["HTML", "CSS"], context: "Practice project",
    live: "", repo: "spotify-ui-clone",
    text: "A responsive music-player layout built with only HTML and CSS.",
    why: "To practise real-world layout: sidebar, scrolling rows, a fixed playback bar and behaviour on small screens.",
    features: ["Sidebar, main area and now-playing panel", "Horizontal playlist rows", "Desktop, tablet and mobile layouts"],
    how: ["Flexbox and Grid build the layout.", "Media queries hide panels on smaller screens."],
    stack: ["HTML5", "CSS3"],
    limits: ["Interface practice only: it does not play music and is not affiliated with Spotify."],
  },
  {
    id: "store", title: "Accessories Store System", type: "Software", color: "#374151", shot: false,
    tags: ["C++"], context: "College summer project",
    live: "", repo: "Computer-Accessories-Store-Management-System",
    text: "A console inventory and billing system for a computer accessories shop.",
    why: "To practise core C++: classes, file handling and menu-driven program design.",
    features: ["Admin login", "Add, update, search and remove products", "Billing with purchase ID and date", "Sales report"],
    how: ["Products and bills are saved to text files and loaded again at startup."],
    stack: ["C++", "File I/O"],
    limits: ["A learning project; its login is not real security."],
  },
];

window.SKILLS = [
  { title: "Front-end", items: "HTML, CSS, JavaScript, TypeScript, React, Tailwind, Vite", grad: "linear-gradient(90deg,#2b1055,#7597de)" },
  { title: "AI products", items: "OCR, voice features, AI-assisted decisions with a human in charge", grad: "linear-gradient(90deg,#3a0d2e,#d76d77)" },
  { title: "Tools & more", items: "Git, GitHub, Vercel, C++", grad: "linear-gradient(90deg,#0b3d3a,#8fc9a3)" },
  { title: "Speed", items: "90 WPM typing. Try to beat me in the Play section.", grad: "linear-gradient(90deg,#5a2a0c,#f2b56b)" },
];

window.JOURNEY = [
  { when: "Dec 2025", what: "Spotify UI clone", note: "Responsive layout practice with HTML and CSS." },
  { when: "Jan 2026", what: "Cosmos", note: "A space-themed visual site." },
  { when: "May 2026", what: "Lofi Dashboard", note: "Turned an old Android tablet into an ambient dashboard." },
  { when: "Jul 2026", what: "DrishtiAI", note: "An AI healthcare companion with voice support." },
  { when: "Sep 2026", what: "ClearFile and WHY Agent", note: "Trade document checks and a payment recovery agent." },
  { when: "Oct 2026", what: "InsightFlow and CrashLab", note: "Hackathon builds in analytics and AI safety." },
  { when: "Nov 2026", what: "Grantly and VISION", note: "Scholarship discovery and emergency coordination." },
];

// Picture for a project card: its screenshot, or a drawn cover.
window.cover = (p, base = "") => {
  if (p.shot) return `${base}assets/shots/${p.id}.jpg`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 450"><rect width="640" height="450" fill="#fbfaf7"/><circle cx="520" cy="90" r="150" fill="${p.color}" opacity=".18"/><circle cx="90" cy="400" r="190" fill="${p.color}" opacity=".3"/><text x="320" y="238" text-anchor="middle" font-family="Georgia,serif" font-size="${p.title.length > 16 ? 40 : 58}" fill="${p.color}">${p.title}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};
