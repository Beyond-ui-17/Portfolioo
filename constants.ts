import { Project, EducationItem, Certification, SkillCategory } from './types';

export const RESUME_CONTENT = {
  name: "John",
  role: "Information Science Engineering Student",
  contact: {
    phone: "+91 94821 66235",
    email: "johng814726@gmail.com",
    location: "Bidar, Karnataka, India",
    linkedin: "https://www.linkedin.com/in/john-g-830327293/"
  },
  summary: "Motivated and detail-oriented B.E. (Information Science) student with strong skills in full-stack development, UI/UX design, Python, and database management. Experienced in building real-world applications, including an E-Commerce platform and an Expense Tracker web app. Adept at problem-solving, teamwork, and developing scalable, user-focused solutions. Eager to contribute to dynamic teams and grow as a software developer.",
  projects: [
    {
      title: "Fresh Farm Produce E-Commerce Platform",
      type: "Main Project",
      period: "Mar 2025 – Jun 2026",
      description: [
        "Engineered a full-stack MERN-like application to connect farmers directly with consumers, promoting fair-trade and fresh produce delivery.",
        "Designed user-centric interfaces in Figma focusing on accessibility, visual hierarchy, and intuitive navigation.",
        "Developed a dynamic front-end using React.js with responsive components for product listing, cart management, and user registration.",
        "Built a robust back-end with Node.js and Python to handle RESTful API requests, user authentication, and order processing.",
        "Managed database operations using both SQL and MySQL, ensuring efficient data retrieval and scalability."
      ],
      tech: ["React.js", "Node.js", "Python", "MySQL", "Figma"]
    },
    {
      title: "Expenses Tracker Web Application",
      type: "Mini Project",
      period: "Feb 2024 – May 2024",
      description: [
        "Created a single-page web app using HTML5, CSS3, and JavaScript to track personal expenses.",
        "Designed clean and minimal UI layouts emphasizing clarity and ease of use.",
        "Implemented a Python + SQL backend for secure data handling.",
        "Added visual dashboards with charts for spending insights."
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Python", "SQL"]
    }
  ] as Project[],
  skills: [
    { title: "Programming Languages", skills: ["Python", "JavaScript"] },
    { title: "Web Development", skills: ["HTML5", "CSS3", "React.js", "Node.js"] },
    { title: "Databases", skills: ["MySQL", "SQL", "NoSQL (Basic Concepts)"] },
    { title: "UI/UX Design", skills: ["Figma", "Prototyping", "Wireframing", "User Research", "Design Thinking"] },
    { title: "Tools & Frameworks", skills: ["Git", "GitHub", "Power BI", "Tableau"] },
    { title: "Core Concepts", skills: ["DBMS", "Computer Networks"] }
  ] as SkillCategory[],
  education: [
    {
      institution: "Guru Nanak Dev Engineering College",
      degree: "Bachelor of Engineering in Information Science",
      location: "Bidar, Karnataka",
      period: "Nov 2022 – May 2026 (Expected)"
    },
    {
      institution: "Shri Channabasaveshwar Gurkul Kardyal",
      degree: "Pre-University Course (12th/PUC)",
      location: "Bhalki, Bidar, Karnataka",
      period: "Jun 2020 – May 2022"
    },
    {
      institution: "Holy Shepherd Higher Primary and High School",
      degree: "Primary and High School",
      location: "Bidar, Karnataka",
      period: "May 2007 – Apr 2020"
    }
  ] as EducationItem[],
  certifications: [
    { name: "Advancements in deep learning, machine learning, big data and AI", issuer: "Guru Nanak Dev Engineering College", date: "Feb 2024" },
    { name: "Deep learning in ecological studies", issuer: "Guru Nanak Dev Engineering College", date: "Dec 2024" },
    { name: "Cloud, quantum computing and artificial intelligence application", issuer: "Guru Nanak Dev Engineering College", date: "Jun 2024 – Jul 2024" },
    { name: "Cyber security awareness", issuer: "Guru Nanak Dev Engineering College", date: "May 2024" },
    { name: "Soft robotics", issuer: "Guru Nanak Dev Engineering College", date: "May 2024" },
    { name: "3D printing", issuer: "Guru Nanak Dev Engineering College", date: "May 2023" }
  ] as Certification[]
};

export const AI_SYSTEM_INSTRUCTION = `You are an AI assistant for the portfolio of John.
Here is John's resume data:
${JSON.stringify(RESUME_CONTENT, null, 2)}

Your goal is to answer questions about John professionally and concisely based ONLY on this data.
If asked about contact info, provide it.
If asked about projects, summarize them.
Keep a helpful, polite tone.
Do not make up facts not in the resume.`;