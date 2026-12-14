// All site copy lives here. Keep public work descriptions in sync with the one-page résumé.

export const profile = {
  name: "Rajat Sharma",
  role: "Backend & Platform Engineer",
  location: "Toronto, Ontario",
  email: "rajat.jc@gmail.com",
  url: "https://rajatjc.github.io",
  status: "Open to backend and platform roles",
  tagline:
    "I build tools that help engineers figure out why a Maximo deployment is stuck. After work, I make Mac apps and occasionally",
  description:
    "Rajat Sharma, a backend and platform engineer in Toronto. I work on IBM Maximo and build side projects like Utter, a dictation app for my Mac.",
};

// Versioned by next.config.ts so a new résumé is never served from cache.
export const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL ?? "/resume.pdf";

export const socials = [
  { label: "GitHub", href: "https://github.com/rajatjc", handle: "rajatjc" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rajatjc", handle: "in/rajatjc" },
  { label: "LeetCode", href: "https://leetcode.com/rajatjc/", handle: "rajatjc" },
  { label: "X", href: "https://x.com/rajatjcc", handle: "@rajatjcc" },
];

export const stories = [
  {
    topic: "Kubernetes",
    question: "Is this deployment actually down?",
    answer: "A missing pod used to leave me with a second question. Was anything supposed to be running? I built a dashboard that puts the expected state next to what Kubernetes sees. Now it’s clear when someone deliberately scaled a service down and when it’s struggling to start.",
  },
  {
    topic: "Kafka",
    question: "Why did one outage send so many alerts?",
    answer: "Several copies of a service could spot the same problem. Each had a good reason to send an alert. I used a shared lock in Redis and a short-lived record of the last notification so the other instances could tell someone had already raised it.",
  },
];

export const about = [
  "I started out working on telecom software in New Delhi. I moved to Montréal for my master’s at Concordia, and now I live in Toronto.",
  "At IBM, I started on Envizi, working on how we look up organizations and spot problems with Kafka. These days I work on Maximo, helping set up customer environments and building tools for the engineers who look after them.",
  "I like side projects that start with something I want to fix. I wanted to dictate into the app I already had open. That turned into Utter. Then I had to teach it to stop answering the questions I was dictating.",
];

export const education = [
  {
    school: "Concordia University",
    degree: "Master of Applied Computer Science",
    detail: "GPA 3.6 / 4.3 · Golden Key Scholar",
    dates: "2022 – 2024",
    place: "Montréal",
  },
  {
    school: "Guru Gobind Singh Indraprastha University",
    degree: "B.Tech, Information Technology",
    detail: "GPA 3.9 / 4.3",
    dates: "2017 – 2021",
    place: "New Delhi",
  },
];

export type Job = {
  company: string;
  team?: string;
  title: string;
  dates: string;
  place: string;
  points: string[];
  tech: string[];
};

export const jobs: Job[] = [
  {
    company: "IBM",
    team: "Maximo",
    title: "Software Developer",
    dates: "Apr 2026 – Present",
    place: "Markham, ON",
    points: [
      "I built a Next.js dashboard that shows engineers where a deployment got stuck and links them to the relevant logs.",
      "I extended a Go health API and changed how we identify customer environments so they can move between groups.",
      "I automated Db2 setup on Amazon RDS and limited database access to the tenant that needs it.",
      "I added Helm tests to the build pipeline to catch deployment issues earlier.",
    ],
    tech: ["Go", "Python", "Kubernetes", "OpenShift", "Helm", "Tekton", "Argo CD", "Terraform", "AWS", "Db2", "Next.js"],
  },
  {
    company: "IBM",
    team: "Envizi",
    title: "Software Developer",
    dates: "Oct 2024 – Mar 2026",
    place: "Markham, ON",
    points: [
      "I designed Cassandra tables so we could start with an organization and look up either its parent or its children.",
      "I added Kafka health checks and used Redis to keep several running copies of a service from sending the same alert.",
      "I built a Spring Boot API for configuring menus. It checks for duplicate entries and cleans up partial changes if a request fails.",
      "I wrote Python APIs for searching XBRL reporting taxonomies and cached the parsed data so each search could reuse it.",
    ],
    tech: ["Java", "Spring Boot", "Python", "Cassandra", "Kafka", "Redis", "Kubernetes", "Argo CD"],
  },
  {
    company: "Tejas Networks",
    title: "Software Developer",
    dates: "Aug 2021 – Aug 2022",
    place: "New Delhi, India",
    points: [
      "I worked on telecom network management software in Java and Spring Boot and led the move from ActiveMQ to Kafka.",
      "I wrote SQL queries that brought data from several sources into the same report.",
    ],
    tech: ["Java", "Spring Boot", "Kafka", "SQL", "AngularJS"],
  },
  {
    company: "Apisero",
    title: "Software Engineer",
    dates: "Jun 2021 – Jul 2021",
    place: "Gurugram, India",
    points: [
      "I worked on Java and Scala services, including a product search API.",
      "I wrote TypeScript APIs, set up Jenkins builds and helped host a shared component library on AWS.",
    ],
    tech: ["Java", "Scala", "TypeScript", "AWS", "Jenkins"],
  },
  {
    company: "Verbose Techlabs",
    title: "Flutter Development Intern",
    dates: "Jun 2020 – Aug 2020",
    place: "New Delhi, India",
    points: [
      "I worked on Flutter apps and connected the mobile and backend pieces of in-app video calling with Agora.",
    ],
    tech: ["Flutter", "Dart", "Agora"],
  },
];

export type Project = {
  name: string;
  blurb: string;
  points?: string[];
  tech: string[];
  repo?: string;
  demo?: string;
  demoLabel?: string;
  demoNote?: string;
  benchmark?: { url: string; label: string };
  // Screenshots in public/, 400 × 760. href opens the game on that item.
  shots?: { src: string; alt: string; caption: string; href: string }[];
  // Wide app screenshots in public/, 1080 × 280 (a Mac menu bar with the notch).
  // video: an optional muted looping MP4 of the same size, shown instead of src (src is its poster).
  screens?: { src: string; alt: string; caption: string; video?: string }[];
  // Whole app-window screenshots in public/, landscape, at their own size.
  windows?: { src: string; alt: string; caption: string; width: number; height: number }[];
};

export const featured: Project[] = [
  {
    name: "Utter",
    blurb:
      "I wanted to dictate straight into whichever Mac app I had open. Hold a key, talk and let go. Utter cleans up false starts and types the result at the cursor.",
    points: [
      "Parakeet handles dictation on the Mac by default. You can switch to Whisper for other languages.",
      "A second model edits the transcript. If it tries to answer a dictated question, Utter discards the edit.",
      "The notch shows when Utter is listening. Voice commands that run in Terminal need a separate confirmation.",
    ],
    benchmark: { url: "https://github.com/rajatjc/utter/blob/main/docs/INSTALL.md#speed", label: "Compare dictation times on an M3 Pro" },
    tech: ["Swift", "SwiftUI", "AppKit", "Core ML", "Parakeet", "Whisper"],
    repo: "https://github.com/rajatjc/utter",
    screens: [
      { src: "/projects/utter/listening.jpg", video: "/projects/utter/dictation.mp4", alt: "A dictation in the notch: five glowing outlined blobs and a waveform move with the voice and jolt when speech starts, then Polishing, then a green check", caption: "A dictation: the orb and waveform move with your voice" },
      { src: "/projects/utter/polishing.jpg", alt: "The notch island showing Polishing with three animated dots", caption: "Transcription and cleanup run on the Mac" },
      { src: "/projects/utter/done.jpg", alt: "The notch island with a green check and the words Inserted 12 words", caption: "Typed straight into the app you were in" },
      { src: "/projects/utter/confirm.jpg", alt: "The notch island asking Run in Terminal? with a shell command and Run and Cancel buttons", caption: "Voice commands: shell commands wait for your Run" },
    ],
  },
  {
    name: "Kaleido TV",
    blurb:
      "I built a SwiftUI player for Mac, iPhone and iPad. The hard part was figuring out which channels would actually play from where I was watching.",
    points: [
      "A background checker loads a real piece of video from every free channel, so streams blocked in your country show as offline and working ones move to the front.",
      "If a stream stalls, the player waits between retries and switches to a backup stream when one is available.",
      "Filters the public iptv-org list down to official free channels, dropping pay-TV brands, bare-IP and plain-http links and known restreamers. Paid M3U and Xtream logins are kept in the Keychain, with no third-party packages anywhere.",
    ],
    tech: ["Swift", "SwiftUI", "AVFoundation", "HLS", "XMLTV", "Keychain"],
    repo: "https://github.com/rajatjc/kaleido-tv",
    demo: "https://kaleido-tv.onrender.com",
    demoLabel: "Website",
    windows: [
      {
        src: "/projects/kaleido-tv/home.jpg",
        alt: "Kaleido TV on a Mac: category tabs across the top, a large featured banner for a movie channel, and a row of colourful football channel cards marked LIVE",
        caption: "Channel guide on macOS",
        width: 1800,
        height: 1006,
      },
    ],
  },
  {
    name: "lsm-kv",
    blurb:
      "What happens if a write stops halfway through? I used this Java project to explore crash recovery. In the demo you can follow a key from memory to disk and see what happens when files merge.",
    points: [
      "The write-ahead log includes a checksum. During recovery, replay stops at an incomplete record.",
      "Bloom filters help skip files that can’t contain the key. A k-way merge combines sorted files during compaction.",
      "In my JMH run on an M3 Pro, a buffered write took 3 µs. Waiting for the system to sync each write to disk took about 5.4 ms.",
    ],
    benchmark: { url: "https://github.com/rajatjc/lsm-kv#benchmarks", label: "See the JMH setup and results" },
    tech: ["Java 21", "Gradle", "JUnit", "JMH", "Docker", "Kubernetes"],
    repo: "https://github.com/rajatjc/lsm-kv",
    demo: "https://lsm-kv.onrender.com",
    demoNote: "Free tier: the first load can take about a minute.",
  },
  {
    name: "Loonie Ledger",
    blurb:
      "What happens if you split a $10,500 transfer into three payments? I built a demo bank with separate payments, fraud and compliance services. Try the three-transfer scenario to see when the money gets held.",
    points: [
      "Java and Spring Boot payments service that saves the double-entry ledger and outgoing event in one transaction.",
      "The Python and Node.js workers use Redis Streams. Each one checks for retries so the same event can’t trigger a second payment.",
      "SHA-256 hash-chained audit log, and a browser ops console that runs kubectl, redis-cli and psql against the live system.",
    ],
    tech: ["Java 21", "Spring Boot", "Python", "FastAPI", "TypeScript", "Redis Streams", "PostgreSQL", "Kubernetes"],
    repo: "https://github.com/rajatjc/loonie-ledger",
  },
  {
    name: "Happy Peeler",
    blurb:
      "I made a game about peeling an avocado in five moves. Then I added a phone screen protector and the clouds around Earth. Tap as the blade sweeps past.",
    points: [
      "Fruit, gadgets, stickers and planets, all drawn on a 2D canvas with Path2D, at five motion levels from still to wild. No framework or game engine.",
      "Each run is scored by counting the skin pixels left on the canvas, so the result matches exactly what the player sees.",
      "Worldwide rankings on Cloudflare Pages Functions and D1. Finish times are stored only as counts per 100 ms bucket, so every run is ranked without keeping anything about the player.",
    ],
    tech: ["JavaScript", "Canvas 2D", "Web Audio", "Cloudflare Pages", "Cloudflare D1", "SQL"],
    demo: "https://happypeeler.com",
    demoLabel: "Play it",
    shots: [
      { src: "/projects/happy-peeler/avocado.jpg", alt: "An avocado half peeled, with the blade sweeping over it", caption: "Avocado", href: "https://happypeeler.com/#avocado" },
      { src: "/projects/happy-peeler/phone.jpg", alt: "A phone with its screen protector being peeled off in strips", caption: "Phone", href: "https://happypeeler.com/#phone" },
      { src: "/projects/happy-peeler/earth.jpg", alt: "Earth with the clouds peeled off its lower half", caption: "Earth", href: "https://happypeeler.com/#earth" },
    ],
  },
];

export const moreProjects: Project[] = [
  {
    name: "DreamShops",
    blurb: "A shopping-cart REST backend with products, categories and carts, secured with Spring Security and JWT.",
    tech: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Docker"],
    repo: "https://github.com/rajatjc/DreamShops",
  },
  {
    name: "CareerLinkup",
    blurb: "A job portal for job seekers and employers, with role-based access and CircleCI deployments.",
    tech: ["Python", "Flask", "SQLAlchemy", "SQLite", "CircleCI"],
    repo: "https://github.com/rajatjc/CareerLinkup",
  },
  {
    name: "Graph Coloring",
    blurb: "Compares online graph-coloring algorithms, First Fit and CBIP, on generated graphs.",
    tech: ["Python", "Flask", "Jupyter"],
    repo: "https://github.com/rajatjc/GraphColoring",
  },
];

export const skills = [
  { group: "Languages", items: ["Java", "Go", "Python", "Swift", "TypeScript", "SQL", "Scala", "C++", "Bash"] },
  { group: "Backend", items: ["Spring Boot", "FastAPI", "Flask", "Node.js", "REST", "Kafka", "Redis Streams"] },
  { group: "Data", items: ["Cassandra", "PostgreSQL", "Db2", "MySQL", "MongoDB", "Redis", "DynamoDB"] },
  {
    group: "Platform",
    items: ["Kubernetes", "OpenShift", "Docker", "Helm", "Argo CD", "Tekton", "Terraform", "AWS", "GitHub Actions"],
  },
  { group: "Observability", items: ["OpenTelemetry", "Instana", "Grafana", "Loki", "OIDC / OAuth"] },
  { group: "Testing", items: ["JUnit", "JMH", "Testcontainers", "Pytest", "Jest", "Cypress"] },
];

export const codingProfiles = [
  { label: "LeetCode · Knight", href: "https://leetcode.com/rajatjc/" },
  { label: "CodeChef · 4 Star", href: "https://www.codechef.com/users/eobardthawne" },
  { label: "HackerEarth", href: "https://www.hackerearth.com/@joeyandchandler" },
];
