/**
 * SkillSwap Seed Data - Comprehensive Indian Campus Dataset
 * Real-world representation of skills across Engineering, Design, Media, Business, Music, and Humanities.
 */

export const INITIAL_CURRENT_USER = {
  id: "user-aryan-1",
  name: "Aryan Gour",
  username: "aryangour",
  email: "aryan.gour@iitd.ac.in",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
  college: "IIT Delhi",
  department: "Computer Science & Design",
  year: "3rd Year",
  location: "New Delhi / Remote",
  bio: "Full-stack builder passionate about creative dev, game mechanics in Godot, and intuitive UI/UX. Currently exploring WebGL shaders & 3D motion design.",
  role: "student",
  credits: 248,
  reputation: 4.8,
  rating: 4.9,
  teachingHours: 38,
  learningHours: 16,
  completedExchanges: 12,
  verificationStatus: "verified",
  skillsOffered: [
    { id: "sk-1", name: "React", level: "Expert", percentage: 88, category: "Technology", verified: true, endorsements: 18 },
    { id: "sk-2", name: "Python", level: "Expert", percentage: 82, category: "Technology", verified: true, endorsements: 14 },
    { id: "sk-3", name: "UI/UX", level: "Expert", percentage: 85, category: "Design", verified: true, endorsements: 16 },
    { id: "sk-4", name: "Godot Engine", level: "Contributor", percentage: 74, category: "Creative", verified: true, endorsements: 9 }
  ],
  skillsWanted: [
    { id: "sk-5", name: "Blender", targetLevel: "Intermediate", goal: "3D character animation & low-poly assets", category: "Creative" },
    { id: "sk-6", name: "Three.js", targetLevel: "Advanced", goal: "Interactive 3D web experiences and GLSL shaders", category: "Technology" },
    { id: "sk-7", name: "Video Editing", targetLevel: "Intermediate", goal: "Color grading & cinematic showcase edits in Premiere/DaVinci", category: "Creative" }
  ],
  availability: ["Weekday Evenings (6 PM - 9 PM)", "Saturday Afternoons (2 PM - 6 PM)", "Sunday Flexible"],
  exchangePreferences: ["Skill-for-Skill", "Skill Credits", "Paid"],
  badges: [
    { id: "b-1", title: "First Exchange", icon: "🤝", date: "Jan 2026", description: "Successfully completed first peer swap" },
    { id: "b-2", title: "Top Mentor", icon: "🌟", date: "Feb 2026", description: "Delivered 25+ hours of verified teaching" },
    { id: "b-3", title: "Skill Explorer", icon: "🧭", date: "Mar 2026", description: "Learned 3 distinct multidisciplinary skills" },
    { id: "b-4", title: "Perfect Match", icon: "🎯", date: "Apr 2026", description: "Completed 5 reciprocal 2-way skill swaps" }
  ]
};

export const MOCK_USERS = [
  INITIAL_CURRENT_USER,
  {
    id: "user-2",
    name: "Aarav Sharma",
    username: "aarav_dev",
    email: "aarav.s@dtu.ac.in",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80",
    college: "Delhi Technological University (DTU)",
    department: "Software Engineering",
    year: "4th Year",
    location: "New Delhi",
    bio: "Passionate about 3D Web, Blender modeling, and WebGL. Looking to deepen machine learning and Python backend skills.",
    role: "student",
    credits: 310,
    reputation: 4.9,
    rating: 4.9,
    teachingHours: 46,
    learningHours: 20,
    completedExchanges: 15,
    verificationStatus: "verified",
    skillsOffered: [
      { id: "sk-5", name: "Blender", level: "Expert", percentage: 92, category: "Creative", verified: true, endorsements: 24 },
      { id: "sk-6", name: "Three.js", level: "Expert", percentage: 89, category: "Technology", verified: true, endorsements: 21 },
      { id: "sk-8", name: "WebGL / GLSL", level: "Contributor", percentage: 76, category: "Technology", verified: true, endorsements: 11 }
    ],
    skillsWanted: [
      { id: "sk-2", name: "Python", targetLevel: "Advanced", goal: "Backend APIs & Data processing with FastAPI", category: "Technology" },
      { id: "sk-9", name: "Machine Learning", targetLevel: "Intermediate", goal: "Neural networks & PyTorch basics", category: "Technology" }
    ],
    availability: ["Weekday Evenings (7 PM - 10 PM)", "Sundays"],
    exchangePreferences: ["Skill-for-Skill", "Skill Credits"]
  },
  {
    id: "user-3",
    name: "Riya Sen",
    username: "riyasen_ux",
    email: "riya.sen@nid.edu",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80",
    college: "National Institute of Design (NID)",
    department: "Interaction Design",
    year: "3rd Year",
    location: "Ahmedabad / Remote",
    bio: "Product & interaction designer who loves micro-interactions, typography, and design systems. Want to master React for interactive prototypes.",
    role: "student",
    credits: 195,
    reputation: 4.9,
    rating: 5.0,
    teachingHours: 32,
    learningHours: 14,
    completedExchanges: 11,
    verificationStatus: "verified",
    skillsOffered: [
      { id: "sk-3", name: "UI/UX", level: "Expert", percentage: 95, category: "Design", verified: true, endorsements: 30 },
      { id: "sk-10", name: "Figma Design Systems", level: "Expert", percentage: 94, category: "Design", verified: true, endorsements: 28 },
      { id: "sk-11", name: "User Research", level: "Expert", percentage: 88, category: "Design", verified: true, endorsements: 17 }
    ],
    skillsWanted: [
      { id: "sk-1", name: "React", targetLevel: "Intermediate", goal: "Building interactive design components with Tailwind", category: "Technology" },
      { id: "sk-12", name: "Framer Motion", targetLevel: "Intermediate", goal: "Translating Figma animations to code", category: "Technology" }
    ],
    availability: ["Tue/Thu/Sat Afternoons", "Sunday Mornings"],
    exchangePreferences: ["Skill-for-Skill", "Paid"]
  },
  {
    id: "user-4",
    name: "Dev Patel",
    username: "dev_cine",
    email: "dev.patel@xaviers.edu",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    college: "St. Xavier's College, Mumbai",
    department: "Mass Media & Filmmaking",
    year: "3rd Year",
    location: "Mumbai",
    bio: "Cinematographer & post-production lead. Award-winning short film editor. Looking to learn Godot for interactive narrative game experiments.",
    role: "freelancer",
    credits: 160,
    reputation: 4.7,
    rating: 4.8,
    teachingHours: 24,
    learningHours: 18,
    completedExchanges: 9,
    verificationStatus: "verified",
    skillsOffered: [
      { id: "sk-7", name: "Video Editing", level: "Expert", percentage: 94, category: "Creative", verified: true, endorsements: 22 },
      { id: "sk-13", name: "DaVinci Resolve", level: "Expert", percentage: 90, category: "Creative", verified: true, endorsements: 19 },
      { id: "sk-14", name: "Cinematography", level: "Expert", percentage: 86, category: "Creative", verified: true, endorsements: 15 }
    ],
    skillsWanted: [
      { id: "sk-4", name: "Godot Engine", targetLevel: "Beginner", goal: "2D game loops & physics for storytelling", category: "Creative" },
      { id: "sk-1", name: "React", targetLevel: "Beginner", goal: "Building portfolio showcase", category: "Technology" }
    ],
    availability: ["Weekends Full Day", "Friday Evenings"],
    exchangePreferences: ["Skill-for-Skill", "Skill Credits"]
  },
  {
    id: "user-5",
    name: "Ananya Iyer",
    username: "ananya_ai",
    email: "ananya.iyer@iiit.ac.in",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80",
    college: "IIIT Hyderabad",
    department: "Computer Science & AI",
    year: "4th Year",
    location: "Hyderabad",
    bio: "NLP researcher working on LLM fine-tuning, RAG agents, and LangChain. Looking to learn public speaking and pitch deck design.",
    role: "student",
    credits: 420,
    reputation: 5.0,
    rating: 5.0,
    teachingHours: 65,
    learningHours: 12,
    completedExchanges: 19,
    verificationStatus: "verified",
    skillsOffered: [
      { id: "sk-2", name: "Python", level: "Mentor", percentage: 96, category: "Technology", verified: true, endorsements: 42 },
      { id: "sk-9", name: "Machine Learning", level: "Expert", percentage: 92, category: "Technology", verified: true, endorsements: 35 },
      { id: "sk-15", name: "Prompt Engineering & LLMs", level: "Expert", percentage: 90, category: "Technology", verified: true, endorsements: 29 }
    ],
    skillsWanted: [
      { id: "sk-16", name: "Public Speaking", targetLevel: "Intermediate", goal: "Keynote presentation & tech conference talks", category: "Career" },
      { id: "sk-3", name: "UI/UX", targetLevel: "Intermediate", goal: "Clean clean dashboards for AI apps", category: "Design" }
    ],
    availability: ["Saturday & Sunday Afternoons"],
    exchangePreferences: ["Skill-for-Skill", "Skill Credits", "Paid"]
  },
  {
    id: "user-6",
    name: "Kabir Verma",
    username: "kabir_cad",
    email: "kabir.v@iitb.ac.in",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
    college: "IIT Bombay",
    department: "Mechanical Engineering",
    year: "4th Year",
    location: "Mumbai",
    bio: "Formula Student chassis lead. CAD & SolidWorks enthusiast. Want to learn Web Development to build hardware monitoring telemetry dashboards.",
    role: "student",
    credits: 220,
    reputation: 4.8,
    rating: 4.8,
    teachingHours: 30,
    learningHours: 22,
    completedExchanges: 10,
    verificationStatus: "verified",
    skillsOffered: [
      { id: "sk-17", name: "CAD & SolidWorks", level: "Expert", percentage: 93, category: "Engineering", verified: true, endorsements: 25 },
      { id: "sk-18", name: "3D Printing & Prototyping", level: "Expert", percentage: 89, category: "Engineering", verified: true, endorsements: 18 },
      { id: "sk-19", name: "Ansys FEA Simulation", level: "Contributor", percentage: 78, category: "Engineering", verified: true, endorsements: 12 }
    ],
    skillsWanted: [
      { id: "sk-1", name: "React", targetLevel: "Intermediate", goal: "Real-time sensor telemetry dashboards", category: "Technology" },
      { id: "sk-2", name: "Python", targetLevel: "Intermediate", goal: "CAN bus data parsing & matplotlib graphs", category: "Technology" }
    ],
    availability: ["Mon/Wed Evenings", "Sunday Afternoons"],
    exchangePreferences: ["Skill-for-Skill", "Skill Credits"]
  },
  {
    id: "user-7",
    name: "Meera Nair",
    username: "meera_finance",
    email: "meera.nair@srcc.du.ac.in",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80",
    college: "SRCC, Delhi University",
    department: "Economics & Finance",
    year: "3rd Year",
    location: "New Delhi",
    bio: "Investment banking intern, financial modeling wizard & valuation analyst. Looking to learn Python for algorithmic trading and automated financial scraping.",
    role: "student",
    credits: 280,
    reputation: 4.9,
    rating: 4.9,
    teachingHours: 40,
    learningHours: 15,
    completedExchanges: 14,
    verificationStatus: "verified",
    skillsOffered: [
      { id: "sk-20", name: "Financial Modeling", level: "Expert", percentage: 95, category: "Business", verified: true, endorsements: 31 },
      { id: "sk-21", name: "Advanced Excel", level: "Mentor", percentage: 98, category: "Business", verified: true, endorsements: 44 },
      { id: "sk-22", name: "Startup Valuation", level: "Expert", percentage: 86, category: "Business", verified: true, endorsements: 20 }
    ],
    skillsWanted: [
      { id: "sk-2", name: "Python", targetLevel: "Intermediate", goal: "Pandas & Backtesting trading strategies", category: "Technology" },
      { id: "sk-23", name: "SQL", targetLevel: "Intermediate", goal: "Database querying for market data", category: "Technology" }
    ],
    availability: ["Weekend Evenings", "Wednesday Nights"],
    exchangePreferences: ["Skill-for-Skill", "Paid"]
  },
  {
    id: "user-8",
    name: "Rohan Gupta",
    username: "rohan_music",
    email: "rohan.g@ashoka.edu.in",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80",
    college: "Ashoka University",
    department: "Media Studies & Performing Arts",
    year: "2nd Year",
    location: "Sonipat / Delhi NCR",
    bio: "Acoustic guitarist, music producer (Ableton Live), and sound designer for podcasts. Want to learn branding and Instagram growth marketing.",
    role: "student",
    credits: 140,
    reputation: 4.6,
    rating: 4.7,
    teachingHours: 18,
    learningHours: 20,
    completedExchanges: 7,
    verificationStatus: "verified",
    skillsOffered: [
      { id: "sk-24", name: "Acoustic & Electric Guitar", level: "Expert", percentage: 91, category: "Music", verified: true, endorsements: 23 },
      { id: "sk-25", name: "Music Production (Ableton)", level: "Expert", percentage: 87, category: "Music", verified: true, endorsements: 18 },
      { id: "sk-26", name: "Audio Mastering", level: "Contributor", percentage: 75, category: "Music", verified: true, endorsements: 10 }
    ],
    skillsWanted: [
      { id: "sk-27", name: "Content Marketing", targetLevel: "Intermediate", goal: "Grow Spotify & Instagram audience", category: "Marketing" },
      { id: "sk-7", name: "Video Editing", targetLevel: "Beginner", goal: "Edit aesthetic guitar reels", category: "Creative" }
    ],
    availability: ["Friday Evenings", "Saturday Mornings"],
    exchangePreferences: ["Skill-for-Skill", "Skill Credits"]
  },
  {
    id: "user-9",
    name: "Tanvi Shah",
    username: "tanvi_speak",
    email: "tanvi.shah@bits-pilani.ac.in",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
    college: "BITS Pilani",
    department: "Electrical Engineering",
    year: "3rd Year",
    location: "Pilani / Remote",
    bio: "Debate Society President & TEDx youth speaker. Helped 40+ peers ace technical interview soft skills and case competitions.",
    role: "mentor",
    credits: 390,
    reputation: 5.0,
    rating: 5.0,
    teachingHours: 58,
    learningHours: 10,
    completedExchanges: 21,
    verificationStatus: "verified",
    skillsOffered: [
      { id: "sk-16", name: "Public Speaking", level: "Mentor", percentage: 98, category: "Career", verified: true, endorsements: 52 },
      { id: "sk-28", name: "Case Interview Prep", level: "Expert", percentage: 94, category: "Career", verified: true, endorsements: 38 },
      { id: "sk-29", name: "Storytelling & Pitching", level: "Expert", percentage: 92, category: "Career", verified: true, endorsements: 31 }
    ],
    skillsWanted: [
      { id: "sk-1", name: "React", targetLevel: "Beginner", goal: "Build a non-profit club web portal", category: "Technology" },
      { id: "sk-10", name: "Figma Design Systems", targetLevel: "Intermediate", goal: "Design slide decks & assets", category: "Design" }
    ],
    availability: ["Tuesdays & Thursdays (7 PM - 10 PM)", "Sundays"],
    exchangePreferences: ["Skill-for-Skill", "Skill Credits"]
  },
  {
    id: "user-10",
    name: "Aditya Kulkarni",
    username: "aditya_photo",
    email: "aditya.k@mitpune.edu.in",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80",
    college: "MIT World Peace University, Pune",
    department: "Visual Arts & Photography",
    year: "2nd Year",
    location: "Pune",
    bio: "Event & portrait photographer. Master of Lightroom color profiles, studio lighting, and street photography. Learning Web Design.",
    role: "student",
    credits: 170,
    reputation: 4.7,
    rating: 4.8,
    teachingHours: 22,
    learningHours: 16,
    completedExchanges: 8,
    verificationStatus: "verified",
    skillsOffered: [
      { id: "sk-30", name: "Photography & Lighting", level: "Expert", percentage: 92, category: "Creative", verified: true, endorsements: 20 },
      { id: "sk-31", name: "Adobe Lightroom", level: "Expert", percentage: 95, category: "Creative", verified: true, endorsements: 26 },
      { id: "sk-32", name: "Photoshop Retouching", level: "Expert", percentage: 88, category: "Design", verified: true, endorsements: 19 }
    ],
    skillsWanted: [
      { id: "sk-3", name: "UI/UX", targetLevel: "Intermediate", goal: "Photography portfolio client gallery UX", category: "Design" },
      { id: "sk-1", name: "React", targetLevel: "Beginner", goal: "Deploy custom photography portfolio site", category: "Technology" }
    ],
    availability: ["Monday & Wednesday Evenings", "Saturday Full Day"],
    exchangePreferences: ["Skill-for-Skill", "Skill Credits", "Paid"]
  }
];

export const ALL_SKILL_CATEGORIES = [
  "All Categories",
  "Technology",
  "Design",
  "Creative",
  "Engineering",
  "Business",
  "Career",
  "Music",
  "Marketing",
  "Languages",
  "Academic",
  "Other"
];

export const SKILL_TAXONOMY = [
  { id: "sk-1", name: "React", category: "Technology", learnersCount: 342, teachersCount: 128, demandIndex: "Very High", trending: true },
  { id: "sk-2", name: "Python", category: "Technology", learnersCount: 480, teachersCount: 210, demandIndex: "Very High", trending: true },
  { id: "sk-3", name: "UI/UX", category: "Design", learnersCount: 390, teachersCount: 145, demandIndex: "Very High", trending: true },
  { id: "sk-4", name: "Godot Engine", category: "Creative", learnersCount: 120, teachersCount: 35, demandIndex: "High", trending: true },
  { id: "sk-5", name: "Blender", category: "Creative", learnersCount: 290, teachersCount: 88, demandIndex: "Very High", trending: true },
  { id: "sk-6", name: "Three.js", category: "Technology", learnersCount: 180, teachersCount: 42, demandIndex: "High", trending: true },
  { id: "sk-7", name: "Video Editing", category: "Creative", learnersCount: 310, teachersCount: 130, demandIndex: "High", trending: false },
  { id: "sk-8", name: "WebGL / GLSL", category: "Technology", learnersCount: 95, teachersCount: 22, demandIndex: "High", trending: true },
  { id: "sk-9", name: "Machine Learning", category: "Technology", learnersCount: 410, teachersCount: 160, demandIndex: "Very High", trending: true },
  { id: "sk-10", name: "Figma Design Systems", category: "Design", learnersCount: 275, teachersCount: 110, demandIndex: "High", trending: false },
  { id: "sk-11", name: "User Research", category: "Design", learnersCount: 140, teachersCount: 50, demandIndex: "Medium", trending: false },
  { id: "sk-12", name: "Framer Motion", category: "Technology", learnersCount: 165, teachersCount: 48, demandIndex: "High", trending: true },
  { id: "sk-13", name: "DaVinci Resolve", category: "Creative", learnersCount: 195, teachersCount: 65, demandIndex: "High", trending: false },
  { id: "sk-14", name: "Cinematography", category: "Creative", learnersCount: 115, teachersCount: 40, demandIndex: "Medium", trending: false },
  { id: "sk-15", name: "Prompt Engineering & LLMs", category: "Technology", learnersCount: 380, teachersCount: 90, demandIndex: "Extreme", trending: true },
  { id: "sk-16", name: "Public Speaking", category: "Career", learnersCount: 260, teachersCount: 75, demandIndex: "High", trending: false },
  { id: "sk-17", name: "CAD & SolidWorks", category: "Engineering", learnersCount: 220, teachersCount: 82, demandIndex: "High", trending: false },
  { id: "sk-18", name: "3D Printing & Prototyping", category: "Engineering", learnersCount: 170, teachersCount: 54, demandIndex: "Medium", trending: true },
  { id: "sk-19", name: "Ansys FEA Simulation", category: "Engineering", learnersCount: 130, teachersCount: 38, demandIndex: "Medium", trending: false },
  { id: "sk-20", name: "Financial Modeling", category: "Business", learnersCount: 240, teachersCount: 92, demandIndex: "High", trending: false },
  { id: "sk-21", name: "Advanced Excel", category: "Business", learnersCount: 310, teachersCount: 180, demandIndex: "High", trending: false },
  { id: "sk-22", name: "Startup Valuation", category: "Business", learnersCount: 160, teachersCount: 55, demandIndex: "Medium", trending: false },
  { id: "sk-24", name: "Acoustic & Electric Guitar", category: "Music", learnersCount: 190, teachersCount: 70, demandIndex: "Medium", trending: false },
  { id: "sk-25", name: "Music Production (Ableton)", category: "Music", learnersCount: 140, teachersCount: 45, demandIndex: "High", trending: false },
  { id: "sk-27", name: "Content Marketing", category: "Marketing", learnersCount: 215, teachersCount: 90, demandIndex: "Medium", trending: false },
  { id: "sk-28", name: "Case Interview Prep", category: "Career", learnersCount: 280, teachersCount: 85, demandIndex: "High", trending: false },
  { id: "sk-30", name: "Photography & Lighting", category: "Creative", learnersCount: 210, teachersCount: 95, demandIndex: "Medium", trending: false },
  { id: "sk-31", name: "Adobe Lightroom", category: "Creative", learnersCount: 180, teachersCount: 85, demandIndex: "Medium", trending: false }
];

export const INITIAL_EXCHANGES = [
  {
    id: "exch-101",
    partnerId: "user-2",
    partnerName: "Aarav Sharma",
    partnerAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80",
    partnerCollege: "DTU",
    skillOffered: "Python & FastAPI Backend",
    skillWanted: "Blender 3D Modeling & Shader Nodes",
    type: "Skill-for-Skill",
    status: "In Progress", // Requested, Accepted, Scheduled, In Progress, Completed, Reviewed
    scheduledDate: "Today, 6:30 PM",
    duration: "60 mins",
    mode: "Online (Google Meet / WebRTC Room)",
    credits: 0,
    notes: "Session 2 of 3: We will rig the character model in Blender and then configure Python API routes for model uploads.",
    messagesCount: 14,
    createdAt: "2 days ago"
  },
  {
    id: "exch-102",
    partnerId: "user-3",
    partnerName: "Riya Sen",
    partnerAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80",
    partnerCollege: "NID Ahmedabad",
    skillOffered: "React Interactive Components",
    skillWanted: "Figma Design Systems & Variables",
    type: "Skill-for-Skill",
    status: "Scheduled",
    scheduledDate: "Tomorrow, 5:00 PM",
    duration: "90 mins",
    mode: "Online",
    credits: 0,
    notes: "Reviewing token systems in Figma and translating them into Tailwind CSS theme configurations.",
    messagesCount: 8,
    createdAt: "Yesterday"
  },
  {
    id: "exch-103",
    partnerId: "user-4",
    partnerName: "Dev Patel",
    partnerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    partnerCollege: "St. Xavier's",
    skillOffered: "Godot 2D Physics Systems",
    skillWanted: "DaVinci Resolve Color Grading",
    type: "Skill-for-Skill",
    status: "Completed",
    scheduledDate: "Aug 14, 2026",
    duration: "60 mins",
    mode: "Online",
    credits: 10,
    ratingGiven: 5,
    ratingReceived: 5,
    review: "Aryan explained Godot tilemaps and physics collisions with extreme clarity! Built my first mini game level in under an hour.",
    createdAt: "4 days ago"
  },
  {
    id: "exch-104",
    partnerId: "user-5",
    partnerName: "Ananya Iyer",
    partnerAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80",
    partnerCollege: "IIIT Hyderabad",
    skillOffered: "UI/UX Dashboard Architecture",
    skillWanted: "LangChain Agent Workflows",
    type: "Skill Credits",
    status: "Requested",
    scheduledDate: "Pending Scheduling",
    duration: "60 mins",
    mode: "Online",
    credits: 10,
    notes: "Requested an exchange to build a clean UI interface for Ananya's multi-agent research demo.",
    messagesCount: 2,
    createdAt: "3 hours ago"
  }
];

export const INITIAL_TRANSACTIONS = [
  { id: "tx-1", title: "Mentoring session: Python & FastAPI with Dev Patel", type: "earned", amount: 10, balanceAfter: 248, date: "Aug 15, 2026", category: "Teaching" },
  { id: "tx-2", title: "Learning session: Blender Character Rigging with Aarav", type: "spent", amount: 10, balanceAfter: 238, date: "Aug 14, 2026", category: "Learning" },
  { id: "tx-3", title: "Completed Skill-for-Skill exchange with Riya Sen", type: "earned", amount: 10, balanceAfter: 248, date: "Aug 12, 2026", category: "Exchange Bonus" },
  { id: "tx-4", title: "Campus Community Workshop: Modern React 19 Patterns", type: "earned", amount: 30, balanceAfter: 238, date: "Aug 09, 2026", category: "Workshop" },
  { id: "tx-5", title: "Verified Skill Assessment Bonus (React & UI/UX)", type: "earned", amount: 20, balanceAfter: 208, date: "Aug 05, 2026", category: "System Reward" },
  { id: "tx-6", title: "1-on-1 Portfolio Feedback from Tanvi Shah", type: "spent", amount: 15, balanceAfter: 188, date: "Aug 01, 2026", category: "Learning" }
];

export const INITIAL_COMMUNITIES = [
  {
    id: "circ-1",
    name: "Web & Creative Dev Circle",
    category: "Technology",
    description: "Creative frontend, Three.js shaders, WebGL, animations, and modern React architectures.",
    membersCount: 218,
    skills: ["React", "Three.js", "WebGL", "Framer Motion", "TailwindCSS"],
    moderator: "Aryan Gour (IIT Delhi)",
    bannerColor: "bg-coral-500",
    recentPosts: 24,
    studyJamsCount: 4
  },
  {
    id: "circ-2",
    name: "AI & Machine Learning Guild",
    category: "Technology",
    description: "LLMs, fine-tuning, RAG pipelines, PyTorch computer vision, and Kaggle team sprints.",
    membersCount: 345,
    skills: ["Python", "PyTorch", "LangChain", "Prompt Engineering", "NLP"],
    moderator: "Ananya Iyer (IIIT Hyderabad)",
    bannerColor: "bg-charcoal-900",
    recentPosts: 38,
    studyJamsCount: 6
  },
  {
    id: "circ-3",
    name: "UI/UX & Product Design Collective",
    category: "Design",
    description: "Design systems, Figma tokens, heuristic teardowns, micro-interactions, and portfolio reviews.",
    membersCount: 290,
    skills: ["UI/UX", "Figma", "Design Systems", "User Research", "Wireframing"],
    moderator: "Riya Sen (NID Ahmedabad)",
    bannerColor: "bg-sun-500",
    recentPosts: 31,
    studyJamsCount: 5
  },
  {
    id: "circ-4",
    name: "3D Art & Game Development",
    category: "Creative",
    description: "Blender geometry nodes, character sculpting, Godot 4, Unity mechanics, and indie game jams.",
    membersCount: 184,
    skills: ["Blender", "Godot Engine", "Unity", "3D Modelling", "Texturing"],
    moderator: "Aarav Sharma (DTU)",
    bannerColor: "bg-olive-500",
    recentPosts: 19,
    studyJamsCount: 3
  },
  {
    id: "circ-5",
    name: "Public Speaking & Case Competitions",
    category: "Career",
    description: "TEDx speech coaching, debate sparring, consulting case prep, and venture pitching.",
    membersCount: 162,
    skills: ["Public Speaking", "Case Interview Prep", "Storytelling", "Pitching"],
    moderator: "Tanvi Shah (BITS Pilani)",
    bannerColor: "bg-coral-600",
    recentPosts: 15,
    studyJamsCount: 3
  }
];

export const INITIAL_SERVICES = [
  {
    id: "srv-1",
    creatorId: "user-3",
    creatorName: "Riya Sen",
    creatorAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80",
    creatorCollege: "NID Ahmedabad",
    title: "I'll design a high-converting student portfolio in Figma",
    description: "Complete 3-page custom responsive portfolio in Figma with design system tokens and interactive prototype ready for development.",
    category: "Design",
    price: 499,
    deliveryTime: "2 Days",
    rating: 5.0,
    reviewsCount: 14,
    skills: ["UI/UX", "Figma", "Design Systems"],
    completedOrders: 18
  },
  {
    id: "srv-2",
    creatorId: "user-aryan-1",
    creatorName: "Aryan Gour",
    creatorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
    creatorCollege: "IIT Delhi",
    title: "1-on-1 Full Stack React & Tailwind mentoring (3 interactive sessions)",
    description: "Deep dive from zero to live deployment. Learn component composition, custom hooks, API integration, and smooth motion design.",
    category: "Technology",
    price: 799,
    deliveryTime: "3 Sessions (1 hr each)",
    rating: 4.9,
    reviewsCount: 22,
    skills: ["React", "TailwindCSS", "JavaScript"],
    completedOrders: 27
  },
  {
    id: "srv-3",
    creatorId: "user-4",
    creatorName: "Dev Patel",
    creatorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    creatorCollege: "St. Xavier's",
    title: "Cinematic College Event / Hackathon Reel & Teaser Video Edit",
    description: "Dynamic 45-60s teaser with custom sound design, color grading, beat synching, and animated typography in DaVinci Resolve.",
    category: "Creative",
    price: 999,
    deliveryTime: "3 Days",
    rating: 4.8,
    reviewsCount: 16,
    skills: ["Video Editing", "DaVinci Resolve", "Sound Design"],
    completedOrders: 21
  },
  {
    id: "srv-4",
    creatorId: "user-7",
    creatorName: "Meera Nair",
    creatorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80",
    creatorCollege: "SRCC",
    title: "Startup Pitch Deck Financial Projections & 3-Statement Model",
    description: "Clean investor-ready Excel financial model with revenue drivers, unit economics, runway projections, and dynamic charts.",
    category: "Business",
    price: 849,
    deliveryTime: "2 Days",
    rating: 4.9,
    reviewsCount: 11,
    skills: ["Financial Modeling", "Advanced Excel", "Startup Valuation"],
    completedOrders: 15
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: "notif-1",
    title: "Aarav Sharma scheduled an exchange",
    message: "Python & FastAPI ↔ Blender 3D session is confirmed for today at 6:30 PM.",
    time: "15 mins ago",
    read: false,
    type: "exchange",
    link: "/exchanges"
  },
  {
    id: "notif-2",
    title: "You earned 10 Skill Credits",
    message: "Your teaching session on Godot 2D Physics was marked completed by Dev Patel.",
    time: "2 hours ago",
    read: false,
    type: "credit",
    link: "/credits"
  },
  {
    id: "notif-3",
    title: "New 94% AI Match Found!",
    message: "Riya Sen from NID wants to learn React and teaches Figma Design Systems.",
    time: "5 hours ago",
    read: true,
    type: "match",
    link: "/matches"
  },
  {
    id: "notif-4",
    title: "Skill Passport Verified",
    message: "Your React proficiency badge was verified by campus peer consensus.",
    time: "1 day ago",
    read: true,
    type: "passport",
    link: "/passport"
  }
];
