export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  details?: string[];
}

export interface EducationItem {
  institution: string;
  program?: string;
  period: string;
}

export interface Certification {
  title: string;
  href: string;
}

export const certifications: Certification[] = [
  {
    title: "Web Developer Certification",
    href: "https://drive.google.com/file/d/1MjSBlgILHhMMnmAEmen8Z1l9UiLJoP1E/view",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Web Development",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "PHP", "Python"],
  },
  {
    category: "Framework",
    items: ["React", "Next.js", "Node.js", "Express.js", "Laravel"],
  },
  {
    category: "Database",
    items: ["MySQL", "PostgreSQL"],
  },
  {
    category: "Data Analysis",
    items: ["Pandas", "SQL"],
  },
  {
    category: "Data Visualization",
    items: ["Matplotlib", "Looker Studio"],
  },
  {
    category: "Version Control",
    items: ["Git", "GitHub"],
  },
  {
    category: "Soft Skills",
    items: ["Teamwork", "Good Communication", "Critical Thinking"],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Practicum Assistant",
    organization: "Enterprise Application Development",
    period: "Mar 2026 – May 2026",
  },
  {
    role: "Biro Dedikasi Masyarakat",
    organization: "HMSI (Himpunan Mahasiswa Sistem Informasi)",
    period: "Mar 2025 – Jan 2026",
    details: [
      "Donor Darah",
      "Monthly Care",
      "SICODE (Coding Development)",
      "Bina Desa",
      "Cyan Berkarya",
    ],
  },
  {
    role: "Warehouse Intern",
    organization: "Suzuki Internship",
    period: "Jul 2025 – Nov 2025",
  },
  {
    role: "Event Management Crew Division",
    organization: "Organizing Committee – GENESIS 2024",
    period: "Apr 2024 – Jan 2025",
  },
  {
    role: "Vice President",
    organization: "KOALISI (Komunitas Sosial HMSI) 2024",
    period: "Apr 2024 – Dec 2024",
  },
];

export const education: EducationItem[] = [
  {
    institution: "Telkom University",
    program: "Sistem Informasi",
    period: "Sep 2022 – Sep 2026",
  },
  {
    institution: "SMAIT Thariq Bin Ziyad",
    period: "Jul 2019 – May 2022",
  },
];

export interface RoadmapMilestone {
  period: string;
  title: string;
  description: string;
}

export const roadmap: RoadmapMilestone[] = [
  {
    period: "Step 1",
    title: "Master the basics",
    description: "Learned and implemented HTML, CSS, and JavaScript, then picked up PHP and Python to round out the foundation.",
  },
  {
    period: "Step 2",
    title: "Frontend with React",
    description: "Built component-based interfaces with React across projects like Agrantara and Village Potential.",
  },
  {
    period: "Step 3",
    title: "Backend foundations",
    description: "Picked up Laravel, Express.js, FastAPI, and SQL/MySQL to build and query the other half of the stack.",
  },
  {
    period: "Step 4",
    title: "Full stack projects",
    description: "Connected frontend and backend end-to-end — KRS, Hospital Management, and Growell's stunting prediction system among them.",
  },
  {
    period: "Step 5",
    title: "Real-world experience",
    description: "Applying the stack as a Practicum Assistant for Enterprise Application Development, alongside an internship at Suzuki and HMSI's Biro Dedikasi Masyarakat programs.",
  },
  {
    period: "Step 6",
    title: "Growing into full stack engineering",
    description: "Continuously deepening across frontend, backend, and data — layering in data analysis and visualization to build well-rounded, data-informed systems.",
  },
];
