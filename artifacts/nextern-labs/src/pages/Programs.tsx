import { AnimatedSection } from "@/components/ui/animated-section";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, MonitorPlay, Briefcase, Code, Target } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

const techDomains = [
  { 
    title: "Web Development", 
    desc: "Build responsive websites using modern web standards.", 
    skills: ["HTML5", "CSS3", "JavaScript", "Bootstrap"], 
    dur: "4 Weeks",
    outcomes: "Master core web technologies and responsive design principles.",
    projects: "Personal Portfolio, Landing Pages, Weather Dashboard"
  },
  { 
    title: "Frontend Development", 
    desc: "Create interactive user interfaces with React.", 
    skills: ["React", "Tailwind CSS", "Redux", "API Integration"], 
    dur: "6 Weeks",
    outcomes: "Build complex, state-driven single-page applications.",
    projects: "E-Commerce UI, Task Manager, Streaming App Clone"
  },
  { 
    title: "Backend Development", 
    desc: "Build scalable APIs and server-side logic.", 
    skills: ["Node.js", "Express", "MongoDB", "REST APIs"], 
    dur: "6 Weeks",
    outcomes: "Design secure, robust database architectures and API services.",
    projects: "Blog API, Auth System, Inventory Management API"
  },
  { 
    title: "Full Stack Development", 
    desc: "End-to-end application development.", 
    skills: ["MERN Stack", "Next.js", "PostgreSQL", "Prisma"], 
    dur: "8 Weeks",
    outcomes: "Deploy full-fledged production-ready web applications.",
    projects: "Social Media Clone, Job Board Platform"
  },
  { 
    title: "Python Programming", 
    desc: "Master Python for scripting and application building.", 
    skills: ["Python", "Django", "Automation", "Data Structures"], 
    dur: "4 Weeks",
    outcomes: "Write efficient Python code for automation and backend logic.",
    projects: "Web Scraper, Chatbot, Expense Tracker API"
  },
  { 
    title: "Java Programming", 
    desc: "Enterprise-grade application development.", 
    skills: ["Java", "Spring Boot", "OOP", "Hibernate"], 
    dur: "6 Weeks",
    outcomes: "Develop scalable, enterprise-level backend systems.",
    projects: "Banking System, Library Management System"
  },
  { 
    title: "Artificial Intelligence", 
    desc: "Implement AI models and natural language processing.", 
    skills: ["Python", "TensorFlow", "NLP", "OpenCV"], 
    dur: "8 Weeks",
    outcomes: "Create intelligent systems capable of perception and language understanding.",
    projects: "Face Recognition System, Sentiment Analyzer"
  },
  { 
    title: "Machine Learning", 
    desc: "Train and deploy predictive models.", 
    skills: ["Scikit-Learn", "Pandas", "Math", "Model Tuning"], 
    dur: "8 Weeks",
    outcomes: "Build predictive models and extract patterns from structured data.",
    projects: "House Price Predictor, Spam Detection System"
  },
  { 
    title: "Data Science", 
    desc: "Extract insights from complex datasets.", 
    skills: ["Data Analysis", "Visualization", "SQL", "Statistics"], 
    dur: "6 Weeks",
    outcomes: "Clean, analyze, and visualize data to drive business decisions.",
    projects: "Sales Dashboard, Customer Churn Analysis"
  },
  { 
    title: "Cyber Security", 
    desc: "Protect systems and networks from threats.", 
    skills: ["Network Security", "Ethical Hacking", "Cryptography", "Linux"], 
    dur: "6 Weeks",
    outcomes: "Identify vulnerabilities and implement defensive security measures.",
    projects: "Network Scanner, Vulnerability Assessment Report"
  },
  { 
    title: "Cloud Computing", 
    desc: "Deploy and manage applications on the cloud.", 
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD"], 
    dur: "6 Weeks",
    outcomes: "Architect and deploy scalable infrastructure on public clouds.",
    projects: "Microservices Deployment, Automated CI/CD Pipeline"
  },
  { 
    title: "UI/UX Design", 
    desc: "Design beautiful and functional user experiences.", 
    skills: ["Figma", "Wireframing", "Prototyping", "User Research"], 
    dur: "4 Weeks",
    outcomes: "Create intuitive, user-centered digital product designs.",
    projects: "Mobile App Mockup, Website Redesign Prototype"
  }
];

const nonTechDomains = [
  {
    title: "Digital Marketing",
    desc: "Learn to grow brands online through data-driven marketing strategies.",
    skills: ["SEO", "Google Analytics", "Email Marketing", "Content Strategy"],
    dur: "4 Weeks",
    outcomes: "Plan and execute digital campaigns across search, email, and social channels.",
    projects: "SEO Audit Report, Email Campaign, Google Ads Plan"
  },
  {
    title: "Social Media Management",
    desc: "Build and manage brand presence across social platforms.",
    skills: ["Content Calendar", "Instagram", "LinkedIn", "Analytics"],
    dur: "4 Weeks",
    outcomes: "Create, schedule, and analyse social content to grow an audience.",
    projects: "30-Day Content Calendar, Brand Page Audit, Engagement Report"
  },
  {
    title: "Content Writing",
    desc: "Master the craft of writing for blogs, brands, and the web.",
    skills: ["Copywriting", "SEO Writing", "Blog Writing", "Proofreading"],
    dur: "4 Weeks",
    outcomes: "Produce compelling, SEO-optimized content for real audiences.",
    projects: "Company Blog Series, Product Descriptions, Newsletter Copy"
  },
  {
    title: "Graphic Design",
    desc: "Create visually striking designs for brands and digital media.",
    skills: ["Canva", "Adobe Photoshop", "Typography", "Color Theory"],
    dur: "4 Weeks",
    outcomes: "Design professional marketing materials, logos, and social media assets.",
    projects: "Brand Identity Kit, Social Media Templates, Event Poster"
  },
  {
    title: "Business Development",
    desc: "Learn the fundamentals of sales, client handling, and market research.",
    skills: ["Market Research", "Sales Basics", "CRM Tools", "Pitching"],
    dur: "4 Weeks",
    outcomes: "Identify growth opportunities and communicate value propositions effectively.",
    projects: "Market Research Report, Sales Pitch Deck, Lead Generation Plan"
  },
  {
    title: "Human Resources (HR)",
    desc: "Understand recruitment, employee relations, and HR operations.",
    skills: ["Recruitment", "HR Policies", "Onboarding", "Payroll Basics"],
    dur: "4 Weeks",
    outcomes: "Manage end-to-end hiring processes and basic HR administration.",
    projects: "Job Description Templates, Onboarding Checklist, HR Policy Document"
  },
  {
    title: "Finance & Accounting",
    desc: "Build practical finance skills for business and personal growth.",
    skills: ["MS Excel", "Tally", "Financial Statements", "Budgeting"],
    dur: "4 Weeks",
    outcomes: "Read financial statements, prepare budgets, and manage basic accounting.",
    projects: "Monthly Budget Tracker, Income Statement Analysis, Expense Report"
  },
  {
    title: "Event Management",
    desc: "Plan, organise, and execute professional events end-to-end.",
    skills: ["Event Planning", "Vendor Management", "Promotion", "Coordination"],
    dur: "4 Weeks",
    outcomes: "Design complete event plans with budgets, timelines, and promotion strategies.",
    projects: "College Fest Plan, Corporate Event Proposal, Post-Event Report"
  }
];

type Domain = typeof techDomains[number];

function DomainCard({ domain, idx, isTech }: { domain: Domain; idx: number; isTech: boolean }) {
  return (
    <AnimatedSection key={idx} delay={idx * 0.05}>
      <Card className="bg-card/30 border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] flex flex-col h-full group relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity duration-500 group-hover:scale-110 transform pointer-events-none">
          {isTech ? <MonitorPlay className="w-24 h-24 text-primary" /> : <Briefcase className="w-24 h-24 text-primary" />}
        </div>
        <CardHeader>
          <div className="flex justify-between items-start mb-2">
            <CardTitle className="text-xl text-white group-hover:text-primary transition-colors">{domain.title}</CardTitle>
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 whitespace-nowrap">
              {domain.dur}
            </Badge>
          </div>
          <CardDescription className="text-muted-foreground text-base">{domain.desc}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 space-y-6">
          <div className="space-y-3">
            <div className="flex gap-3 text-sm">
              <Target className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white block mb-1">Learning Outcomes</span>
                <span className="text-muted-foreground">{domain.outcomes}</span>
              </div>
            </div>
            <div className="flex gap-3 text-sm">
              <Code className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white block mb-1">Projects Included</span>
                <span className="text-muted-foreground">{domain.projects}</span>
              </div>
            </div>
            <div className="flex gap-3 text-sm">
              <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
              <span className="font-semibold text-white">Certificate Included</span>
            </div>
          </div>
          <div>
            <p className="text-sm text-white mb-3 font-semibold">Skills Covered</p>
            <div className="flex flex-wrap gap-2">
              {domain.skills.map((skill, sIdx) => (
                <Badge key={sIdx} variant="secondary" className="bg-white/5 text-muted-foreground border-white/10 font-medium hover:bg-white/10 hover:text-white transition-colors">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
        <CardFooter className="pt-6 border-t border-white/5 mt-auto">
          <Button asChild className="w-full bg-white/5 hover:bg-primary hover:text-white border border-white/10 group-hover:border-primary transition-all shadow-none group-hover:shadow-[0_0_15px_rgba(139,92,246,0.3)]">
            <Link href="/apply">Apply for this Program</Link>
          </Button>
        </CardFooter>
      </Card>
    </AnimatedSection>
  );
}

export default function Programs() {
  const [activeTab, setActiveTab] = useState<"tech" | "non-tech">("tech");

  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="text-center mb-12 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">Internship Programs</h1>
          <p className="text-lg text-muted-foreground">
            Structured 4-8 week programs for both technical and non-technical streams. Choose your path and start building real experience.
          </p>
        </AnimatedSection>

        {/* Tab switcher */}
        <AnimatedSection delay={0.1} className="flex justify-center mb-12">
          <div className="inline-flex bg-white/5 border border-white/10 rounded-xl p-1.5 gap-1">
            <button
              data-testid="tab-technical"
              onClick={() => setActiveTab("tech")}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === "tech"
                  ? "bg-primary text-white shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                  : "text-muted-foreground hover:text-white"
              }`}
            >
              Technical Programs
            </button>
            <button
              data-testid="tab-non-technical"
              onClick={() => setActiveTab("non-tech")}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === "non-tech"
                  ? "bg-primary text-white shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                  : "text-muted-foreground hover:text-white"
              }`}
            >
              Non-Technical Programs
            </button>
          </div>
        </AnimatedSection>

        {activeTab === "tech" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {techDomains.map((domain, idx) => (
              <DomainCard key={domain.title} domain={domain} idx={idx} isTech={true} />
            ))}
          </div>
        )}

        {activeTab === "non-tech" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {nonTechDomains.map((domain, idx) => (
              <DomainCard key={domain.title} domain={domain} idx={idx} isTech={false} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
