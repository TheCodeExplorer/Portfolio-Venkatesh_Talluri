import publicAssets from "virtual:public-assets";

export const siteContent = {
  assets: publicAssets,

  identity: {
    fullName: "Venkatesh Talluri",
    displayName: "Venkatesh Talluri",
    monogram: "VT",
    roleBadge: "Computer Science Engineering Student · Aspiring Software Engineer",
    role: "Aspiring Software Engineer | Java | Web Development | SQL",
    location: "Andhra Pradesh, India",
    email: "venkateshtalluri12@gmail.com",
    links: {
      github: "https://github.com/TheCodeExplorer",
      linkedin: "https://www.linkedin.com/in/venkatesh-talluri-9893a3217",
      portfolio: "https://thecodeexplorer.github.io/Portfolio-Venkatesh_Talluri/",
    },
  },

  nav: [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "achievements", label: "Achievements" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ],

  hero: {
    headline:
      "Building practical software solutions through code, creativity and continuous learning.",
    subline:
      "I'm Venkatesh Talluri, a Computer Science Engineering student at QIS College of Engineering and Technology, graduating in 2027. Interested in software development, Java and building applications that solve real-world problems.",
    primaryCta: { label: "View My Projects", href: "#projects" },
    secondaryCta: { label: "Download Resume" },
    stats: [
      { value: "B.Tech CSE", label: "Education" },
      { value: "2027", label: "Graduation" },
      { value: "8.5/10", label: "CGPA" },
    ],
  },

  about: {
    eyebrow: "About Me",
    heading: "Turning ideas into practical software solutions.",
    paragraphs: [
      "I'm a Computer Science and Engineering student passionate about exploring software development and building practical applications.",
      "I enjoy learning new technologies, understanding how applications work behind the scenes and transforming ideas into functional solutions. Through academic projects, internships and independent development, I've gained exposure to web development, programming, databases and software testing.",
      "I'm currently strengthening my technical foundations and looking forward to starting my professional journey in the IT industry.",
    ],
    highlights: [
      { label: "Full Name", value: "Venkatesh Talluri" },
      { label: "Role", value: "Aspiring Software Engineer" },
      { label: "Location", value: "Andhra Pradesh, India" },
      { label: "Education", value: "B.Tech Computer Science" },
      { label: "College", value: "QIS College of Engineering and Technology" },
      { label: "Graduation", value: "May 2027" },
    ],
  },

  skills: {
    eyebrow: "Skills",
    heading: "Technologies and foundations I'm familiar with.",
    groups: [
      {
        title: "Programming",
        items: ["Java", "Python"],
      },
      {
        title: "Frontend Development",
        items: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
      },
      {
        title: "Backend Development",
        items: ["Node.js", "Prisma"],
      },
      {
        title: "Database Management",
        items: ["SQL", "PostgreSQL"],
      },
      {
        title: "Core Computer Science",
        items: ["OOP", "DBMS", "Operating Systems", "Computer Networks"],
      },
      {
        title: "Development Tools",
        items: ["Git", "GitHub", "VS Code", "Android Studio"],
      },
    ],
    hardware: {
      title: "Hardware & IoT",
      items: ["Arduino", "ESP32", "Sensors"],
    },
  },

  experience: {
    eyebrow: "Experience",
    heading: "Learning through projects and professional training.",
    primary: [
      {
        id: "experience-cardiff",
        role: "Team Project Programmer Intern",
        organization: "Cardiff University",
        period: "September 2025 – October 2025",
        bullets: [
          "Participated in a collaborative six-member software development project.",
          "Contributed to application testing and quality verification.",
          "Gained exposure to black-box and white-box testing methodologies.",
          "Worked with Agile development practices and team collaboration.",
          "Explored application development using Node.js and Android Studio.",
        ],
      },
      {
        id: "experience-eduskills",
        role: "Python Full Stack Developer Virtual Internship",
        organization: "AICTE – EduSkills",
        period: "April 2026 – June 2026",
        bullets: [
          "Completed internship learning activities focused on Python full-stack development.",
          "Gained exposure to application development concepts and programming fundamentals.",
        ],
      },
    ],
    otherTrainingTitle: "Additional Training",
    otherTraining: [
      {
        title: "Google AI/ML Virtual Internship",
        detail: "Virtual Internship",
      },
      {
        title: "NPTEL Programming in Java",
        detail: "NPTEL Course",
      },
      {
        title: "NPTEL The Joy of Computing Using Python",
        detail: "NPTEL Course",
      },
      {
        title: "NPTEL Advanced Computer Networks & Data Analytics Using Python",
        detail: "NPTEL Course",
      },
    ],
  },

  projects: {
    eyebrow: "Projects",
    heading: "Selected builds.",
    featured: [
      {
        slug: "pronova",
        title: "PRONOVA – Project & Task Management Platform",
        badge: "Featured Project",
        coverTheme: "forest",
        description:
          "A full-stack project management application designed to help individuals and teams organize projects, manage tasks and track progress through collaborative workspaces.",
        highlights: [
          "Workspace and project management.",
          "Task creation, assignment and tracking.",
          "Team invitations and collaboration.",
          "Task priorities and checklists.",
          "User authentication and workspace management.",
        ],
        tech: [
          "Next.js",
          "React",
          "TypeScript",
          "Prisma",
          "PostgreSQL",
          "Zustand",
          "Clerk",
          "Tailwind CSS",
        ],
        liveUrl: "https://project-management-gules-mu.vercel.app/",
        repoUrl: "https://github.com/TheCodeExplorer/PRONOVA",
        architecture: {
          summary:
            "Full-stack workspace platform built with Next.js and React, authenticated with Clerk, state managed via Zustand, and backed by PostgreSQL through Prisma ORM.",
          layers: [
            {
              name: "Client & Auth",
              items: [
                "Next.js + React + TypeScript",
                "Tailwind CSS UI & Zustand State",
                "Clerk Authentication & Workspaces",
              ],
            },
            {
              name: "Application Layer",
              items: [
                "Project & Task Management",
                "Team Invitations & Collaboration",
                "Priorities & Checklists",
              ],
            },
            {
              name: "Data Layer",
              items: ["Prisma ORM", "PostgreSQL Database"],
            },
          ],
        },
      },
      {
        slug: "icradle",
        title: "iCradle – Smart Baby Monitoring Cradle",
        badge: "Embedded Systems · IoT",
        coverTheme: "sage",
        description:
          "A smart automated baby cradle designed to monitor infant conditions using sensors and provide automated cradle functionality.",
        highlights: [
          "Sensor-based infant monitoring.",
          "Automated cradle functionality.",
          "Arduino-based hardware integration.",
          "Real-time monitoring through connected sensors.",
        ],
        tech: ["Arduino", "Sensors", "Embedded Systems", "C/C++"],
        liveUrl: null,
        repoUrl: "https://github.com/TheCodeExplorer/iCradle",
        architecture: {
          summary:
            "Sensor inputs continuously report infant conditions to an Arduino microcontroller running embedded C/C++ logic to trigger automated cradle responses.",
          layers: [
            {
              name: "Sensors Layer",
              items: ["Infant Condition Sensors", "Continuous Signal Input"],
            },
            {
              name: "Controller",
              items: ["Arduino Microcontroller", "Embedded C/C++ Logic"],
            },
            {
              name: "Automation",
              items: [
                "Automated Cradle Mechanism",
                "Real-Time Monitoring Feedback",
              ],
            },
          ],
        },
      },
      {
        slug: "medipill-monitor",
        title: "MediPill Monitor – Smart Medication Reminder System",
        badge: "IoT · Healthcare",
        coverTheme: "gold",
        description:
          "An IoT-based medication management system designed to help users maintain their medication schedules through smart containers, weight monitoring and automated alerts.",
        highlights: [
          "Four medication compartments: Morning, Afternoon, Evening and Night.",
          "Weight-based pill detection.",
          "Automated reminders and alerts.",
          "Caretaker notifications.",
          "Prescription management.",
        ],
        tech: ["ESP32", "HX711", "Flutter", "IoT", "Sensors"],
        liveUrl: null,
        repoUrl: null,
        architecture: {
          summary:
            "Four smart compartments monitored via HX711 weight sensors connect to an ESP32 controller, syncing schedules and alerts with a Flutter companion interface.",
          layers: [
            {
              name: "Smart Container",
              items: [
                "Morning, Afternoon, Evening & Night",
                "HX711 Weight-Based Pill Detection",
              ],
            },
            {
              name: "IoT Controller",
              items: ["ESP32 Connectivity", "Reminder & Alert Triggers"],
            },
            {
              name: "Mobile App",
              items: [
                "Flutter Interface",
                "Prescription Management & Caretaker Alerts",
              ],
            },
          ],
        },
      },
      {
        slug: "ecas",
        title: "ECAS – Embedded Controlled Aquaponics System",
        badge: "Embedded Systems · Automation",
        coverTheme: "forest",
        description:
          "A microcontroller-based aquaponics monitoring and automation project designed to manage essential system operations.",
        highlights: [
          "Automated water pump operation.",
          "Aeration management.",
          "Feeding automation.",
          "Temperature monitoring.",
          "Relay-based control mechanisms.",
        ],
        tech: ["Microcontrollers", "Sensors", "Arduino", "Embedded Systems"],
        liveUrl: null,
        repoUrl: null,
        architecture: {
          summary:
            "Arduino microcontroller reads environmental sensors and drives relay-based actuators for automated water pumping, aeration, and feeding cycles.",
          layers: [
            {
              name: "Monitoring",
              items: ["Temperature Sensors", "System Status Readings"],
            },
            {
              name: "Control Unit",
              items: ["Arduino Microcontroller", "Relay Control Logic"],
            },
            {
              name: "Actuators",
              items: [
                "Automated Water Pump",
                "Aeration & Feeding Automation",
              ],
            },
          ],
        },
      },
    ],
    moreWorkTitle: "More work",
    moreWork: [],
  },

  achievements: {
    eyebrow: "Achievements & Certifications",
    heading: "Learning milestones and credentials.",
    items: [
      {
        title: "Programming in Java",
        issuer: "NPTEL",
        kind: "Certification",
        url: "https://nptel.ac.in/noc/E_Certificate/NPTEL25CS57S115400018404437373",
        urlLabel: "Credential",
      },
      {
        title: "The Joy of Computing Using Python",
        issuer: "NPTEL",
        kind: "Certification",
        url: "https://nptel.ac.in/noc/E_Certificate/NPTEL24CS113S76490078004383261",
        urlLabel: "Credential",
      },
      {
        title: "Advanced Computer Networks & Data Analytics Using Python",
        issuer: "NPTEL",
        kind: "Certification",
        url: null,
        urlLabel: null,
      },
      {
        title: "Java Programming",
        issuer: "Coursera",
        kind: "Certification",
        url: "https://coursera.org/verify/9XMN8DR749KY",
        urlLabel: "Credential",
      },
      {
        title: "Data Structures and Algorithms using Java",
        issuer: "Coursera",
        kind: "Certification",
        url: "https://www.coursera.org/verify/ZW9B0NLWV1UK",
        urlLabel: "Credential",
      },
      {
        title: "Google AI/ML Virtual Internship",
        issuer: "Google",
        kind: "Internship",
        url: null,
        urlLabel: null,
      },
    ],
    separateInternshipsTitle: "Additional Internship",
    separateInternships: [
      {
        title: "Python Full Stack Developer",
        issuer: "AICTE – EduSkills",
        kind: "Internship",
        note: "Certificate status pending verification",
      },
    ],
    academicPerformanceTitle: "Academic Performance",
    academicPerformance: [
      { label: "B.Tech CSE", value: "8.5 CGPA" },
      { label: "Intermediate MPC", value: "87.7%" },
      { label: "SSC", value: "93%" },
    ],
  },

  education: {
    eyebrow: "Education",
    heading: "Academic foundation.",
    items: [
      {
        degree: "B.Tech – Computer Science and Engineering",
        institution: "QIS College of Engineering and Technology",
        location: "Ongole, Andhra Pradesh",
        period: "2023–2027",
        scoreLabel: "CGPA",
        score: "8.5/10",
      },
      {
        degree: "Intermediate – MPC",
        institution: "Narayana Junior College",
        location: "Vijayawada",
        period: "2021–2023",
        scoreLabel: "Percentage",
        score: "87.7%",
      },
      {
        degree: "SSC",
        institution: null,
        location: null,
        period: null,
        scoreLabel: "Percentage",
        score: "93%",
      },
    ],
  },

  contact: {
    eyebrow: "Contact",
    heading: "Let's connect.",
    paragraphs: [
      "I'm currently exploring opportunities to begin my professional career in the IT industry.",
      "I'm interested in software development, programming and technology-driven projects. Feel free to reach out for job opportunities, collaborations or professional discussions.",
      "I'm always open to learning, connecting and exploring new opportunities.",
    ],
  },

  footer: {
    name: "Venkatesh Talluri",
    credit: "Designed & Developed by Venkatesh Talluri",
    year: 2026,
  },
};
