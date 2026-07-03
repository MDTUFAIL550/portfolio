// ============================================================
// portfolioData.js — Centralized configuration for MD TUFAIL's Portfolio
// All external links, personal info, and content in one place.
// ============================================================

export const personalInfo = {
  name: "Tufail",
  firstName: "MD TUFAIL",
  brandName: "MD TUFAIL",
  title: "Full Stack Web Developer & Software Engineer Aspirant",
  location: "Bhopal, Madhya Pradesh, India",
  phone: "+91 9334520459",
  emails: {
    primary: "mdtufail5509359@gmail.com",
    secondary: "",
  },
  summary:
    "Computer Science Engineering student with hands-on experience in Java, Data Structures & Algorithms, and MERN Stack Development. Skilled in developing responsive full-stack web applications using React.js, Node.js, Express.js, and MongoDB. Strong understanding of Object-Oriented Programming (OOP), DBMS, Operating Systems, and Computer Networks. Passionate about building scalable software solutions, solving real-world problems, and continuously improving technical skills. Seeking a Software Development Internship to apply my knowledge while learning from industry professionals.",
  resumeUrl: "/MD TUFAIL.pdf",
};

export const socialLinks = {
  github: "https://github.com/MDTUFAIL550",
  linkedin: "https://www.linkedin.com/in/md-tufail-137a20370",
  leetcode: "https://leetcode.com/", // Add leetcode later if provided
  email: "mdtufail5509359@gmail.com",
  instagram: "https://www.instagram.com/raza_tufail__03?igsh=NXJkbXNnN3IwdGk5",
  whatsapp: "https://wa.me/919288575101",
};

export const heroContent = {
  greeting: "Hi, I'm MD Tufail",
  titleHighlight: "Software Engineer Aspirant",
  subtitle:
    "I'm a Computer Science Engineering student passionate about Full Stack Web Development, Java, MERN Stack Development, Data Structures & Algorithms, and building scalable software solutions. I'm continuously learning new technologies and building practical projects to become a Software Engineer.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:mdtufail5509359@gmail.com?subject=Inquiry – Portfolio&body=Hello Tufail,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/MD TUFAIL.pdf" },
};

export const aboutContent = {
  heading: "About Me",
  bio: `I'm <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">MD TUFAIL</span>, a Computer Science Engineering student and passionate Software Developer based in Bhopal, Madhya Pradesh. My focus is on MERN Stack Development, Java, and Data Structures & Algorithms. I enjoy solving complex problems and continuously expanding my skill set.`,
  techStack: [
    "Java",
    "MERN Stack",
    "DSA",
    "Problem Solving",
    "Continuous Learning",
  ],
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: ["Java", "JavaScript"],
    },
    {
      title: "Frontend",
      skills: ["React.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js"],
    },
    {
      title: "Database",
      skills: ["MongoDB"],
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code", "Postman"],
    },
    {
      title: "Core CS Subjects",
      skills: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
    },
    {
      title: "Currently Learning",
      skills: ["Advanced MERN", "System Design", "Backend Development"],
    },
  ],
};

export const projects = [
  {
    id: "spotify-clone",
    number: "01",
    badge: "🎵 Full Stack Web App",
    title: "Spotify Clone (MERN Stack)",
    description:
      "Developed a responsive Spotify-inspired music streaming web application. Built RESTful APIs for playlist and music management, implemented CRUD functionality and client-side routing using React Router, and integrated MongoDB for efficient data storage and retrieval.",
    techTags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "RESTful APIs",
      "React Router",
    ],
    screenshot: "/project-spotify.png",
    links: {
      github: null,
      githubProfile: "https://github.com/MDTUFAIL550",
      demo: null,
    },
    isFlagship: true,
  },
];

export const certificates = {
  featured: [
    {
      name: "Alpha (DSA with Java)",
      issuer: "Apna College",
      icon: "💻",
      link: "/certificate-sigma-80-dsa-with-java-696657c11ec173e1b1051464 (1).pdf",
      verifyLink: null,
      desc: "Successfully completed the Alpha (DSA with Java) course by Shradha Khapra.",
    },
  ],
};

export const educationList = [
  {
    institution: "IES College of Technology",
    degree: "Bachelor of Technology (B.Tech) – Computer Science Engineering",
    duration: "Current",
    location: "Bhopal, Madhya Pradesh",
    gpa: "CGPA: 7.47",
  },
];

export const experienceList = [];

export const footerContent = {
  taglines: [
    "Full Stack Web Developer",
    "Java & DSA Enthusiast",
    "MERN Stack Development",
  ],
  credential: "B.Tech CSE Candidate · IES College of Technology",
  copyright: `© ${new Date().getFullYear()} MD TUFAIL | Built with React`,
};

export const emailjsConfig = {
  serviceId:
    import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId:
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey:
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
