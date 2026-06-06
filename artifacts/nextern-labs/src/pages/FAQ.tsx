import { AnimatedSection } from "@/components/ui/animated-section";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "What is Nextern Labs?", a: "Nextern Labs bridges the gap between college education and industry by offering structured internship programs, curated notes, real project experience, and completion certificates." },
  { q: "Who can join?", a: "Our programs are specifically designed for 3rd and 4th-year engineering students in India who need practical internship experience." },
  { q: "Do I need prior experience?", a: "No prior experience is strictly required, though a basic understanding of your chosen domain's fundamentals is helpful. We guide you from the basics to advanced real-world applications." },
  { q: "Will I receive a certificate?", a: "Yes, upon successful completion of your internship and projects, you will receive an Internship Completion Certificate." },
  { q: "How long is the internship?", a: "Our programs typically range from 4 to 8 weeks, depending on the domain and the depth of the project work." },
  { q: "What domains are available?", a: "We cover a wide range of domains including Web Development, Data Science, Machine Learning, Cyber Security, Cloud Computing, UI/UX Design, and more." },
  { q: "How much does it cost?", a: "The enrollment fee for each structured internship program is Rs 2000, which includes all materials, mentorship, and certification." },
  { q: "Is it online or offline?", a: "All our programs are currently conducted online, providing flexibility for students across India to learn at their own pace." },
  { q: "When does it start?", a: "We have rolling admissions with new cohorts starting at the beginning of every month. You can apply at any time." },
  { q: "What projects will I work on?", a: "You will work on industry-relevant, practical projects. The specifics vary by domain—ranging from full-stack web applications to AI models and data dashboards." },
  { q: "What support is provided?", a: "We provide comprehensive mentorship support, curated learning roadmaps, handwritten notes, and guided project assistance." },
  { q: "Is there a refund policy?", a: "We offer a 7-day money-back guarantee if you feel the program isn't the right fit for you." },
  { q: "How is the certificate verified?", a: "Each certificate comes with a unique credential ID that can be verified directly on our platform by potential employers." },
  { q: "Can I join from any college?", a: "Yes, students from any recognized engineering college in India are welcome to apply." },
  { q: "Will this help my resume?", a: "Absolutely. Real project experience and a verified internship certificate will significantly enhance your resume and interview readiness." }
];

export default function FAQ() {
  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <AnimatedSection className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">Frequently Asked Questions</h1>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about our internship programs.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-card/30 border border-white/10 rounded-lg px-4 data-[state=open]:bg-card/50 transition-colors">
                <AccordionTrigger className="text-left text-white hover:text-primary hover:no-underline py-4 font-medium text-lg">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedSection>
      </div>
    </div>
  );
}
