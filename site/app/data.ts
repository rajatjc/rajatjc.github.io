// All site copy lives here. Facts come from resume.tex; keep the two in sync.

export const profile = {
  name: "Rajat Sharma",
  role: "Backend & Platform Engineer",
  location: "Toronto, Ontario",
  email: "rajat.jc@gmail.com",
  url: "https://rajatjc.github.io",
  status: "Open to backend and platform roles",
  tagline:
    "At IBM, I build tools that help our team spot when a Maximo deployment gets stuck. After work, I tinker with databases, make Mac apps and occasionally",
  description:
    "Backend and platform engineer at IBM in Toronto. Java, Go, Spring Boot, Kafka, Cassandra and Kubernetes. Builder of lsm-kv, an LSM-tree storage engine in Java.",
};

// Versioned by next.config.ts so a new résumé is never served from cache.
export const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL ?? "/resume.pdf";

export const socials = [
  { label: "GitHub", href: "https://github.com/rajatjc", handle: "rajatjc" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rajatjc", handle: "in/rajatjc" },
  { label: "LeetCode", href: "https://leetcode.com/rajatjc/", handle: "rajatjc" },
  { label: "X", href: "https://x.com/rajatjcc", handle: "@rajatjcc" },
];

export const stats = [
  { value: "500K+", label: "events a day through my Kafka monitor at IBM" },
  { value: "90%", label: "less alert noise after deduplicating notifications" },
  { value: "65%", label: "lower lookup latency after redesigning our Cassandra tables" },
  { value: "3 µs", label: "per write in my Java storage engine, measured with JMH" },
];

export const about = [
  "I worked on telecom software in New Delhi, moved to Montréal for my master’s at Concordia and now live in Toronto.",
  "At IBM Envizi, I worked on a Kafka monitor that needed to catch outages in under a minute. The tricky part was making sure one outage didn’t wake people up over and over. Redis locks and a check for duplicate alerts cut the noise by 90%.",
  "These days I work on Maximo. I write Go and Python services to set up customer environments, move them between groups and show our SREs where a deployment stalled.",
];

export const education = [
  {
    school: "Concordia University",
    degree: "Master of Applied Computer Science",
    detail: "GPA 3.6 / 4.3 · Golden Key Scholar",
    dates: "2022 – 2024",
    place: "Montreal",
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
    team: "Maximo Small SaaS",
    title: "Software Developer",
    dates: "Apr 2026 – Present",
    place: "Markham, ON",
    points: [
      "Build and run a multi-tenant Maximo Manage-as-a-Service platform on Kubernetes and OpenShift, across 19 container images and 11 Helm charts, with every change gated by Helm tests and Tekton pipelines.",
      "Re-keyed tenant identifiers so tenants can migrate between tenant groups, and automated Db2 setup on Amazon RDS with stored procedures, removing hand-run steps from provisioning.",
      "Built a Go tenant-health API and a Next.js SRE dashboard linked to Instana, Loki and Grafana, so SREs can see provisioning, deletion and stuck tenants in one place.",
      "Closed SQL-injection paths in a Python helper, added secret scanning, patched Go dependency CVEs, and wrote Terraform for AWS accounts with PR-driven Atlantis plans.",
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
      "Designed a denormalized Cassandra schema for hierarchical organization data, with four query-specific tables, cutting lookup latency by 65% across four production clusters.",
      "Built a Kafka monitoring service that watches 30+ topics and 500K+ events a day. Redis-backed locks and alert deduplication cut alert noise by 90% while still catching outages in under a minute.",
      "Designed the Navigation DSL API behind Portal 2.0's configurable UI, with multi-level validation, idempotent duplicate detection and automatic cleanup after partial failures.",
      "Cut XBRL taxonomy load time from 5 s to 1 s with LRU caching, and patched a Kafka client CVE across 5+ microservices running on 10+ Kubernetes clusters.",
    ],
    tech: ["Java", "Spring Boot", "Python", "Cassandra", "Kafka", "Redis", "Kubernetes", "Argo CD"],
  },
  {
    company: "Tejas Networks",
    title: "Software Developer",
    dates: "Aug 2021 – Aug 2022",
    place: "New Delhi, India",
    points: [
      "Modernized TejNMS, a telecom network-management system, with Spring Boot and an MVC architecture, improving resource-allocation efficiency by 30% and cutting manual recovery time by 20%.",
      "Led a team of three in migrating from ActiveMQ to Kafka, reducing processing time by 20%.",
      "Wrote the SQL for ETL jobs that merge data from several sources into reports.",
    ],
    tech: ["Java", "Spring Boot", "Kafka", "SQL", "AngularJS"],
  },
  {
    company: "Apisero",
    title: "Software Engineer",
    dates: "Jun 2021 – Jul 2021",
    place: "Gurugram, India",
    points: [
      "Built microservices and backend platform features in Java and Scala.",
      "Cut the product-search API's response time from 550 ms to 200 ms.",
      "Hosted a component library on AWS S3 and CloudFront, with authentication through Lambda and Cognito.",
      "Set up CI/CD pipelines on AWS and Jenkins, and wrote TypeScript APIs used by 12+ existing applications, fully unit tested.",
    ],
    tech: ["Java", "Scala", "TypeScript", "AWS", "Jenkins"],
  },
  {
    company: "Verbose Techlabs",
    title: "Flutter Development Intern",
    dates: "Jun 2020 – Aug 2020",
    place: "New Delhi, India",
    points: [
      "Built features for the company's mobile apps in Flutter with the Mobile App Development team.",
      "Integrated the Agora API for in-app video calling and conferencing, including the backend work behind it.",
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
  metrics?: { value: string; label: string }[];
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
      "Whisper runs locally on Apple silicon with MLX. Audio stays on the Mac.",
      "A second model edits the transcript. If it tries to answer a dictated question, Utter discards the edit.",
      "The notch shows when Utter is listening. Voice commands that run in Terminal need a separate confirmation.",
    ],
    metrics: [
      { value: "0.6 s", label: "to transcribe a 7-second dictation, on device" },
      { value: "3 MB", label: "app download before the speech model installs" },
    ],
    tech: ["Swift", "SwiftUI", "AppKit", "Whisper", "MLX", "Apple Foundation Models", "Python"],
    repo: "https://github.com/rajatjc/utter",
    screens: [
      { src: "/projects/utter/listening.jpg", video: "/projects/utter/dictation.mp4", alt: "A dictation in the notch: five glowing outlined blobs and a waveform move with the voice and jolt when speech starts, then Polishing, then a green check", caption: "A dictation: the orb and waveform move with your voice" },
      { src: "/projects/utter/polishing.jpg", alt: "The notch island showing Polishing with three animated dots", caption: "Whisper transcribes on device, then the text is cleaned up" },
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
      "Playback on Apple's AVFoundation reconnects by itself after 2, 5, then 10 seconds, falls back to backup streams, and keeps trying for up to 3 minutes.",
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
      "Working with Cassandra made me curious about what happens between a write and a read. I built a small LSM-tree database in Java 21 to follow a key all the way to disk.",
    points: [
      "CRC-checked write-ahead log with crash recovery. Replay stops cleanly at a torn tail.",
      "Memory-mapped SSTables with sparse indexes and Bloom filters, plus size-tiered compaction through a streaming k-way merge.",
      "Dependency-free HTTP API on virtual threads, with a live UI that shows flushes, compactions and pods being replaced in Kubernetes.",
    ],
    metrics: [
      { value: "3 µs", label: "per write (JMH)" },
      { value: "17×", label: "cheaper lookups for missing keys, thanks to Bloom filters" },
    ],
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
      "Python fraud scoring and Node.js compliance consume Redis Streams consumer groups: at-least-once delivery, idempotent handlers.",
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

export const achievements = [
  { value: "2018", label: "LeetCode rating", sub: "Knight", href: "https://leetcode.com/rajatjc/" },
  { value: "1848", label: "CodeChef rating", sub: "4 star", href: "https://www.codechef.com/users/eobardthawne" },
  { value: "1676", label: "HackerEarth rating", sub: "", href: "https://www.hackerearth.com/@joeyandchandler" },
  { value: "Top 15%", label: "Golden Key Scholar", sub: "Concordia", href: "" },
];
