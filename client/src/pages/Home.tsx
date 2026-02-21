import { useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, Layout, Video, Music, Briefcase, Zap, Smartphone, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { useContactMutation, useProjects, useTestimonials } from "@/hooks/use-data";
import { Navigation } from "@/components/Navigation";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const { data: projects, isLoading: projectsLoading } = useProjects();
  const { data: testimonials, isLoading: testimonialsLoading } = useTestimonials();
  const { mutate: sendMessage, isPending: isSending } = useContactMutation();
  const { toast } = useToast();
  const { scrollY } = useScroll();

  const heroY = useTransform(scrollY, [0, 500], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: InsertContactMessage) => {
    sendMessage(data, {
      onSuccess: () => {
        toast({
          title: "Message Sent",
          description: "Thanks for reaching out! I'll get back to you soon.",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive"
        });
      }
    });
  };

  // Filter projects by category
  const videoProjects = projects?.filter(p => p.category === 'video') || [];
  const appProjects = projects?.filter(p => p.category === 'app') || [];
  const ventureProjects = projects?.filter(p => p.category === 'venture') || [];
  const musicProjects = projects?.filter(p => p.category === 'storytelling') || [];

  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden selection:bg-primary/20">
      <Navigation />

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden px-4">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl" />
        </div>

        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="container max-w-5xl mx-auto text-center z-10 relative"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-widest uppercase mb-6 border border-primary/20">
              Welcome to my portfolio
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display tracking-tight leading-[1.1] mb-8 text-balance">
              Innovating Through Design, <span className="text-gradient">Storytelling</span>, and Technology
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              I am Md. Sadikul Islam (Shopnil) — a visionary creator combining technical expertise with artistic flair to build digital experiences that leave a lasting impact.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="rounded-full px-8 text-base h-12 shadow-lg shadow-primary/20" onClick={() => document.getElementById('projects')?.scrollIntoView({behavior: 'smooth'})}>
                View My Work
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8 text-base h-12 hover:bg-muted" onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}>
                Get in Touch
              </Button>
            </div>
          </motion.div>
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center p-1">
            <div className="w-1 h-3 bg-primary rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ABOUT ME */}
      <section id="about" className="py-24 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Image Placeholder with decoration */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                {/* shopnil-portrait.jpg */}
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80" 
                  alt="Md. Sadikul Islam Portrait" 
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
                  <p className="text-white font-display text-2xl font-bold">"Creativity is intelligence having fun."</p>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white dark:bg-card p-6 rounded-xl shadow-xl flex flex-col items-center justify-center text-center border border-border/50 hidden md:flex">
                <span className="text-4xl font-bold text-primary font-display">5+</span>
                <span className="text-sm font-medium text-muted-foreground mt-1">Years of Experience</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">About Me</span>
              <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">A Journey of Creativity & Innovation</h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  I am a motivated and disciplined individual, recently graduated with a strong desire to build a professional career. Skilled in MS Word, Excel, data entry, and communication, I also have growing expertise as a video editor using Adobe Premiere Pro and After Effects. 
                </p>
                <p>
                  Eager to learn motion graphics, color grading, and sound design, I am adaptable, honest, and dedicated, seeking an entry-level role to grow and contribute to organizational success. My objective is to work in an institution where discipline & high tech environment will ensure development & will more skillful than other sector.
                </p>
                <div className="mt-8 space-y-4">
                  <h4 className="text-foreground font-bold font-display uppercase tracking-wider text-sm">Special Qualifications</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="text-primary w-4 h-4 shrink-0" />
                      <span className="text-sm">Ability to work independently</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="text-primary w-4 h-4 shrink-0" />
                      <span className="text-sm">Work with people of all levels</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="text-primary w-4 h-4 shrink-0" />
                      <span className="text-sm">Work under pressure</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="text-primary w-4 h-4 shrink-0" />
                      <span className="text-sm">Report preparation & Communication</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-8">
                   <h4 className="text-foreground font-bold font-display uppercase tracking-wider text-sm mb-4">Core Strengths</h4>
                   <div className="flex flex-wrap gap-2">
                     {["Hardworking", "Honest", "Responsible", "Punctual", "Computer literate", "Teamwork", "Problem-solving", "Time management", "MS Office", "Data entry"].map((tag) => (
                       <span key={tag} className="px-3 py-1 bg-primary/5 border border-primary/10 rounded-full text-xs font-medium text-primary">
                         {tag}
                       </span>
                     ))}
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section id="expertise" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="Creative Expertise" subtitle="What I Do" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Layout, title: "Branding", desc: "Crafting unique identities, logos, and visual languages that resonate." },
              { icon: Zap, title: "Motion Design", desc: "Bringing stories to life through dynamic video editing and animation." },
              { icon: Smartphone, title: "App Design", desc: "Intuitive UI/UX design and development for mobile and web apps." },
              { icon: Briefcase, title: "Ventures", desc: "Building and scaling entrepreneurial projects with impact." },
            ].map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <skill.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-display mb-3 group-hover:text-primary transition-colors">{skill.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO EDITING */}
      <section id="video" className="py-24 bg-zinc-900 text-white relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <SectionHeading title="Motion & Visuals" subtitle="Video Editing" light />
          
          {projectsLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => <Skeleton key={i} className="h-64 w-full bg-white/10" />)}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videoProjects.length > 0 ? videoProjects.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              )) : (
                <div className="col-span-full text-center py-20 text-white/50">
                  <Video className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>No video projects loaded yet.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* APP DESIGN */}
      <section id="apps" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="App Design & Dev" subtitle="Digital Products" />
          
          {projectsLoading ? (
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2].map(i => <Skeleton key={i} className="h-80 w-full" />)}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {appProjects.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
              {appProjects.length === 0 && (
                 <div className="col-span-full text-center py-20 text-muted-foreground">
                   <Smartphone className="w-16 h-16 mx-auto mb-4 opacity-20" />
                   <p>App portfolio coming soon.</p>
                 </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* VENTURES (SixtyNine69) */}
      <section id="ventures" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-2 block">Entrepreneurship</span>
              <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">Ventures & Initiatives</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Beyond client work, I build my own brands. From <strong className="text-primary">SixtyNine69</strong>, a lifestyle brand pushing boundaries, to Noldanga delivery service branding that connects communities.
              </p>
              
              <div className="space-y-6">
                {ventureProjects.map((project) => (
                  <div key={project.id} className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex-shrink-0 flex items-center justify-center text-primary mt-1">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold">{project.title}</h4>
                      <p className="text-muted-foreground mt-1">{project.description}</p>
                    </div>
                  </div>
                ))}
                {ventureProjects.length === 0 && (
                   <div className="p-6 border border-dashed border-border rounded-xl text-center">
                     <p className="text-muted-foreground">Venture projects loading...</p>
                   </div>
                )}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Abstract collage for ventures */}
              <div className="grid grid-cols-2 gap-4">
                 {/* office-meeting.jpg */}
                <div className="space-y-4 mt-8">
                  <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80" className="rounded-2xl shadow-lg w-full h-48 object-cover" alt="Strategy" />
                  <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80" className="rounded-2xl shadow-lg w-full h-64 object-cover" alt="Meeting" />
                </div>
                <div className="space-y-4">
                  <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&q=80" className="rounded-2xl shadow-lg w-full h-64 object-cover" alt="Design" />
                  <div className="bg-primary p-6 rounded-2xl shadow-lg h-48 flex items-center justify-center text-white text-center">
                    <div>
                      <h4 className="font-bold text-2xl font-display">SixtyNine69</h4>
                      <p className="opacity-80 text-sm mt-2">Lifestyle Brand</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STORYTELLING & MUSIC */}
      <section id="music" className="py-24 bg-slate-900 text-white relative">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="Storytelling & Music" subtitle="My Passion" light />
          
          <div className="grid md:grid-cols-2 gap-12">
            {musicProjects.length > 0 ? musicProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-4 mb-6">
                   <div className="p-3 bg-secondary rounded-full text-black">
                     <Music className="w-6 h-6" />
                   </div>
                   <h3 className="text-2xl font-bold font-display">{project.title}</h3>
                </div>
                <p className="text-gray-300 leading-relaxed mb-6">
                  {project.description}
                </p>
                {project.videoUrl && (
                  <Button variant="outline" className="text-black border-white/20 bg-white hover:bg-gray-200">
                    Listen Now <Play className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </motion.div>
            )) : (
              // Fallback content if no music projects
              <>
                 <motion.div 
                   className="bg-white/5 border border-white/10 rounded-2xl p-8"
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                 >
                    <Music className="w-10 h-10 text-secondary mb-4" />
                    <h3 className="text-2xl font-bold mb-4">Original Compositions</h3>
                    <p className="text-gray-400">
                      Music is where I find my rhythm. Exploring genres, creating beats, and telling stories through soundscapes that evoke emotion.
                    </p>
                 </motion.div>
                 <motion.div 
                   className="bg-white/5 border border-white/10 rounded-2xl p-8"
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                 >
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white mb-4 font-serif italic text-xl">S</div>
                    <h3 className="text-2xl font-bold mb-4">Written Stories</h3>
                    <p className="text-gray-400">
                      Narratives that captivate. From short stories to brand messaging, I believe every word should carry weight and purpose.
                    </p>
                 </motion.div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="What People Say" subtitle="Testimonials" />
          
          {testimonialsLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => <Skeleton key={i} className="h-48 w-full" />)}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials?.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="h-full border-none shadow-md">
                    <CardContent className="p-8 flex flex-col h-full">
                      <div className="mb-6 text-primary">
                        {[1, 2, 3, 4, 5].map(star => (
                          <span key={star} className="inline-block text-yellow-400 text-lg">★</span>
                        ))}
                      </div>
                      <p className="text-muted-foreground mb-6 flex-grow italic">"{t.content}"</p>
                      <div className="flex items-center gap-4 pt-4 border-t border-border">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                          {t.avatarUrl ? <img src={t.avatarUrl} alt={t.name} className="w-full h-full rounded-full object-cover"/> : t.name[0]}
                        </div>
                        <div>
                          <h4 className="font-bold text-sm">{t.name}</h4>
                          <p className="text-xs text-muted-foreground">{t.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              {(!testimonials || testimonials.length === 0) && (
                <div className="col-span-full text-center text-muted-foreground">
                  No testimonials available yet.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 z-0 pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            <div>
              <SectionHeading title="Personal Information" subtitle="About Me" align="left" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                {[
                  { label: "Full Name", value: "Md. Sadikul Islam" },
                  { label: "Father's Name", value: "Md. Abdul Shahin Mondol" },
                  { label: "Mother's Name", value: "Mst. Deiji Khanom" },
                  { label: "Date of Birth", value: "20 Dec 2005" },
                  { label: "Gender", value: "Male" },
                  { label: "Religion", value: "Islam" },
                  { label: "Marital Status", value: "Single" },
                  { label: "Nationality", value: "Bangladeshi" },
                  { label: "Mobile/WhatsApp", value: "01846614324" },
                  { label: "Email", value: "islamshopnil69@gmail.com" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary mb-1">{item.label}</span>
                    <span className="text-foreground font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-6 mt-6">
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Present Address</span>
                  <span className="text-foreground font-medium">Shaheb bazar road, monichottor, Rajshahi, Boalia, Rajshahi</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Permanent Address</span>
                  <span className="text-foreground font-medium">Village: Sonapatil, Post Office: Naldanga Hat, Naldanga, Natore</span>
                </div>
              </div>
            </div>

            <div className="bg-card p-8 md:p-10 rounded-3xl shadow-2xl border border-border">
              <h3 className="text-2xl font-bold mb-6 font-display">Send a Message</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your Name" {...field} className="h-12 bg-muted/50 border-border/50 focus:bg-background" />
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
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="your@email.com" {...field} className="h-12 bg-muted/50 border-border/50 focus:bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell me about your project..." 
                            className="min-h-[150px] bg-muted/50 border-border/50 focus:bg-background resize-none" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full h-12 text-lg font-medium rounded-xl shadow-lg shadow-primary/20" 
                    disabled={isSending}
                  >
                    {isSending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
