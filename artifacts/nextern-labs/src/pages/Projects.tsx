import { AnimatedSection } from "@/components/ui/animated-section";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    category: "Beginner",
    items: [
      { title: "Personal Portfolio Website", desc: "A responsive portfolio using HTML, CSS, and basic JavaScript to showcase projects.", skills: ["HTML", "CSS", "JS"], difficulty: "Beginner" },
      { title: "To-Do Application", desc: "A task management app with local storage persistence.", skills: ["React", "CSS"], difficulty: "Beginner" },
      { title: "Weather Dashboard", desc: "Fetches and displays real-time weather data from a public API.", skills: ["JavaScript", "API"], difficulty: "Beginner" },
      { title: "Expense Tracker", desc: "Tracks daily expenses and visualizes spending patterns.", skills: ["Python", "Pandas"], difficulty: "Beginner" }
    ]
  },
  {
    category: "Intermediate",
    items: [
      { title: "E-Commerce Storefront", desc: "A fully functional e-commerce UI with a shopping cart and product filtering.", skills: ["React", "Redux", "Tailwind"], difficulty: "Intermediate" },
      { title: "Blog REST API", desc: "A backend service for a blogging platform with authentication and CRUD operations.", skills: ["Node.js", "Express", "MongoDB"], difficulty: "Intermediate" },
      { title: "Movie Recommendation System", desc: "Suggests movies based on user preferences using content-based filtering.", skills: ["Python", "Scikit-Learn"], difficulty: "Intermediate" },
      { title: "Chat Application", desc: "Real-time messaging app using WebSockets.", skills: ["React", "Socket.io", "Node.js"], difficulty: "Intermediate" }
    ]
  },
  {
    category: "Advanced",
    items: [
      { title: "Full-Stack Project Management Tool", desc: "A comprehensive tool like Jira with kanban boards, role-based access, and real-time updates.", skills: ["Next.js", "PostgreSQL", "Prisma"], difficulty: "Advanced" },
      { title: "AI Image Generator Interface", desc: "Integrates with an AI model API to generate and save images from prompts.", skills: ["React", "OpenAI API", "Tailwind"], difficulty: "Advanced" },
      { title: "Microservices Deployment", desc: "Deploying a multi-container application using Docker and Kubernetes.", skills: ["Docker", "Kubernetes", "AWS"], difficulty: "Advanced" },
      { title: "Credit Card Fraud Detection", desc: "A machine learning pipeline that trains and deploys a model to detect fraudulent transactions.", skills: ["Python", "TensorFlow", "FastAPI"], difficulty: "Advanced" }
    ]
  }
];

export default function Projects() {
  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">Project Showcase</h1>
          <p className="text-lg text-muted-foreground">
            Explore the kind of industry-relevant projects you'll be building during your internship.
          </p>
        </AnimatedSection>

        <div className="space-y-16">
          {projects.map((cat, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.1}>
              <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-2 inline-block">{cat.category} Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cat.items.map((proj, pIdx) => (
                  <Card key={pIdx} className="bg-card/30 border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] group relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <CardTitle className="text-xl text-white group-hover:text-primary transition-colors">{proj.title}</CardTitle>
                        <Badge variant="outline" className="bg-white/5 text-xs text-muted-foreground border-white/10">
                          {proj.difficulty}
                        </Badge>
                      </div>
                      <CardDescription className="text-muted-foreground text-sm leading-relaxed">
                        {proj.desc}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {proj.skills.map((skill, sIdx) => (
                          <span key={sIdx} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md font-medium border border-primary/20">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
}
