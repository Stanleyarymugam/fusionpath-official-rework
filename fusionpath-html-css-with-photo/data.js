// FusionPath — content data (edit values here to update the site)

const internshipTracks = [
  { title: "AI Web Development", description: "Build AI-integrated web products from prompt to production.", duration: "4 weeks" },
  { title: "AI App Development", description: "Ship mobile apps powered by real AI features, not gimmicks.", duration: "4 weeks" },
  { title: "AI Automation", description: "Design workflows and agents that remove repetitive work.", duration: "3 weeks" },
  { title: "Full Stack Development", description: "Frontend to backend to deployment — one connected skillset.", duration: "6 weeks" },
  { title: "React Development", description: "Component architecture, state, and performance in React.", duration: "4 weeks" },
  { title: "Python", description: "Core Python through to real scripting and API projects.", duration: "4 weeks" },
  { title: "Data Science", description: "From raw data to models that answer real questions.", duration: "6 weeks" },
  { title: "Cloud Computing", description: "Deploy and scale applications on modern cloud platforms.", duration: "4 weeks" },
  { title: "Cyber Security", description: "Think like an attacker to build like a defender.", duration: "5 weeks" },
  { title: "UI / UX", description: "Research, wireframe, and design interfaces people enjoy using.", duration: "4 weeks" },
  { title: "Digital Marketing", description: "Campaigns, ads, and analytics for real client accounts.", duration: "4 weeks" },
  { title: "Video Editing", description: "Story-first editing for social, brand, and product content.", duration: "3 weeks" },
  { title: "Photo Editing", description: "Retouching and compositing to a professional finish.", duration: "3 weeks" },
];

const workshopSteps = [
  { label: "Registration", description: "Reserve a seat for your college cohort." },
  { label: "Workshop", description: "Live, on-campus sessions with industry experts." },
  { label: "Mini Project", description: "Apply the fundamentals to a small build." },
  { label: "Major Project", description: "Ship something that belongs on a resume." },
  { label: "Certificate", description: "Verified proof of what you built." },
  { label: "Placement Support", description: "Guidance and referrals into real roles." },
];

const marketingPlans = [
  { name: "Starter", price: "10,999", tagline: "For businesses posting their first campaign.", featured: false,
    features: ["Social media management", "2 ad campaigns / month", "Monthly analytics report", "Basic brand guidelines"] },
  { name: "Growth", price: "15,999", tagline: "For teams ready to scale what's working.", featured: true, badge: "Pro",
    features: ["Everything in Starter", "5 ad campaigns / month", "Bi-weekly analytics report", "Full brand identity kit", "Dedicated strategist"] },
  { name: "Pro", price: "21,999", tagline: "For businesses that need a full growth engine.", featured: false,
    features: ["Everything in Growth", "Unlimited ad campaigns", "Weekly analytics + strategy calls", "Conversion-rate optimisation", "Priority support"] },
];

const portfolioProjects = [
  { title: "RetailFlow Website", category: "Website", description: "A conversion-focused storefront rebuild for a regional retail chain." },
  { title: "CampusConnect App", category: "Mobile App", description: "A mobile app connecting college students with local internships." },
  { title: "OpsView Dashboard", category: "Dashboard", description: "A real-time operations dashboard for a logistics business." },
  { title: "TextileERP", category: "ERP", description: "An ERP system built for Tiruppur's textile manufacturing workflows." },
  { title: "LeadBridge CRM", category: "CRM", description: "A lightweight CRM for small sales teams to track every lead." },
  { title: "SkillMatch AI", category: "AI Project", description: "An AI project that matches student skills to internship tracks." },
];

const techStack = ["React", "Next.js", "TypeScript", "Tailwind", "Node.js", "Express", "MongoDB", "Firebase", "Flutter", "Python", "OpenAI", "Git", "Docker", "Figma"];

const testimonials = [
  { name: "Priya Ramesh", role: "Student", quote: "The internship gave me a live project I could actually talk about in interviews — not just a certificate." },
  { name: "Dr. Karthik Subramaniam", role: "Faculty", quote: "FusionPath's campus workshop was the most hands-on session our students have had all year." },
  { name: "Meena Textiles", role: "Business Client", quote: "Our new website and ad campaigns from FusionPath brought in more enquiries in a month than the previous two combined." },
  { name: "Arun Vignesh", role: "Student", quote: "I went from knowing basic Python to shipping a full-stack app in six weeks, with mentors who actually reviewed my code." },
  { name: "Bright Future College", role: "Faculty", quote: "Every student left the workshop with a working mini project. That's rare for a single-day session." },
];

const faqs = [
  { question: "Who can apply for the paid internship program?", answer: "Any student or recent graduate interested in tech, design, or marketing can apply. No prior professional experience is required — we start from your current skill level." },
  { question: "How much does the internship cost?", answer: "Programs start at ₹1,800 depending on the track and duration. Every track includes a certificate and a live project regardless of price." },
  { question: "Is the internship online or offline?", answer: "Both. Most tracks run online with live mentorship, and we also run offline, on-campus workshops for partner colleges." },
  { question: "Do I get a certificate and placement support?", answer: "Yes. Every internship track includes a verified certificate, a live project for your portfolio, and placement support once you complete the program." },
  { question: "How can my college host a FusionPath workshop?", answer: "Reach out through the contact form or WhatsApp. We'll walk your placement cell through the format, timeline, and outcomes for your students." },
  { question: "What does the Digital Marketing service include?", answer: "Social media management, paid ad campaigns, branding, and analytics reporting — scoped to the Starter, Growth, or Pro plan that fits your business." },
];
