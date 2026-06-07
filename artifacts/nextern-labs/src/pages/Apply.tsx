import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState } from "react";
import { AnimatedSection } from "@/components/ui/animated-section";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, UploadCloud } from "lucide-react";
import { Link } from "wouter";
import { submitForm } from "@/lib/submit-form";
import { SelectGroup, SelectLabel } from "@/components/ui/select";

const domainGroups = [
  {
    label: "Technical Programs",
    options: [
      "Web Development", "Frontend Development", "Backend Development",
      "Full Stack Development", "Python Programming", "Java Programming",
      "Artificial Intelligence", "Machine Learning", "Data Science",
      "UI/UX Design", "Cyber Security", "Cloud Computing",
    ],
  },
  {
    label: "Non-Technical Programs",
    options: [
      "Digital Marketing", "Social Media Management", "Content Writing",
      "Graphic Design", "Business Development", "Human Resources (HR)",
      "Finance & Accounting", "Event Management",
    ],
  },
];

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  phone: z.string().min(10, "Valid phone number is required."),
  college: z.string().min(2, "College name is required."),
  branch: z.string().min(2, "Branch is required."),
  graduationYear: z.string({ required_error: "Please select graduation year." }),
  domain: z.string({ required_error: "Please select a domain." }),
  currentSkills: z.string().min(5, "Please list some of your current skills."),
  reasonToJoin: z.string().min(20, "Please explain why you want to join."),
  resume: z.any() // Mock handling for resume
});

export default function Apply() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resumeFileName, setResumeFileName] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      college: "",
      branch: "",
      currentSkills: "",
      reasonToJoin: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setErrorMessage(null);

    const result = await submitForm({
      subject: `Internship Application: ${values.domain}`,
      name: values.fullName,
      email: values.email,
      fields: {
        Phone: values.phone,
        College: values.college,
        Branch: values.branch,
        "Graduation Year": values.graduationYear,
        Domain: values.domain,
        "Current Skills": values.currentSkills,
        "Reason to Join": values.reasonToJoin,
        Resume: resumeFileName ?? "Not provided",
      },
    });

    if (result.success) {
      setIsSuccess(true);
      form.reset();
      setResumeFileName(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setErrorMessage(result.message);
    }

    setIsSubmitting(false);
  }

  const steps = [
    { title: "Submit Application", desc: "Fill out the form below with your details." },
    { title: "Review Process", desc: "Our team reviews your profile within 48 hours." },
    { title: "Enrollment", desc: "Complete the fee payment (Rs 2000) to secure your spot." },
    { title: "Learning Access", desc: "Get access to the dashboard and materials." },
    { title: "Internship Begins", desc: "Start building projects and gaining skills." }
  ];

  return (
    <div className="pt-24 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">Apply for Internship</h1>
          <p className="text-lg text-muted-foreground">
            Take the first step towards building real industry skills and gaining practical experience.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          <AnimatedSection delay={0.1} className="lg:col-span-1">
            <div className="sticky top-28 bg-card/30 border border-white/5 rounded-2xl p-8">
              <h2 className="text-xl font-bold text-white mb-6">Application Process</h2>
              <div className="space-y-6">
                {steps.map((step, i) => (
                  <div key={i} className="flex gap-4 relative">
                    {i !== steps.length - 1 && (
                      <div className="absolute left-4 top-8 bottom-[-16px] w-[1px] bg-white/10" />
                    )}
                    <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 font-bold text-sm border border-primary/30 z-10">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="font-medium text-white mb-1">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="lg:col-span-2">
            <div className="bg-card/50 backdrop-blur-sm border border-white/5 rounded-2xl p-8">
              {isSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">Application Submitted!</h3>
                  <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
                    We've received your application. Our team will review it and get back to you via email within 48 hours regarding the next steps for enrollment.
                  </p>
                  <div className="flex gap-4">
                    <Button asChild variant="outline" className="border-white/10 text-white">
                      <Link href="/">Back to Home</Link>
                    </Button>
                    <Button asChild className="bg-primary hover:bg-primary/90">
                      <Link href="/programs">Explore Programs</Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white/80">Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" className="bg-white/5 border-white/10 text-white h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white/80">Email Address</FormLabel>
                            <FormControl>
                              <Input placeholder="john@college.edu" type="email" className="bg-white/5 border-white/10 text-white h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white/80">Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+91 98765 43210" className="bg-white/5 border-white/10 text-white h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="graduationYear"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white/80">Graduation Year</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-white/5 border-white/10 text-white h-12">
                                  <SelectValue placeholder="Select Year" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="bg-card border-white/10 text-white">
                                {["2024", "2025", "2026", "2027", "2028"].map(yr => (
                                  <SelectItem key={yr} value={yr}>{yr}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="college"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white/80">College Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Institute of Technology" className="bg-white/5 border-white/10 text-white h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="branch"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white/80">Branch / Major</FormLabel>
                            <FormControl>
                              <Input placeholder="Computer Science" className="bg-white/5 border-white/10 text-white h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="domain"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Interested Domain</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-white/5 border-white/10 text-white h-12">
                                <SelectValue placeholder="Select Domain" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-card border-white/10 text-white max-h-[300px]">
                              {domainGroups.map((group) => (
                                <SelectGroup key={group.label}>
                                  <SelectLabel className="text-muted-foreground">{group.label}</SelectLabel>
                                  {group.options.map((option) => (
                                    <SelectItem key={option} value={option}>{option}</SelectItem>
                                  ))}
                                </SelectGroup>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="currentSkills"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Current Skills</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="e.g. Basics of C++, HTML/CSS, basic Python" 
                              className="bg-white/5 border-white/10 text-white h-24" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="reasonToJoin"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Why do you want to join Nextern Labs?</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="What are you looking to learn or achieve during this program?" 
                              className="bg-white/5 border-white/10 text-white h-32" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80">Resume (Optional)</label>
                      <label
                          htmlFor="resume-upload"
                          className={`relative border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center transition-colors cursor-pointer ${
                            resumeFileName
                              ? "border-primary/50 bg-primary/5"
                              : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20"
                          }`}
                        >
                          <UploadCloud className={`w-8 h-8 mb-2 transition-colors ${resumeFileName ? "text-primary" : "text-muted-foreground"}`} />
                          {resumeFileName ? (
                            <>
                              <p className="text-sm font-medium text-primary text-center">{resumeFileName}</p>
                              <p className="text-xs text-muted-foreground/60 text-center mt-1">Click to change file</p>
                            </>
                          ) : (
                            <>
                              <p className="text-sm text-muted-foreground text-center">Click or drag file to upload</p>
                              <p className="text-xs text-muted-foreground/60 text-center mt-1">PDF, DOCX up to 5MB</p>
                            </>
                          )}
                          <input
                            id="resume-upload"
                            type="file"
                            className="sr-only"
                            accept=".pdf,.doc,.docx"
                            data-testid="input-resume"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              setResumeFileName(file ? file.name : null);
                              form.setValue("resume", e.target.files);
                            }}
                          />
                        </label>
                    </div>

                    {errorMessage && (
                      <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                        {errorMessage}
                      </p>
                    )}

                    <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold h-14 text-lg mt-8 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all" disabled={isSubmitting}>
                      {isSubmitting ? "Submitting Application..." : "Submit Application"}
                    </Button>
                    <p className="text-center text-xs text-muted-foreground mt-4">
                      By submitting, you agree to our <Link href="/terms" className="text-primary hover:underline">Terms & Conditions</Link>.
                    </p>
                  </form>
                </Form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
