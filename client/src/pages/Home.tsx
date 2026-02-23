import { useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, Video, Music, Briefcase, Zap, CheckCircle, Star, Clock, RotateCcw, Target, Sparkles, Wand2, Type } from "lucide-react";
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
import portraitImg from "@assets/A_digital_photograph_features_a_young_South_Asian_-1_1771772380780.png";
import heroImg from "@assets/thearkow-man-5638146_1920_1771773374731.jpg";
import masterpieceImg from "@assets/Lets-Create-Your-Next-Video-Masterpiece_(1)_1771887990741.png";
import specializationsImg from "@assets/Specializations_1771887990742.png";

export default function Home() {
  const { data: projects, isLoading: projectsLoading } = useProjects();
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

  const videoProjects = projects?.filter(p => p.category === 'video') || [];

  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden selection:bg-primary/20">
      <Navigation />

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay" 
            alt="Hero Background" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl" />
        </div>

        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="container max-w-5xl mx-auto text-center z-10 relative px-4"
        >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.span 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="inline-block py-2 px-6 rounded-full bg-primary/20 text-primary text-sm font-bold tracking-widest uppercase mb-8 border border-primary/30 backdrop-blur-md vip-glow"
              >
                Professional Video Editor & Designer
              </motion.span>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold font-display tracking-tighter leading-[0.85] mb-10 text-balance">
                Your Story, My <span className="text-gradient">Design</span>
              </h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed font-light"
              >
                I am <span className="text-primary font-medium">Md. Sadikul Islam (Shopnil)</span> — crafting visual masterpieces using Adobe Premiere Pro, After Effects, and AI.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-6"
              >
                <Button size="lg" className="rounded-full px-10 text-lg h-14 shadow-2xl shadow-primary/40 bg-primary hover:bg-primary/80 transition-all hover:scale-105 active:scale-95 font-bold" onClick={() => document.getElementById('video')?.scrollIntoView({behavior: 'smooth'})}>
                  View Masterpieces
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-10 text-lg h-14 border-primary/30 hover:bg-primary/10 transition-all hover:scale-105 active:scale-95 font-bold" onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}>
                  Start a Project
                </Button>
              </motion.div>
            </motion.div>
        </motion.div>
        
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

      {/* WHY CHOOSE ME SECTION */}
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4">
          <SectionHeading title="Why Choose Me?" subtitle="Quality & Reliability" />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Sparkles, title: "High-Quality Edits", desc: "Attention to every detail to make your video stand out and connect with your audience." },
              { icon: Clock, title: "Fast Turnaround", desc: "On-time delivery, every time. I value your schedule and project deadlines." },
              { icon: RotateCcw, title: "Unlimited Revisions", desc: "Your satisfaction is my priority. We refine the work until it's exactly what you need." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/30 transition-all text-center group"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT ME */}
      <section id="about" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-card">
                <img 
                  src={portraitImg} 
                  alt="Md. Sadikul Islam Portrait" 
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                  <p className="text-white font-display text-2xl font-bold italic">"I create visual symphonies."</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary p-8 rounded-3xl shadow-2xl flex flex-col items-center justify-center text-center text-white hidden md:flex border-8 border-background">
                <Target className="w-10 h-10 mb-2" />
                <span className="text-sm font-bold uppercase tracking-tighter">Audience Focused</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Career Summary</span>
              <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">Motivated, Disciplined, <span className="text-primary">Creative</span></h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  I am a motivated and disciplined individual, recently graduated with a strong desire to build a professional career. Skilled in MS Word, Excel, data entry, and communication, I also have growing expertise as a video editor using Adobe Premiere Pro and After Effects. 
                </p>
                <p>
                  Eager to learn motion graphics, color grading, and sound design, I am adaptable, honest, and dedicated, seeking an entry-level role to grow and contribute to organizational success. My objective is to work in an institution where discipline & high tech environment will ensure development & will more skillful than other sector.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                  <div>
                    <h4 className="text-foreground font-bold font-display uppercase tracking-wider text-xs mb-4 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-primary" /> Special Qualifications
                    </h4>
                    <ul className="space-y-3">
                      {[
                        "Ability to work independently",
                        "Work with people of all levels",
                        "Work under pressure",
                        "Report preparation & Communication"
                      ].map((q, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="text-primary w-4 h-4 shrink-0" />
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-foreground font-bold font-display uppercase tracking-wider text-xs mb-4 flex items-center gap-2">
                      <Star className="w-4 h-4 text-primary" /> Core Strengths
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {["Adobe Premiere", "After Effects", "AI Video", "MS Office", "Data Entry", "Time Management"].map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-muted rounded-lg text-xs font-semibold text-foreground border border-border">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SPECIALIZATIONS */}
      <section id="expertise" className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="What I Specialize In" subtitle="My Expertise" />
          
          <div className="mb-16 rounded-3xl overflow-hidden shadow-2xl border border-border">
            <img src={specializationsImg} alt="Specializations" className="w-full h-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Play, title: "Smooth Transitions", desc: "Crafting seamless storytelling cuts that keep viewers engaged." },
              { icon: Wand2, title: "AI-Powered Visuals", desc: "Using AI for audio generation, video enhancement, and unique effects." },
              { icon: Video, title: "Social Content", desc: "High-retention editing for Reels, TikTok, and YouTube Shorts." },
              { icon: Sparkles, title: "Motion Graphics", desc: "Logo animations, text overlays, and dynamic visual elements." },
              { icon: Type, title: "Captions & Subtitles", desc: "Dynamic, readable captions optimized for social media platforms." },
              { icon: Music, title: "Sound Design", desc: "Cinematic grading and audio enhancement for maximum impact." },
            ].map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-8 rounded-3xl bg-background border border-border/50 hover:border-primary/30 transition-all flex gap-6 items-start group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/5 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  <skill.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">{skill.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{skill.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO PROJECTS */}
      <section id="video" className="py-24 bg-background relative">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="Latest Masterpieces" subtitle="Video Portfolio" />
          
          <div className="mb-16 rounded-3xl overflow-hidden shadow-2xl border border-border">
            <img src={masterpieceImg} alt="Let's Create Your Next Video Masterpiece" className="w-full h-auto" />
          </div>

          {projectsLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => <Skeleton key={i} className="h-64 w-full rounded-3xl" />)}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videoProjects.length > 0 ? videoProjects.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              )) : (
                <div className="col-span-full text-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed border-border">
                  <Video className="w-16 h-16 mx-auto mb-4 opacity-20 text-primary" />
                  <p className="text-muted-foreground font-medium">No video projects loaded yet.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ADVANCED CAPABILITIES */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-8">Advanced AI-Powered Editing</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "AI Audio", desc: "Voiceovers & Sound Design" },
              { title: "AI Enhancement", desc: "Futuristic Visual Effects" },
              { title: "Premium Tools", desc: "Hidden Animation Software" },
              { title: "Platform Opt", desc: "High-Retention Algorithms" },
            ].map((cap, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                <h4 className="text-xl font-bold mb-2">{cap.title}</h4>
                <p className="text-white/70 text-sm">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT & PERSONAL INFO */}
      <section id="contact" className="py-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            <div>
              <SectionHeading title="Personal Information" subtitle="About Me" align="left" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 p-8 bg-card rounded-3xl border border-border/50">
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
              <div className="grid grid-cols-1 gap-6 mt-6 p-8 bg-card rounded-3xl border border-border/50">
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
                          <Input placeholder="Your Name" {...field} className="h-12 bg-muted/50 border-border/50 focus:bg-background rounded-xl" />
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
                          <Input placeholder="your@email.com" {...field} className="h-12 bg-muted/50 border-border/50 focus:bg-background rounded-xl" />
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
                            className="min-h-[150px] bg-muted/50 border-border/50 focus:bg-background resize-none rounded-xl" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full h-14 text-lg font-bold rounded-xl shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90" 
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
