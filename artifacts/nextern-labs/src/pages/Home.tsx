import { AnimatedSection } from "@/components/ui/animated-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Code2, 
  Terminal, 
  Database, 
  Layers, 
  BrainCircuit, 
  Cpu, 
  LineChart, 
  Palette, 
  ShieldCheck, 
  Cloud,
  FileText,
  Users,
  Award,
  Briefcase,
  BookOpen,
  Laptop,
  CheckCircle2,
  ChevronRight,
  Star,
  Megaphone,
  Share2,
  PenLine,
  Paintbrush,
  Handshake,
  UserCheck,
  DollarSign,
  CalendarDays
} from "lucide-react";

export default function Home() {
  const domains = [
    { title: "Web Development", icon: <Layers className="w-6 h-6" />, tag: "tech" },
    { title: "Frontend Development", icon: <Palette className="w-6 h-6" />, tag: "tech" },
    { title: "Backend Development", icon: <Database className="w-6 h-6" />, tag: "tech" },
    { title: "Full Stack Development", icon: <Code2 className="w-6 h-6" />, tag: "tech" },
    { title: "Python Programming", icon: <Terminal className="w-6 h-6" />, tag: "tech" },
    { title: "Java Programming", icon: <FileText className="w-6 h-6" />, tag: "tech" },
    { title: "Artificial Intelligence", icon: <BrainCircuit className="w-6 h-6" />, tag: "tech" },
    { title: "Machine Learning", icon: <Cpu className="w-6 h-6" />, tag: "tech" },
    { title: "Data Science", icon: <LineChart className="w-6 h-6" />, tag: "tech" },
    { title: "UI/UX Design", icon: <Palette className="w-6 h-6" />, tag: "tech" },
    { title: "Cyber Security", icon: <ShieldCheck className="w-6 h-6" />, tag: "tech" },
    { title: "Cloud Computing", icon: <Cloud className="w-6 h-6" />, tag: "tech" },
    { title: "Digital Marketing", icon: <Megaphone className="w-6 h-6" />, tag: "non-tech" },
    { title: "Social Media Management", icon: <Share2 className="w-6 h-6" />, tag: "non-tech" },
    { title: "Content Writing", icon: <PenLine className="w-6 h-6" />, tag: "non-tech" },
    { title: "Graphic Design", icon: <Paintbrush className="w-6 h-6" />, tag: "non-tech" },
    { title: "Business Development", icon: <Handshake className="w-6 h-6" />, tag: "non-tech" },
    { title: "Human Resources", icon: <UserCheck className="w-6 h-6" />, tag: "non-tech" },
    { title: "Finance & Accounting", icon: <DollarSign className="w-6 h-6" />, tag: "non-tech" },
    { title: "Event Management", icon: <CalendarDays className="w-6 h-6" />, tag: "non-tech" },
  ];

  const benefits = [
    { title: "Internship Certificate", desc: "Verified completion certificate to boost your resume.", icon: <Award className="w-5 h-5 text-primary" /> },
    { title: "Learning Roadmap", desc: "Structured path taking you from basics to advanced.", icon: <BookOpen className="w-5 h-5 text-accent" /> },
    { title: "Curated Notes", desc: "Access to high-quality, handwritten study materials.", icon: <FileText className="w-5 h-5 text-secondary" /> },
    { title: "Guided Projects", desc: "Build real-world applications with step-by-step guidance.", icon: <Laptop className="w-5 h-5 text-primary" /> },
    { title: "Project References", desc: "Codebases and references to help you when stuck.", icon: <Code2 className="w-5 h-5 text-accent" /> },
    { title: "Practical Assignments", desc: "Tasks designed to test and reinforce your knowledge.", icon: <CheckCircle2 className="w-5 h-5 text-secondary" /> },
    { title: "Mentorship Support", desc: "Get your doubts resolved by industry professionals.", icon: <Users className="w-5 h-5 text-primary" /> },
    { title: "Portfolio Development", desc: "Build a strong portfolio to showcase to recruiters.", icon: <Briefcase className="w-5 h-5 text-accent" /> }
  ];

  const testimonials = [
    { name: "Rahul Sharma", college: "VIT Pune", branch: "Computer Science", text: "The Full Stack program was incredibly well-structured. I went from knowing basic HTML to building full MERN applications. The mentorship was top-notch." },
    { name: "Priya Patel", college: "SRM IST", branch: "Information Technology", text: "Nextern Labs helped me land my first real internship. The AI/ML projects I built here were the main talking points in my interview." },
    { name: "Aditya Singh", college: "Manipal Institute", branch: "Data Science", text: "Worth every rupee. The handwritten notes and roadmaps are resources I still refer back to. The certificate definitely added weight to my resume." },
    { name: "Neha Gupta", college: "BITS Pilani", branch: "Software Engineering", text: "I tried learning Web Dev from random videos but kept giving up. The structured approach here kept me accountable and I finally built my portfolio." },
    { name: "Karan Desai", college: "Thapar Institute", branch: "Electronics", text: "Transitioning from core to software was hard, but the Python and Backend program made it smooth. The guided projects bridge the theory-practice gap perfectly." },
    { name: "Ananya Reddy", college: "RV College", branch: "Computer Science", text: "The Cyber Security domain was intense and practical. We didn't just read about vulnerabilities, we actively simulated them. Highly recommended." }
  ];

  const timeline = [
    "Enroll & Access",
    "Get Learning Materials",
    "Complete Training",
    "Build Projects",
    "Industry Exposure",
    "Receive Certificate"
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-16">
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, -30, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] left-[20%] w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px]"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.5, 1],
              x: [0, -60, 0],
              y: [0, 40, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-[40%] right-[10%] w-[400px] h-[400px] rounded-full bg-accent/20 blur-[100px]"
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-primary mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Admissions Open for Next Cohort
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
                Build Real Skills.<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">Gain Industry Exposure.</span><br/>
                Grow Your Career.
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Practical internships, real projects, structured learning paths, and completion certificates designed specifically for college students.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild size="lg" className="w-full sm:w-auto h-14 px-8 text-lg font-semibold bg-primary hover:bg-primary/90 text-white shadow-[0_0_30px_rgba(139,92,246,0.3)]">
                  <Link href="/apply">Apply Now</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg font-semibold bg-white/5 border-white/10 hover:bg-white/10 text-white">
                  <Link href="/programs">Explore Programs</Link>
                </Button>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 pt-10 border-t border-white/10"
            >
              {[
                { label: "Students Planned", value: "500+" },
                { label: "Tech Domains", value: "10+" },
                { label: "Real Projects", value: "Hands-on" },
                { label: "Completion", value: "Certificate" }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Nextern Labs */}
      <section className="py-24 bg-card/20 border-y border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Nextern Labs?</h2>
            <p className="text-muted-foreground text-lg">We bridge the gap between theoretical college education and practical industry requirements.</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Real Project Experience", desc: "Build applications that solve actual problems, not just 'hello world' tutorials.", icon: <Laptop className="w-8 h-8" /> },
              { title: "Structured Learning", desc: "Follow a curated, step-by-step path designed by industry professionals.", icon: <Layers className="w-8 h-8" /> },
              { title: "Curated Notes", desc: "Get access to our premium handwritten notes for core concepts.", icon: <FileText className="w-8 h-8" /> },
              { title: "Mentorship Support", desc: "Never stay stuck. Get guidance when you face technical roadblocks.", icon: <Users className="w-8 h-8" /> },
              { title: "Certificate of Completion", desc: "A verified certificate to prove your skills to future employers.", icon: <Award className="w-8 h-8" /> },
              { title: "Career Readiness", desc: "Develop the practical skills companies actually test for in interviews.", icon: <Briefcase className="w-8 h-8" /> }
            ].map((feature, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <Card className="bg-card/30 border-white/5 h-full hover:bg-card/50 hover:border-primary/30 transition-all duration-300">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl text-white">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.desc}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* What You Receive */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Everything You Need to Succeed</h2>
            <p className="text-muted-foreground text-lg">For a single fee of Rs 2000, you get an end-to-end learning and internship experience.</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {benefits.map((benefit, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div className="bg-card/30 border border-white/5 rounded-xl p-6 flex flex-col h-full hover:-translate-y-1 transition-transform">
                  <div className="mb-4 bg-white/5 w-10 h-10 rounded-full flex items-center justify-center">
                    {benefit.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Domains */}
      <section className="py-24 bg-card/20 border-y border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Domains We Cover</h2>
              <p className="text-muted-foreground text-lg">Choose from our specialized tracks tailored to current industry demands.</p>
            </div>
            <Button asChild variant="outline" className="shrink-0 bg-white/5 border-white/10 hover:bg-white/10 text-white">
              <Link href="/programs">View Full Details <ChevronRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {domains.map((domain, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <Link href="/programs">
                  <div className="group bg-card/30 border border-white/5 rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-card/80 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.1)] h-40">
                    <div className="text-muted-foreground group-hover:text-primary transition-colors mb-4 transform group-hover:scale-110 duration-300">
                      {domain.icon}
                    </div>
                    <h3 className="font-semibold text-white group-hover:text-primary transition-colors text-sm md:text-base">{domain.title}</h3>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Your Learning Journey</h2>
            <p className="text-muted-foreground text-lg">A structured path from enrollment to certification.</p>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto">
            <div className="relative border-l border-white/10 ml-6 md:ml-0 md:border-l-0 md:flex md:justify-between">
              <div className="hidden md:block absolute top-6 left-0 w-full h-[1px] bg-white/10" />
              
              {timeline.map((step, i) => (
                <AnimatedSection key={i} delay={i * 0.1} className="mb-10 md:mb-0 ml-10 md:ml-0 relative w-full md:w-1/6 md:text-center md:px-2">
                  <div className="absolute -left-[53px] md:left-1/2 md:-ml-3 md:-top-[24px] w-6 h-6 rounded-full bg-background border-2 border-primary z-10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <div className="text-primary font-bold text-sm mb-1 mt-1 md:mt-10">Step {i + 1}</div>
                  <h4 className="text-white font-medium text-sm md:text-xs lg:text-sm">{step}</h4>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-card/20 border-y border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-muted-foreground mb-4 uppercase tracking-wider font-semibold">
              Sample Testimonials
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Students Say</h2>
            <p className="text-muted-foreground text-lg">Hear from engineering students who transformed their skills.</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <Card className="bg-card/30 border-white/5 h-full">
                  <CardHeader className="pb-4">
                    <div className="flex gap-1 mb-2">
                      {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-primary text-primary" />)}
                    </div>
                    <CardTitle className="text-lg text-white">{t.name}</CardTitle>
                    <div className="text-xs text-muted-foreground">{t.college} • {t.branch}</div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground italic">"{t.text}"</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
              <p className="text-muted-foreground text-lg">Got questions? We've got answers.</p>
            </div>
            <Button asChild variant="outline" className="shrink-0 bg-white/5 border-white/10 hover:bg-white/10 text-white">
              <Link href="/faq">View All FAQs <ChevronRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { q: "What is Nextern Labs?", a: "We provide structured internship programs with real projects and certificates." },
              { q: "Who can join?", a: "3rd and 4th-year engineering students in India." },
              { q: "How much does it cost?", a: "The enrollment fee for each program is Rs 2000." },
              { q: "Will I receive a certificate?", a: "Yes, upon successful completion of your internship." },
              { q: "How long is the internship?", a: "Our programs typically range from 4 to 8 weeks." },
              { q: "Are the programs online?", a: "Yes, all our programs are conducted fully online." }
            ].map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <Card className="bg-card/30 border-white/5 h-full hover:bg-card/50 transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg text-white">{faq.q}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{faq.a}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <AnimatedSection className="max-w-3xl mx-auto text-center bg-card/50 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-16 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Start Your Learning Journey Today</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto">
              Stop watching tutorials. Start building real projects. Join Nextern Labs and get the industry exposure you need.
            </p>
            <Button asChild size="lg" className="h-14 px-10 text-lg font-bold bg-white text-black hover:bg-gray-200 hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)]">
              <Link href="/apply">Apply For Internship</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
