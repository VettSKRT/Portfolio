export interface Screenshot {
  url: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  screenshots: Screenshot[];
}

// Each project's screenshots live in public/projects/<id>/ — drop in as many
// or as few images as you have (not limited to 3), then update the array below.
export const projectsData: Project[] = [
  {
    id: "agrantara",
    title: "Agrantara",
    category: "Frontend Application",
    description:
      "Agrantara is a web-based agricultural land management platform designed to help Indonesian farmers and plantation managers meet the requirements of the EU Deforestation Regulation (EUDR) 2023/1115—a European Union regulation that requires all commodity supply chains to be deforestation-free as of December 31, 2020. \n This application allows farmers to register their land, draw polygon boundaries using an interactive map, track crop cycles, manage compliance documents, and monitor EUDR compliance levels in real time from a single, integrated dashboard.",
    techStack: ["React"],
    screenshots: [
      { url: "/projects/agrantara/screenshot-1.png", caption: "Agrantara Dashboard" },
      { url: "/projects/agrantara/screenshot-2.png", caption: "Agrantara Land Management (My Lands)" },
      { url: "/projects/agrantara/screenshot-3.png", caption: "Agrantara Land Management (Polygon Mapping)" },
      { url: "/projects/agrantara/screenshot-4.png", caption: "Agrantara Planting Cycles" },
      { url: "/projects/agrantara/screenshot-5.png", caption: "Agrantara Activity & Cost Logs" },
      { url: "/projects/agrantara/screenshot-6.png", caption: "Agrantara Land Documents" },
      { url: "/projects/agrantara/screenshot-7.png", caption: "Agrantara Harvest Tracing" },
      { url: "/projects/agrantara/screenshot-8.png", caption: "Agrantara Admin Contact" },
    ],
  },
  {
    id: "growell",
    title: "Growell",
    category: "Final Project",
    description:
      "A stunting prediction and forecasting application built as a final project, combining a React frontend with an Express.js backend and a FastAPI service for machine learning predictions.",
    techStack: ["React", "Express.js", "FastAPI", "MySQL", "Machine Learning"],
    screenshots: [
      { url: "/projects/growell/screenshot-1.png", caption: "Growell stunting prediction dashboard" },
      { url: "/projects/growell/screenshot-2.png", caption: "Growell Top Features" },
      { url: "/projects/growell/screenshot-3.png", caption: "Growell Step by Step How to Use" },
      { url: "/projects/growell/screenshot-4.png", caption: "Growell Users" },
      { url: "/projects/growell/screenshot-5.png", caption: "Growell Testimoni" },
      { url: "/projects/growell/screenshot-6.png", caption: "Growell Kader Dashboard & Input Antropometri" },
      { url: "/projects/growell/screenshot-7.png", caption: "Growell Balita Lists" },
      { url: "/projects/growell/screenshot-8.png", caption: "Growell Balita Detail" },
      { url: "/projects/growell/screenshot-9.png", caption: "Growell Balita Growth Curve" },
      { url: "/projects/growell/screenshot-10.png", caption: "Growell Chat" },
      { url: "/projects/growell/screenshot-11.png", caption: "Growell Admin Dashboard" },
    ],
  },
  {
    id: "village-potential",
    title: "Village Potential App",
    category: "Geospatial Mapping",
    description:
      "An application to map and visualize local village resources, combining geospatial modules for interactive mapping with radar charts for potential comparison.",
    techStack: ["React", "Recharts"],
    screenshots: [
      { url: "/projects/village-potential/screenshot-1.png", caption: "Dashboard" },
      { url: "/projects/village-potential/screenshot-2.png", caption: "Data Collection" },
      { url: "/projects/village-potential/screenshot-3.png", caption: "Geographical Map" },
      { url: "/projects/village-potential/screenshot-4.png", caption: "Polygon Profile" },
      { url: "/projects/village-potential/screenshot-5.png", caption: "Analysis & Gap" },
      { url: "/projects/village-potential/screenshot-6.png", caption: "Settings" },
    ],
  },
  {
    id: "hospital-management",
    title: "Hospital Management",
    category: "Operational System",
    description:
      "An operational hospital management system handling day-to-day administrative and clinical workflows.",
    techStack: ["CodeIgniter 4", "MySQL"],
    screenshots: [
      { url: "/projects/hospital-management/screenshot-1.png", caption: "Hospital management admin dashboard" },
      { url: "/projects/hospital-management/screenshot-2.png", caption: "Building Master Data" },
      { url: "/projects/hospital-management/screenshot-3.png", caption: "Room Master Data" },
      { url: "/projects/hospital-management/screenshot-4.png", caption: "Bed Master Data" },
      { url: "/projects/hospital-management/screenshot-5.png", caption: "Tree View" },
    ],
  },
  {
    id: "krs",
    title: "Online KRS Submission System",
    category: "Academic System",
    description:
      "A KRS Online (course enrollment) application featuring complex database migrations and relational constraints for managing course offerings and subjects.",
    techStack: ["Laravel", "MySQL", "Redis", "Octane"],
    screenshots: [
      { url: "/projects/krs/screenshot-1.png", caption: "Login Page" },
      { url: "/projects/krs/screenshot-2.png", caption: "KRS Course Enrollment Dashboard" },
      { url: "/projects/krs/screenshot-3.png", caption: "Course Page" },
      { url: "/projects/krs/screenshot-4.png", caption: "Course Offering Page" },
      { url: "/projects/krs/screenshot-5.png", caption: "Student KRS Page" },
      { url: "/projects/krs/screenshot-6.png", caption: "Student KRS Report" },
      { url: "/projects/krs/screenshot-7.png", caption: "Student Profile" },
    ],
  },
];
