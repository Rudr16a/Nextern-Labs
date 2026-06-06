import { AnimatedSection } from "@/components/ui/animated-section";

export default function About() {
  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">About Nextern Labs</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Bridging the gap between college education and industry standards.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2} className="max-w-4xl mx-auto mb-24">
          <div className="bg-card/50 backdrop-blur-sm border border-white/5 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden group hover:border-primary/50 transition-colors duration-500">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-secondary opacity-50" />
            <h2 className="text-2xl font-bold mb-6 text-white">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
              Nextern Labs was founded with a simple mission: To make practical industry-oriented learning accessible to every student. Many students struggle to find meaningful internship opportunities that provide structured guidance and practical exposure. Nextern Labs aims to bridge this gap through project-based learning, curated resources, and industry-focused training programs.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-24">
          <AnimatedSection delay={0.3}>
            <div className="bg-card/30 border border-white/5 rounded-2xl p-8 h-full hover:bg-card/50 transition-colors">
              <h3 className="text-xl font-bold mb-4 text-primary">Our Mission</h3>
              <p className="text-muted-foreground">
                Empower students with practical skills and confidence to excel in their professional careers.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.4}>
            <div className="bg-card/30 border border-white/5 rounded-2xl p-8 h-full hover:bg-card/50 transition-colors">
              <h3 className="text-xl font-bold mb-4 text-accent">Our Vision</h3>
              <p className="text-muted-foreground">
                Become a trusted learning and internship platform for students across India, setting the standard for early career development.
              </p>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.5} className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center text-white">Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Learning First", desc: "Prioritizing genuine skill acquisition over mere credentialing." },
              { title: "Practical Approach", desc: "Focusing on real-world applications and hands-on projects." },
              { title: "Student Success", desc: "Measuring our achievements strictly through the success of our learners." },
              { title: "Continuous Growth", desc: "Evolving our programs to match the dynamic tech industry." }
            ].map((value, i) => (
              <div key={i} className="bg-card/20 border border-white/5 rounded-xl p-6 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4 text-primary font-bold text-xl">
                  {i + 1}
                </div>
                <h4 className="text-lg font-bold mb-2 text-white">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
