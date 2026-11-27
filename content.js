/* ==========================================================
   CONTENT.JS: edit ONLY this file to update your portfolio.
   Keep the quotes "..." and commas , exactly as they are.
   Leave a value empty ("") to hide it. See README.md.
   ========================================================== */
window.SITE = {

  person: {
    greeting: "Hello, I'm",
    nameLine1: "MD. JUNAYED AHMED",
    nameLine2: "ASHIK",
    fullName: "Md. Junayed Ahmed Ashik",
    department: "Information and Communication Engineering",
    university: "Daffodil International University",
    tagline: "Exploring Technology, Building Ideas, Creating Impact.",
    bigWord: "PORTFOLIO",
    brand: "JUNAYED ASHIK",
    rolePrefix: "Exploring",
    roles: ["Artificial Intelligence", "Cybersecurity", "Software Development", "Data Analysis", "Research"],
    photo: "assets/images/profile.png",
    photoAlt: "Portrait of Md. Junayed Ahmed Ashik wearing sunglasses, a black shirt and a white t-shirt",
    cv: "assets/documents/Junayed-CV.pdf"
  },

  nav: [
    ["home", "Home"], ["about", "About Me"], ["skills", "Skills & Interests"],
    ["projects", "Projects"], ["research", "Research"], ["experience", "Experience"],
    ["achievements", "Achievements"], ["education", "Education"], ["contact", "Contact"]
  ],

  /* Numbers strip under the hero. Values starting with @ are counted automatically:
     @research, @certificates, @languages. Any other value is shown as typed. */
  stats: [
    { value: "@research", label: "Research paper presented" },
    { value: "@certificates", label: "Certificates" },
    { value: "3.75", label: "CGPA (average)" },
    { value: "@languages", label: "Languages" }
  ],

  about: {
    title: "About Me",
    paragraphs: [
      "I am an Information and Communication Engineering student at Daffodil International University: motivated, adaptable, and curious about how technology solves real problems.",
      "My skill set ranges from technical programming to digital marketing, backed by strong analytical, communication, and problem-solving abilities. I enjoy learning new skills and turning ideas into useful work.",
      "I am looking for a challenging position where I can contribute to a forward-thinking organization while growing as a technology professional."
    ],
    highlights: ["Artificial Intelligence", "Cybersecurity", "Software Development", "Data Analysis", "Research"],
    careerGoal: "Build a career in technology where I can combine engineering, research, and professional development to create impact. (Edit this line to your own goal.)",
    languages: [["Bangla", "Native"], ["English", "Fluent"], ["Hindi", "Fluent"]]
  },

  /* icon names: office, report, research, python, marketing, assistant, canva, volunteer, team, data, freelance, social, code, globe */
  skills: [
    { title: "Microsoft Office Expert", icon: "office" },
    { title: "Report Writing", icon: "report" },
    { title: "Research & Data Collection", icon: "research" },
    { title: "Python Programming", icon: "python" },
    { title: "Digital Marketing", icon: "marketing" },
    { title: "Virtual Assistant", icon: "assistant" },
    { title: "Canva Design", icon: "canva" }
  ],
  interests: [
    { title: "Volunteering & NGO Activities", icon: "volunteer" },
    { title: "Communication & Teamwork Activities", icon: "team" },
    { title: "Data Analysis & Research", icon: "data" },
    { title: "Freelancing & Remote Work", icon: "freelance" },
    { title: "Digital Marketing & Social Media Trends", icon: "social" },
    { title: "Problem Solving & Coding", icon: "code" }
  ],

  /* To add a project: copy one { ... } block, paste after a comma, edit it.
     Put the screenshot in assets/projects/ and write its path in "image". */
  projects: [
    {
      title: "Smart Food Waste Reduction & Food Rescue Management System",
      image: "",
      description: "DBMS course group project: a database-driven system for reducing food waste and managing food rescue. (Edit this description.)",
      details: "Add a longer description here: what problem it solves, your role, and what you learned.",
      tech: ["PHP", "MySQL"],
      github: "",
      demo: ""
    }
  ],

  /* Leave empty [] to show "Coming soon". Template to copy:
     { title:"", topic:"", conference:"", year:"", contribution:"", status:"", link:"" } */
  research: [
    {
      title: "Hybrid Kalman-Assisted Attention BiLSTM Autoencoder for False Data Injection Attack Detection in Smart Grids",
      topic: "False data injection attack detection in smart grids",
      authors: "Md Abdulla Hasan, Zaffar Abdullah, Tasnia Noshin Orin, Faiza Saiara Nity, Md Junayed Ahmed",
      conference: "2026 IEEE International Conference on Power, Electrical, Electronics and Industrial Applications (PEEIACON), Ahsanullah University of Science and Technology, Dhaka",
      year: "2026",
      contribution: "",
      status: "Presented at the conference, 6–7 August 2026",
      link: "",
      featured: true,
      certificate: "assets/certificates/peeiacon-presentation.jpg"
    }
  ],

  experience: [
    {
      organization: "GAENR",
      role: "Operation Manager",
      duration: "20 Jun 2026 – Present",
      responsibilities: ["Managed client communication and coordination.", "Monitored daily workflows and operational tasks."],
      tasks: ["Prepared documentation and reports.", "Assisted in maintaining smooth project execution."],
      skills: [],
      outcomes: []
    },
    {
      organization: "Youth School for Social Entrepreneurs (YSSE)",
      role: "Operation Management Intern",
      duration: "16 Sep 2026 – Present",
      responsibilities: ["Assisted in departmental operations and coordination.", "Supported event management and organizational activities."],
      tasks: ["Worked on documentation, reporting, and data collection.", "Collaborated with team members to complete assigned tasks."],
      skills: [],
      outcomes: []
    },
    {
      organization: "Information & Communication Engineering Club (ICEC), DIU",
      role: "Club Activities and Event Management",
      duration: "",
      responsibilities: [],
      tasks: [],
      skills: [],
      outcomes: []
    }
  ],

  /* { name:"", role:"", period:"", description:"" } */
  leadership: [],

  achievements: {
    categories: ["Academic Achievements", "Competition Awards", "Leadership Achievements", "Sports Achievements", "Professional Certifications", "Online Course Certificates"],
    /* Template to copy (put the image in assets/certificates/):
       { category:"Online Course Certificates", title:"", issuer:"", date:"", image:"assets/certificates/name.jpg", link:"" } */
    items: [
      { category:"Academic Achievements", title:"Certificate of Presentation: PEEIACON 2026 (IEEE)", issuer:"IEEE PEEIACON 2026, hosted by Dept. of EEE, AUST", date:"6–7 August 2026", image:"assets/certificates/peeiacon-presentation.jpg", link:"" },
      { category:"Competition Awards", title:"Certificate of Participation: ICE Prompt Battle 2025", issuer:"Department of ICE, Daffodil International University", date:"16 November 2025", image:"assets/certificates/ice-prompt-battle.jpg", link:"" },
      { category:"Competition Awards", title:"Certificate of Participation: Prompt Battle (Prompt Engineering Contest), Summer 2025", issuer:"DIU CPC, Daffodil International University", date:"Summer 2025", image:"assets/certificates/prompt-battle-cpc.jpg", link:"" },
      { category:"Online Course Certificates", title:"Thinking in Object Oriented Programming: Basic Concept", issuer:"GoEdu", date:"27 November 2026", image:"assets/certificates/goedu-oop.jpg", link:"" },
      { category:"Online Course Certificates", title:"Optimization Using Artificial Intelligence: Hill Climbing Algorithm", issuer:"GoEdu", date:"27 November 2026", image:"assets/certificates/goedu-hill-climbing.jpg", link:"" },
      { category:"Online Course Certificates", title:"ChatGPT Basics, Usage and Prospects", issuer:"GoEdu", date:"27 November 2026", image:"assets/certificates/goedu-chatgpt.jpg", link:"" },
      { category:"Online Course Certificates", title:"Effective Use of Google", issuer:"GoEdu", date:"27 November 2026", image:"assets/certificates/goedu-google.jpg", link:"" },
      { category:"Online Course Certificates", title:"Leadership Qualities: Boss VS Leader", issuer:"GoEdu", date:"27 November 2026", image:"assets/certificates/goedu-leadership.jpg", link:"" }
    ]
  },

  education: [
    {
      degree: "Bachelor of Science in Information and Communication Engineering",
      institution: "Daffodil International University",
      period: "2024 – Expected June 2028",
      lines: ["Department: Information and Communication Engineering", "Batch: 242", "CGPA: 3.75 / 4.00 (average)"],
      main: true
    },
    { degree: "HSC", institution: "Govt. Shah Sultan College, Bogura", period: "2023", lines: ["GPA: 5.00"] },
    { degree: "SSC", institution: "Cantonment Board High School Jahangirabad, Bogura", period: "2021", lines: ["GPA: 5.00"] }
  ],

  contact: {
    headline: "Have an idea or opportunity? Let's connect.",
    email: "mdjunayedahmedashik@gmail.com",
    phone: "01832200873",
    location: "Daffodil Smart City, Ashulia, Savar, Dhaka",
    socials: [
      { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/junayed-ashik" },
      { name: "GitHub", icon: "github", url: "https://github.com/mdjunayedahmedashik-crypto" },
      { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/junayed.ashik6124" },
      { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/junayed_ashik" }
    ]
  },

  footer: { credit: "Designed & Built by Md. Junayed Ahmed." }
};
