export interface ExperienceItem {
  id: string;
  date: string;
  title: string;
  tag: string;
  tagMuted?: boolean;
  company?: string;
  description: string;
  highlights?: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "nucsoft",
    date: "JUL 2024 — PRESENT",
    title: "Software Developer · Full Stack",
    tag: "Professional",
    company: "NucSoft · India",
    description:
      "Developing enterprise software solutions with a primary focus on frontend engineering using Angular, complemented by backend development with .NET Core and Python. Working across application development, API integration, authentication and data-driven interfaces.",
    highlights: [
      "Developing and enhancing an enterprise Collateral Management System using Angular, .NET Core and Microsoft SQL Server.",
      "Building responsive frontend interfaces, integrating REST APIs and implementing secure authentication workflows.",
      "Developing Python backend services and integrating them with React-based frontend applications.",
      "Working with Metabase and Tableau to support dashboards, data visualisation and reporting.",
      "Contributing to application maintenance, debugging and Linux server management.",
    ],
  },
  {
    id: "littlemore-innovation-labs",
    date: "JAN 2024 — JUN 2024",
    title: "Software Trainee",
    tag: "Internship",
    tagMuted: true,
    company: "LittleMORE Innovation Labs / Ppyrus India Pvt. Ltd.",
    description:
      "Worked on an API Data Ingestion System, focusing on backend development, structured data processing and database management.",
    highlights: [
      "Developed API data ingestion workflows using PHP and SQL to retrieve and process structured data.",
      "Designed database schemas and optimised SQL queries for efficient data storage and retrieval.",
      "Prepared API documentation to facilitate integration and collaboration across development teams.",
    ],
  },
  {
    id: "reliance-new-energy",
    date: "JUN 2023 — JUL 2023",
    title: "Data Science Intern",
    tag: "Internship",
    tagMuted: true,
    company: "Reliance Industries Limited · New Energy",
    description:
      "Worked on a Hybrid Solar-Wind Energy Grid project, exploring computational optimisation techniques for renewable energy infrastructure.",
    highlights: [
      "Applied genetic algorithms and optimisation techniques to explore hybrid renewable energy configurations.",
      "Analysed the feasibility of integrating solar and wind energy sources into a hybrid power grid.",
      "Explored computational approaches to support efficient renewable energy planning.",
    ],
  },
  {
    id: "teaching",
    date: "COMMUNITY & TEACHING",
    title: "Robotics Instructor & Private Tutor",
    tag: "Teaching",
    tagMuted: true,
    description:
      "Pursued independent learning in robotics and programming, translating technical concepts into practical, hands-on learning experiences for children and school students.",
    highlights: [
      "Independently learned LEGO Mindstorms and block-based programming to conduct paid, hands-on robotics workshops for children.",
      "Taught robotics assembly, programming fundamentals, logical reasoning and computational thinking.",
      "Provided private tutoring in Mathematics, Physics and Chemistry to students from Classes VI to IX.",
      "Helped students strengthen conceptual understanding, analytical thinking and problem-solving skills.",
    ],
  },
];
