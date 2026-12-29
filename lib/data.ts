// Portfolio Data - Marawan Eldeib's Professional Profile
import type { Project, PersonalInfo, TimelineItem, Certification, Award, Recommendation, Publication } from './types';
import { sortByDateDescending, sortBySimpleDateDescending } from './utils/date';

export const personalInfo: PersonalInfo = {
  name: "Marawan Eldeib",
  title: "M.Sc. Information Technology",
  email: "marawandeep13@gmail.com",
  phone: "+49 178 2374198",
  linkedin: "https://www.linkedin.com/in/marawaneldeib/",
  github: "https://github.com/MarawanEldeib",
  youtube: "https://www.youtube.com/@marawaneldeib",
  instagram: "https://www.instagram.com/marawan.eldeib/",
  orcid: "https://orcid.org/0009-0008-5285-424X",
  location: "Stuttgart, Germany",
  image: "/images/Marawan.jpeg",
  summary: "Software engineer and M.Sc. Information Technology student working on secure system design and LLM-based AI systems. Optimised NASA/DLR research software at the Institute of Space Systems, measured how LLM-integrated tools leak confidential data, and built and hardened a full-stack booking platform. Currently writing my Master's thesis on GitOps-constrained agentic workflows (Oct 2026 to Mar 2027).",
  current: "Currently: HiWi at [ISW](https://www.isw.uni-stuttgart.de/) · Master's thesis with [HLRS](https://www.hlrs.de/)",
  workPermit: {
    hasPermit: true,
    details: "Available on Request",
  },
};

export const skills = {
  cybersecurity: ["Web App Penetration Testing", "Burp Suite", "OWASP ZAP", "mitmproxy", "Wireshark", "Nmap", "SQLmap", "GDB", "OWASP Top 10", "Splunk", "IBM QRadar", "picoCTF", "HTTP/HTTPS", "TLS Interception", "Exploit Mitigation (ASLR, DEP, Stack Canaries)", "Binary Exploitation (self-study)"],
  languages: ["Python", "TypeScript", "JavaScript", "Java", "C/C++", "SQL", "PHP (fundamentals)", "HTML", "CSS", "Assembly"],
  systems: ["Kali Linux", "Ubuntu", "Pop!_OS", "Windows", "Bash", "YAML"],
  webBackend: ["Next.js", "React", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Redis", "SQLite", "Stripe Connect", "Socket.IO"],
  dataScience: ["PyTorch", "PyTorch Geometric", "Detectron2", "scikit-learn", "pandas", "NumPy", "LLMs", "Computer Vision", "Model Evaluation & Benchmarking"],
  // Hands-on tools first, then coursework
  cloudDevOps: ["Docker", "Git", "GitHub Actions", "Playwright", "Slurm (GPU jobs)", "AWS", "Kubernetes", "Terraform"],
  frameworks: ["Spring Boot", "Flutter", "GraphQL", "PyQt6"],
  tools: ["REST APIs", "Insomnia", "tmux", "SSH", "Claude Code", "GitHub Copilot", "MCP", "memray"],
  projectManagement: ["Jira", "Confluence", "Agile/Scrum"],
};

export const languages = {
  native: ["Arabic"],
  proficient: ["English (C1)"],
  intermediate: ["German (B1)"],
  beginner: ["Turkish"],
};

const projectsData: Project[] = [
  {
    id: "master-thesis",
    title: "Master's Thesis: A GitOps-Constrained Agentic Workflow for System Manipulation",
    description: "Design and implementation phase; the threat model is complete. Guardrails for AI agents on shared infrastructure: agents can change an HPC cluster only through reviewed pull requests, applied by a sandboxed GitOps pipeline with full audit trail and rollback; includes threat modelling and a security evaluation. Instead of giving LLM agents direct system access, agents work only through Git (branches, commits, pull requests), with code changes and HPC job submission controlled through MCP servers and gateways. A deterministic pipeline executes a change only after a human or a second AI agent approves it. A second target, such as Kubernetes, tests which guarantees transfer.",
    image: "",
    tech: ["Python", "Git/GitOps", "LLM Agents", "MCP", "HPC", "DevSecOps"],
    github: "",
    video: undefined,
    status: "in-progress" as const,
    startDate: "2026-10",
    endDate: "2027-03",
    course: "Master's Thesis",
    supervisor: {
      name: "Prof. Dr. Marco Aiello",
      image: "/images/recommendations/Aiello.png",
      url: "https://www.linkedin.com/in/aiellom/",
    },
    institute: {
      name: "Institute of Architecture of Application Systems (IAAS)",
      logo: "/images/logos/iaas_stuttgart.jpg",
      url: "https://www.iaas.uni-stuttgart.de/en/",
    },
    collaborator: {
      name: "HLRS",
      fullName: "High Performance Computing Center Stuttgart",
      logo: "/images/logos/logo_hlrs.png",
      url: "https://www.hlrs.de/",
    },
    advisor: {
      name: "Dr. Kerem Kayabay",
      image: "/images/recommendations/Kayabay.jpg",
      url: "https://www.hlrs.de/de/team/kerem-kayabay",
      label: "HLRS",
    },
    highlights: [
      "Git-only agent interface, no direct system access",
      "Deterministic, sandboxed executor triggered only on PR merge",
      "Human or AI reviewer gate with audit trail and rollback",
      "Threat model and security evaluation, tested for transfer to a second domain"
    ],
  },
  {
    id: "new-4",
    title: "Measuring Data Exposure in LLM-Integrated Productivity Tools",
    description: "Measured what AI productivity tools send out from a confidential document without being asked, using an HTTPS interception proxy and planted canary identifiers, across writing-assistant extensions, Microsoft Word, Edge Copilot and desktop assistants. A paper with Prof. Dr. Marco Aiello has been submitted to PoPETs 2027 and is under review.",
    image: "",
    tech: ["Python", "mitmproxy", "Network Analysis", "Privacy", "Security", "Canary tokens", "HTTPS interception"],
    github: "https://github.com/MarawanEldeib/privacy-analysis-research",
    video: "https://youtu.be/CVnvyoWT5qM",
    report: "/documents/Measuring-Data-Exposure-Report.pdf",
    status: "completed" as const,
    startDate: "2026-04",
    endDate: "2026-09",
    course: "Research Project",
    supervisor: {
      name: "Prof. Dr. Marco Aiello",
      image: "/images/recommendations/Aiello.png",
      url: "https://www.linkedin.com/in/aiellom/",
    },
    institute: {
      name: "Institute of Architecture of Application Systems (IAAS)",
      logo: "/images/logos/iaas_stuttgart.jpg",
      url: "https://www.iaas.uni-stuttgart.de/en/",
    },
    highlights: [
      "Canary-based, per-secret attribution of every transmitted fragment",
      "Controlled browser comparison against a no-extension baseline",
      "Host-level measurement across Office, Copilot and desktop clients",
      "Paper submitted to PoPETs 2027, under review"
    ],
  },
  {
    id: "saha",
    title: "Saha",
    description: "Deployed racket-sports booking platform with security built into every layer. Postgres row-level security isolates every tenant's data at the database rather than in application code, a strict Content Security Policy constrains what the browser will execute, MFA gates admin actions, an append-only audit log records privileged operations, and Stripe Connect webhooks are signature-verified before any payout is trusted. Self-audited the row-level security policies and closed a privilege-escalation gap.",
    image: "",
    tech: ["Next.js", "PostgreSQL", "Stripe Connect", "TypeScript", "Security"],
    github: "https://github.com/MarawanEldeib/saha",
    live: "https://sahasports.vercel.app",
    video: undefined,
    status: "paused" as const,
    startDate: "2026-03",
    endDate: null,
    course: "Personal Project",
    highlights: [
      "Postgres row-level security isolating tenant data at the database",
      "Strict Content Security Policy and MFA-gated admin actions",
      "Append-only audit log over privileged operations",
      "Signature-verified Stripe Connect webhooks",
      "Self-audited the RLS policies and fixed a privilege-escalation gap"
    ],
  },
  {
    id: "makhzan",
    title: "Makhzan",
    description: "Storage-rental marketplace hardened against the common web attack classes: JWTs held in httpOnly cookies so session tokens are unreachable from JavaScript, parameterised SQL throughout, IDOR checks on every object reference, a strict Content Security Policy, and signature-verified Stripe webhooks. Ships with a documented privacy-by-design gap analysis setting out the data-minimisation work still outstanding.",
    image: "",
    tech: ["Node.js", "Express", "Socket.IO", "PostgreSQL", "Stripe Connect", "React", "TypeScript", "Security"],
    github: "https://github.com/MarawanEldeib/Makhzan",
    video: undefined,
    status: "paused" as const,
    startDate: "2026-03",
    endDate: null,
    course: "Personal Project",
    highlights: [
      "httpOnly-cookie JWT sessions, no tokens exposed to JavaScript",
      "Parameterised SQL and IDOR checks on every object reference",
      "Strict Content Security Policy and signed Stripe webhooks",
      "Documented privacy-by-design gap analysis as future work"
    ],
  },
  {
    id: "semsem",
    title: "Semsem",
    description: "Real-time voice-driven desktop AI assistant, designed around the question of what an assistant should be allowed to do. A capability-based permission model makes dangerous actions default-deny, a destructive-command denylist blocks irreversible operations outright, and filesystem access is confined to an approved root with symlink escapes resolved and rejected. Independently code-reviewed.",
    image: "",
    tech: ["Python", "PyQt6", "Gemini Live", "SQLite", "Security"],
    github: "https://github.com/MarawanEldeib/semsem",
    video: undefined,
    status: "paused" as const,
    startDate: "2026-06",
    endDate: null,
    course: "Personal Project",
    highlights: [
      "Capability-based permission model, default-deny for dangerous actions",
      "Destructive-command denylist blocking irreversible operations",
      "Symlink-safe filesystem confinement to an approved root",
      "Independently code-reviewed"
    ],
  },
  {
    id: "new-1",
    title: "KGFM: Foundation Models for Relational Databases",
    description: "Three-person research project (supervised by Mojtaba Nayyeri) that ran the first systematic comparison of random-walk (Flock) and message-passing (ULTRA/POSTRA) knowledge-graph foundation models for zero-shot transfer to relational-database tasks on RelBench F1. Flock reached 0.894 MRR on link prediction, a 17.6% zero-shot gain over ULTRA, with its zero-shot result exceeding ULTRA's fine-tuned performance.",
    image: "",
    tech: ["Knowledge Graphs", "Machine Learning", "Python", "PyTorch", "PyTorch Geometric", "Graph Neural Networks"],
    github: "https://github.com/MarawanEldeib/kgfm-universal-db-learning",
    video: undefined,
    report: "/documents/KGFM-Report.pdf",
    status: "completed" as const,
    startDate: "2025-11",
    endDate: "2026-02",
    course: "Research Project",
    highlights: [
      "Converting RelBench datasets to knowledge graphs",
      "Zero-shot and fine-tuned link prediction using KGFMs",
      "Three-person team, supervised by Mojtaba Nayyeri"
    ],
  },
  {
    id: "new-3",
    title: "Cloud-Native Architecture for an Emerging Online Retail Business",
    description: "Designed scalable 3-tier AWS infrastructure for e-commerce platform with VPC security, load balancing, auto-scaling, and RDS transaction management for high-availability retail workloads.",
    image: "",
    tech: ["AWS", "Cloud Architecture", "VPC", "Auto Scaling", "Load Balancer"],
    github: "",
    video: undefined,
    pdf: "/documents/cloud-computing-report.pdf",
    status: "completed" as const,
    startDate: "2025-02",
    endDate: "2025-02",
    course: "Service Management and Cloud Computing",
    highlights: [
      "3-Tier Architecture with Public/Private Subnets",
      "High Availability via Auto Scaling & Load Balancing",
      "Secure Network Design with NAT Gateways"
    ],
  },
  {
    id: "new-2",
    title: "Decentralized P2P Chat System",
    description: "In a six-person team, implemented fault-tolerant P2P messaging using Causal and Total Ordering via Vector Clocks. Built the Bully Algorithm for dynamic leader election and reliable multicast delivery. Designed to handle asynchronous communication and node crash failures.",
    image: "",
    tech: ["Distributed Systems", "Python", "P2P", "Fault Tolerance"],
    github: "https://github.com/ayushmittalde/chat_app_DS",
    video: undefined,
    pdf: "/documents/distributed-systems-chat-report.pdf",
    status: "completed" as const,
    startDate: "2024-11",
    endDate: "2025-02",
    course: "Distributed Systems",
    highlights: [
      "Decentralized P2P architecture with causal ordering",
      "Leader election using Bully Algorithm",
      "Reliable multicast and fault detection",
      "Vector clocks for message synchronization",
      "Six-person team project (Group 6)"
    ],
  },
  {
    id: "1",
    title: "MangoVision",
    description: "Deep learning system for mango detection from aerial drone imagery. Developed and benchmarked YOLOv8 and Faster R-CNN detectors across a public benchmark and a custom drone dataset, reaching mAP@0.5 of 0.959 and 0.756, and built a bilingual GUI with GPS-integrated mapping for precision agriculture.",
    image: "",
    tech: ["PyTorch", "Computer Vision", "YOLO", "Deep Learning", "Python"],
    github: "https://github.com/MarawanEldeib/MangoVision",
    video: "https://youtu.be/zmQG7ATSuj8",
    report: "/documents/mango-vision-report.pdf",
    paperUrl: "https://doi.org/10.33093/jiwe.2026.5.2.17",
    status: "completed" as const,
    startDate: "2023-11",
    endDate: "2024-07",
    course: "Final Year Project",
    supervisor: {
      name: "Mohd Haris Lye Abdullah",
      image: "/images/recommendations/haris.jpg",
      url: "https://www.linkedin.com/in/harislye/",
    },
    highlights: [
      "mAP@0.5 of 0.959 (YOLOv8) and 0.756 (Faster R-CNN)",
      "Awarded Best Research Project at MMU",
      "Bilingual GUI with GPS-integrated mapping",
      "Outperformed Detectron2 in accuracy benchmarks"
    ],
  },
  {
    id: "3",
    title: "Automated IoT Plant Watering System",
    description: "Built IoT irrigation system using ThingsBoard and three sensors for real-time soil moisture and water level monitoring, automating efficient plant watering.",
    image: "/images/projects/rainroot-iot-watering-system.jpg",
    tech: ["IoT", "Arduino", "ThingsBoard", "Sensors", "Automation"],
    github: "https://github.com/MarawanEldeib/Plant_IOT",
    video: "https://youtu.be/vtknLIb3L0c",
    status: "completed" as const,
    startDate: "2023-04",
    endDate: "2023-06",
    course: "Embedded IoT Systems and Applications",
    highlights: [
      "Automated irrigation management system",
      "ThingsBoard integration for monitoring",
      "Three-sensor system for precision",
      "Real-time soil moisture and water level tracking"
    ],
  },
  {
    id: "4",
    title: "Smart Door Lock: IoT Security System",
    description: "Led 3-member team to build Arduino-based smart lock with motion detection and emergency alerts. Developed Flutter mobile app for remote control, fingerprint management, and real-time monitoring via a cloud backend.",
    image: "",
    tech: ["IoT", "Arduino", "Flutter", "Mobile Development"],
    github: "https://github.com/MarawanEldeib/Cypher",
    video: undefined,
    report: "/documents/cypher-smart-lock-report.pdf",
    status: "completed" as const,
    startDate: "2022-10",
    endDate: "2023-01",
    course: "Capstone Project",
    highlights: [
      "Led 3-member team on IoT security project",
      "PCB-based smart lock with motion detection",
      "Flutter mobile app with cloud backend",
      "Remote control and real-time monitoring"
    ],
  },
  {
    id: "5",
    title: "BodyMath: Health & Fitness Tracker",
    description: "Flutter mobile app with BMI, calorie, body fat, and ideal weight calculators with a cloud backend. Includes admin mode for user management and health advice with GIF demonstrations.",
    image: "/images/projects/bodymath-app.jpg",
    tech: ["Flutter", "Dart", "Mobile Development", "UI/UX Design"],
    github: "https://github.com/yys-yss/bmi-calculator-software",
    video: "https://youtu.be/HmthO_2cQKM",
    report: "/documents/bodymath-app-report.pdf",
    status: "completed" as const,
    startDate: "2022-10",
    endDate: "2022-12",
    course: "Software Engineering",
    highlights: [
      "Four fitness calculators (BMI, calorie, body fat, ideal weight)",
      "Cloud backend with admin management",
      "Enhanced user engagement with health advice and GIF images",
      "User-friendly interface design"
    ],
  },
];

export const projects = sortByDateDescending(projectsData);

const timelineData: TimelineItem[] = [
  {
    id: "7",
    type: "work",
    title: "Student Research Assistant (HiWi)",
    organization: "University of Stuttgart, Institute for Control Engineering of Machine Tools (ISW)",
    organizationLogo: "/images/logos/logo_isw.png",
    location: "Stuttgart, Germany",
    startDate: "2026-10",
    endDate: null,
    description: "• Research software: developing a software prototype in the INTERFACE4CPPS research project to integrate engineering artifacts for cyber-physical production systems",
    skills: ["Software Engineering", "Cyber-Physical Production Systems", "Research"],
    achievements: [],
  },
  {
    id: "6",
    type: "work",
    title: "Research Assistant – Software Development",
    organization: "University of Stuttgart, Institute of Space Systems (IRS), SOFIA Data Center",
    organizationLogo: "/images/logos/logo_irs_stuttgart.png.png",
    location: "Stuttgart, Germany (Hybrid)",
    startDate: "2026-04",
    endDate: "2026-08",
    description: "• Performance optimisation: took a NASA/DLR data-reduction job that could not complete within available memory down to a 14.4 GB peak, without changing the output\n• Root-cause analysis: traced the peak to redundant concurrent calculations; a two-line config change gave 39%, and memray-guided dtype fixes a further 32%",
    skills: ["Python", "Performance Optimisation", "Memory Profiling"],
    achievements: [],
  },
  {
    id: "1",
    type: "work",
    title: "Research Assistant",
    organization: "Fraunhofer IOSB",
    organizationLogo: "/images/logos/Logo_fraunhofer_IOSB.webp",
    location: "Karlsruhe, Germany (Hybrid)",
    startDate: "2025-04",
    endDate: "2025-12",
    description: "• LLM evaluation: tested and evaluated Java and Spring Boot backend services for LLM-based data extraction across Asset Administration Shell (AAS) digital-twin applications, benchmarking six large language models\n• Test automation: developed automated end-to-end test suites and curated 30+ evaluation datasets to validate model performance",
    skills: ["Java", "Spring Boot", "LLM", "Digital Twins", "End-to-End Testing"],
    achievements: [],
    certificateUrl: "/certificates/Fraunhofer IOSB Certificate.pdf",
  },
  {
    id: "3",
    type: "work",
    title: "Intern – Software Engineer",
    organization: "Ikhlas Com Sdn Bhd (AirAsia Group)",
    organizationLogo: "/images/logos/logo_AirAsia.png",
    location: "Kuala Lumpur, Malaysia (Hybrid)",
    startDate: "2023-07",
    endDate: "2023-10",
    description: "• Feature delivery: resolved 14 defects and shipped 5 checkout-calculation features, improving application stability for 10,000+ users\n• Refactoring & APIs: refactored 2 application modules and integrated GraphQL APIs for bilingual content management within Agile sprints",
    skills: ["Flutter", "GraphQL", "API Integration", "Agile"],
    achievements: [],
    certificateUrl: "/certificates/EPD_Intern_Certificate_Marawan.pdf",
  },
  {
    id: "4",
    type: "education",
    title: "Master of Science - Information Technology (INFOTECH)",
    organization: "University of Stuttgart",
    organizationLogo: "/images/logos/logo_stuttgart.png",
    location: "Stuttgart, Germany",
    startDate: "2024-10",
    endDate: null,
    dateString: "Oct 2024 - March 2027 (Expected)",
    description: "Specialisation: Software Engineering · Master's thesis: A GitOps-Constrained Agentic Workflow for System Manipulation (Oct 2026 – Mar 2027)",
    skills: ["Distributed Systems", "Service Management & Cloud Computing", "Operating Systems", "INFOTECH Labs (Deep Learning Lab)", "Hardware Platforms and Programming of Embedded Systems", "Research Project Information Technology"],
    achievements: [],
    certificateUrl: "/certificates/Enrollment_2026W.pdf",
    // transcriptUrl: "/certificates/Master_Transcript.pdf", // Uncomment to show transcript button
  },
  {
    id: "5",
    type: "education",
    title: "B.Eng. (Hons.) Electronics Majoring in Computer",
    organization: "Multimedia University",
    organizationLogo: "/images/logos/logo-mmu.png",
    location: "Cyberjaya, Malaysia",
    startDate: "2020-07",
    endDate: "2024-10",
    description: "CGPA: 3.7/4.0 — First Class Honours (German equivalent ≈ 1.4)",
    skills: [],
    achievements: [
      "Best Research Project Award (MangoVision, mAP@0.5 0.959)",
      "Gold Medal - INVENTX Invention Exhibition 2024",
      "2nd Place - Intel VLSI Design Challenge",
      "Merit International Scholarship (50%)"
    ],
    certificateUrl: "/certificates/Bachelor Certificate.pdf",
    transcriptUrl: "/certificates/Bachelor Transcript.pdf",
  },

];

export const timeline = sortByDateDescending(timelineData);

// Peer-reviewed publications, newest first
export const publications: Publication[] = [
  {
    id: "jiwe-2026-mango",
    authors: "M. H. Lye and M. A. Eldeib",
    highlightAuthor: "M. A. Eldeib",
    title: "Performance Analysis of Faster R-CNN and YOLOv8 Model for Mango Fruits Detection",
    venue: "Journal of Informatics and Web Engineering",
    volume: "5",
    issue: "2",
    pages: "280–289",
    year: "2026",
    doi: "https://doi.org/10.33093/jiwe.2026.5.2.17",
  },
];

const certificationsData: Certification[] = [

];

export const certifications = sortBySimpleDateDescending(certificationsData);

const awardsData: Award[] = [

  {
    id: "3",
    title: "Gold Medal - iNVENTX Invention Exhibition",
    issuer: "iNVENTX 2024, Multimedia University",
    date: "2024-10",
    description: "Awarded Gold Medal at iNVENTX Invention, Innovation & Technology Exhibition for innovative technology solution",
    image: "",
    certificateUrl: "",
  },
  {
    id: "2",
    title: "Best Research Project",
    issuer: "Multimedia University",
    date: "2024-10",
    description: "MangoVision bachelor thesis project awarded as best project in the Engineering category",
    image: "/images/awards/best-research-project.jpg",
    certificateUrl: "/certificates/Best Research Project Certificate.pdf",
  },
  {
    id: "4",
    title: "2nd Place - VLSI Design Challenge",
    issuer: "Intel Corporation",
    date: "2024-01",
    description: "Won 2nd place in the University VLSI Virtual Bootcamp",
    image: "/images/awards/intel-vlsi-challenge.png",
    certificateUrl: "/certificates/Intel VLSI Challenge Certificate.pdf",
  },

  {
    id: "6",
    title: "Merit International Scholarship",
    issuer: "Multimedia University",
    date: "2020-11",
    description: "Awarded Merit International Scholarship (50%) for Bachelor's degree studies (Oct 2020 - June 2021)",
    image: "",
    certificateUrl: "", // Add certificate URL if available
  },

];

export const awards = sortBySimpleDateDescending(awardsData);

export const recommendations: Recommendation[] = [
  {
    id: "1",
    name: "Muhammad Hafiz Bin Khairudin",
    title: "Head of Technology & Product",
    company: "Ikhlas Com Travel Sdn Bhd (AirAsia)",
    image: "/images/recommendations/hafiz.jpeg", // Add profile image URL here
    text: "Marawan is a sterling communicator, adept at conveying complex technical ideas clearly and persuasively. His adaptability to diverse technical challenges is impressive - he demonstrated remarkable versatility in mobile software development, adapting to new programming languages and technologies with ease. His work ethics and discipline are exemplary, consistently meeting tight deadlines while maintaining the highest quality of work. Marawan is an amazing team player whose supportive nature and ability to motivate others have been crucial in high-pressure situations.",
    linkedin: "https://www.linkedin.com/in/hafizkhairudin/",
    email: "hafiz@airasia.com",
  },
  {
    id: "2",
    name: "Mohd Haris Lye Abdullah",
    title: "Lecturer, Faculty of Engineering",
    company: "Multimedia University",
    image: "/images/recommendations/haris.jpg",
    text: "Marawan is among the most hardworking, independent, and proactive students I have come across. During his final year project on Mango detection using object detection methods under my supervision, he proved to be bright, inquisitive, and diligent, obtaining grade A (excellent). His collaboration skills are impressive, and he consistently demonstrated initiative to improve his academic work. Beyond academics, his active participation as a Facilitator for the AI & Machine Learning Workshop under the Smart Farming Program showcased his clear communication and networking abilities, earning positive feedback from over 20 international participants.",
    linkedin: "https://www.linkedin.com/in/harislye/",
    email: "haris.lye@mmu.edu.my",
  },
  {
    id: "3",
    name: "Maximilian Kühn",
    title: "Supervisor",
    company: "Fraunhofer",
    image: "/images/recommendations/maximilian.jpg",
    text: "Marawan demonstrated exemplary initiative and identified fully with his tasks and our institute, showing great dedication. Even under difficult working conditions and increased pressure, he reliably completed all tasks. He worked consistently fast, prudent, careful, and precise. Trustworthiness and great reliability always characterized his work style. He possesses solid technical knowledge, which he applied confidently and purposefully in practice. His quick comprehension enabled him to overview difficult situations and recognize what is essential. We were always very satisfied with his performance.",
    profileUrl: "/certificates/Fraunhofer IOSB Certificate.pdf",
    linkedin: "https://www.linkedin.com/in/maximilian-kühn-6668b6269",
  },
];

interface VolunteeringItem {
  id: string;
  organization: string;
  role: string;
  location?: string;
  startDate: string;
  endDate: string | null;
  description: string[];
  skills?: string[];
  organizationLogo?: string;
  websiteUrl?: string;
}

const volunteeringData: VolunteeringItem[] = [
  {
    id: "1",
    organization: "Ministry of Foreign Affairs Malaysia - MTCP Programme",
    role: "AI Workshop Facilitator (Contract)",
    location: "Cyberjaya, Malaysia",
    startDate: "2024-06-24",
    endDate: "2024-06-28",
    description: [
      "Facilitated AI and machine learning workshops for 20+ international participants from developing countries",
      "Delivered technical sessions on AI applications in smart farming, receiving positive feedback for clear communication"
    ],
    skills: ["Machine Learning", "Public Speaking", "International Collaboration"],
    organizationLogo: "/images/logos/logo-mmu.png",
    websiteUrl: "https://drive.google.com/drive/folders/1-DDlWCXV9CBZuhQ2tYiuPf0l091TBUqI?usp=drive_link",
  },
  {
    id: "2",
    organization: "IEEE Multimedia University Student Branch",
    role: "Head of Membership & Student Affairs",
    location: "Cyberjaya, Malaysia",
    startDate: "2022-12",
    endDate: "2023-12",
    description: [
      "Founded IEEE Power & Energy Society chapter and increased membership by 30+ students",
      "Coordinated robotics workshop for 30 primary school students and coached team of 6 children"
    ],
    skills: ["Leadership", "Event Management", "Mentoring"],
    organizationLogo: "/images/logos/ieee_mmu.jpg",
    websiteUrl: "",
  },

];

export const volunteering = sortByDateDescending(volunteeringData);
