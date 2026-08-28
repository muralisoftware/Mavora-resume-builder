export const DEFAULT_DATA = {
  name: "Murali Palanisamy",
  title: "Software Engineer & Full Stack Developer",
  email: "murali@muralisoftware.com",
  phone: "+91 98765 43210",
  location: "Chennai, India",
  website: "https://muralisoftware.vercel.app/",
  photo: "",
  fontStyle: "default", // default | modern | classic | clean | technical
  fontSize: "normal", // compact | normal | large
  textAlign: "left", // left | center | right
  summary:
    "Software Engineer, Full Stack Developer, and Mobile App Developer specializing in React, Next.js, Flutter, Python, PHP, Laravel, Odoo, PostgreSQL, and MySQL. Passionate about building robust, high-performance web applications and delightful digital experiences.",
  experience: [
    {
      id: 1,
      role: "Senior Full Stack Developer",
      company: "Software Solutions",
      start: "2022",
      end: "Present",
      description:
        "Architecting modern web & mobile applications with React, Next.js, Python, and Laravel. Streamlined deployment pipelines and built scalable API services.",
    },
    {
      id: 2,
      role: "Software Engineer",
      company: "Tech Systems",
      start: "2019",
      end: "2022",
      description:
        "Developed custom Odoo modules and backend services with Python, PostgreSQL, and Flutter apps. Improved system performance and user experience.",
    },
  ],
  education: [
    {
      id: 1,
      school: "Anna University",
      degree: "B.E. Computer Science and Engineering",
      start: "2015",
      end: "2019",
    },
  ],
  projects: [
    {
      id: 1,
      title: "Murali Software Portfolio",
      link: "https://muralisoftware.vercel.app/",
      description: "Interactive modern developer portfolio showcasing full-stack projects, architecture, and technology capabilities.",
    },
  ],
  certifications: [
    {
      id: 1,
      name: "Full Stack & Cloud Architecture",
      issuer: "Professional Certification",
      year: "2023",
    },
  ],
  languages: "English (Fluent), Tamil (Native)",
  awards: "Outstanding Developer Recognition, Hackathon Innovation Award",
  skills: "React, Next.js, Flutter, Python, PHP, Laravel, Odoo, PostgreSQL, MySQL, JavaScript, TypeScript, Tailwind CSS, Git",
};

export const EMPTY_DATA = {
  name: "",
  title: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  photo: "",
  fontStyle: "default",
  fontSize: "normal",
  textAlign: "left",
  summary: "",
  experience: [{ id: 1, role: "", company: "", start: "", end: "", description: "" }],
  education: [{ id: 1, school: "", degree: "", start: "", end: "" }],
  projects: [],
  certifications: [],
  languages: "",
  awards: "",
  skills: "",
};

let idCounter = 100;
export const nextId = () => idCounter++;
