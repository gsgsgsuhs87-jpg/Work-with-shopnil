import { motion } from "framer-motion";
import { ExternalLink, Play, Github } from "lucide-react";
import { Project } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isVideo = project.category === "video";
  const isApp = project.category === "app";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 h-full bg-card">
        <div className="relative aspect-video overflow-hidden bg-muted">
          {project.imageUrl ? (
            <img 
              src={project.imageUrl} 
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted/50 text-muted-foreground">
              <span className="text-sm">No Preview Available</span>
            </div>
          )}
          
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
            {project.link && (
              <Button size="icon" variant="secondary" className="rounded-full" asChild>
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  {isApp ? <Github className="w-5 h-5" /> : <ExternalLink className="w-5 h-5" />}
                </a>
              </Button>
            )}
            {project.videoUrl && (
              <Button size="icon" variant="primary" className="rounded-full" asChild>
                <a href={project.videoUrl} target="_blank" rel="noopener noreferrer">
                  <Play className="w-5 h-5 ml-1" />
                </a>
              </Button>
            )}
          </div>
        </div>
        
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-3">
            <Badge variant="outline" className="text-xs uppercase tracking-wider font-semibold border-primary/20 text-primary bg-primary/5">
              {project.category}
            </Badge>
          </div>
          <h3 className="text-xl font-bold font-display mb-2 group-hover:text-primary transition-colors line-clamp-1">
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">
            {project.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
