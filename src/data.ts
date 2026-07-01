export const projectsData = [
  {
    id: 1,
    title: "Neural Analytics Dashboard",
    description: "High-performance data visualization platform handling millions of data points via WebSockets.",
    stack: ["NestJS", "React", "MongoDB", "Tailwind"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "CryptoWallet Engine",
    description: "Secure, low-latency microservice for cryptocurrency transactions and portfolio tracking.",
    stack: ["Node.js", "Express", "PostgreSQL", "Redis"],
    image: "https://images.unsplash.com/photo-1621504450181-5d356f61d307?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "IoT Home Bridge",
    description: "Real-time communication bridge for smart home devices with event-driven architecture.",
    stack: ["TypeScript", "NestJS", "MQTT", "Docker"],
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=800&auto=format&fit=crop"
  }
];

export const experienceData = [
  {
    id: 1,
    role: "Senior Backend Engineer",
    company: "TechNova Solutions",
    date: "2021 - Present",
    description: "Led the migration from monolithic architecture to NestJS microservices. Improved API response time by 40%. Mentored junior developers and established CI/CD pipelines using GitHub Actions.",
    color: "primary"
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "Creative Digital Agency",
    date: "2018 - 2021",
    description: "Developed full-stack web applications for enterprise clients using React, Node.js, and MongoDB. Implemented secure payment gateways and managed CMS platforms.",
    color: "secondary"
  },
  {
    id: 3,
    role: "Frontend Intern > Junior Dev",
    company: "Startup Inc",
    date: "2016 - 2018",
    description: "Started as an intern building UI components. Promoted to Junior Developer, working on Vue.js based internal tools and REST API integration.",
    color: "base-300"
  }
];

export const certificationsData = [
  { name: "AWS Certified Solutions Architect", org: "Amazon Web Services", date: "Oct 2023" },
  { name: "MongoDB Node.js Developer Path", org: "MongoDB University", date: "Jan 2022" },
  { name: "Advanced React Patterns", org: "Frontend Masters", date: "Mar 2021" },
  { name: "Kubernetes for Developers", org: "Linux Foundation", date: "Nov 2020" }
];

export const caseStudiesData = [
  {
    title: "Scaling FinTech to 1M Users",
    description: "How we migrated a legacy monolithic application to a highly scalable NestJS microservices architecture, reducing cloud costs by 30% and improving response times by 40%.",
    tags: ["Microservices", "Migration", "NestJS", "AWS"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop",
    date: "May 2023"
  },
  {
    title: "Real-time IoT Telemetry",
    description: "Designing an event-driven architecture to process over 10,000 messages per second from distributed IoT devices using Kafka, Redis, and Node.js.",
    tags: ["Event-driven", "Kafka", "Data Pipeline", "Node.js"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
    date: "Nov 2022"
  }
];

export const industriesData = [
  { name: "Financial Technology", desc: "Building secure, compliant banking solutions, e-wallets, and trading platforms with complex transactional integrity.", icon: "💰" },
  { name: "Healthcare IT", desc: "Developing HIPAA-compliant data pipelines, patient portals, and robust API endpoints for EMR integration.", icon: "🏥" },
  { name: "E-Commerce", desc: "Architecting high-availability checkout flows, inventory management systems, and scalable payment processing.", icon: "🛒" },
  { name: "Logistics & IoT", desc: "Creating real-time tracking solutions, predictive maintenance algorithms, and dispatch optimization.", icon: "🚚" }
];

export const testimonialsData = [
  { name: "Sarah Jenkins", role: "CTO, FinTech Innovations", rating: 5, feedback: "John fundamentally transformed our backend infrastructure. His deep knowledge of Node.js and systems architecture helped us survive our biggest traffic spike during Black Friday." },
  { name: "Mark Davidson", role: "Lead Engineer, HealthTech Corp", rating: 5, feedback: "An absolute professional. Not only did John deliver clean, maintainable code on time, but he also mentored our junior devs on the nuances of TypeScript and NestJS." },
  { name: "Elena Rostova", role: "Product Manager, StartupX", rating: 5, feedback: "Working with John is a breeze. He explains complex technical tradeoffs in a way that non-technical stakeholders can understand, making project planning incredibly smooth." },
  { name: "David Chen", role: "Founder, LogiTracker", rating: 5, feedback: "We hired John to redesign our IoT ingestion API, and the results speak for themselves. Latency dropped to single milliseconds, and our server bills were cut in half." }
];
