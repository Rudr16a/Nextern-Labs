import { AnimatedSection } from "@/components/ui/animated-section";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const resourceCategories = [
  {
    title: "Handwritten Notes",
    description: "Comprehensive notes covering core concepts.",
    resources: [
      { name: "Data Structures & Algorithms", desc: "Complete guide to DSA in C++ & Java" },
      { name: "Operating Systems", desc: "OS concepts for interviews" },
      { name: "Computer Networks", desc: "Detailed notes on networking" }
    ]
  },
  {
    title: "Learning Roadmaps",
    description: "Step-by-step guides to master domains.",
    resources: [
      { name: "Full Stack Web Developer", desc: "MERN stack complete roadmap" },
      { name: "Data Scientist", desc: "Python, Math, and ML roadmap" },
      { name: "Cyber Security Analyst", desc: "Path to ethical hacking" }
    ]
  },
  {
    title: "Interview Preparation",
    description: "Ace your technical interviews.",
    resources: [
      { name: "Top 100 HR Questions", desc: "Common behavioral questions" },
      { name: "System Design Basics", desc: "Introduction to scalable systems" },
      { name: "SQL Cheat Sheet", desc: "Most asked SQL queries" }
    ]
  },
  {
    title: "Resume Tips",
    description: "Build a resume that gets shortlisted.",
    resources: [
      { name: "ATS Friendly Templates", desc: "Word and Docs formats" },
      { name: "Action Verbs Guide", desc: "Power words for bullet points" },
      { name: "Project Description Tips", desc: "How to explain your work" }
    ]
  },
  {
    title: "Project References",
    description: "Ideas and guides for your portfolio.",
    resources: [
      { name: "React Capstone Ideas", desc: "5 advanced project ideas" },
      { name: "Machine Learning Datasets", desc: "Where to find clean data" }
    ]
  },
  {
    title: "Industry Resources",
    description: "Stay updated with tech trends.",
    resources: [
      { name: "Tech Blogs to Follow", desc: "Curated list of engineering blogs" },
      { name: "Open Source Contribution Guide", desc: "How to make your first PR" }
    ]
  }
];

export default function Resources() {
  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">Learning Resources</h1>
          <p className="text-lg text-muted-foreground">
            Curated materials, roadmaps, and guides to accelerate your learning journey.
          </p>
        </AnimatedSection>

        <div className="space-y-16">
          {resourceCategories.map((category, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.1}>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">{category.title}</h2>
                <p className="text-muted-foreground">{category.description}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.resources.map((res, rIdx) => (
                  <Card key={rIdx} className="bg-card/30 border-white/5 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 group">
                    <CardHeader>
                      <CardTitle className="text-lg text-white group-hover:text-primary transition-colors">{res.name}</CardTitle>
                      <CardDescription className="text-muted-foreground">{res.desc}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button variant="outline" className="w-full bg-white/5 border-white/10 hover:bg-white/10 hover:text-white group-hover:border-primary/30">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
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
