import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center" | "right";
  light?: boolean;
}

export function SectionHeading({ 
  title, 
  subtitle, 
  className, 
  align = "center",
  light = false
}: SectionHeadingProps) {
  return (
    <div className={cn(
      "mb-12 md:mb-20",
      align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left",
      className
    )}>
      {subtitle && (
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={cn(
            "block text-sm font-bold uppercase tracking-widest mb-3",
            light ? "text-secondary" : "text-primary"
          )}
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={cn(
          "text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight",
          light ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </motion.h2>
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={cn(
          "h-1.5 w-24 mt-6 rounded-full",
          align === "center" ? "mx-auto" : "",
          light ? "bg-white/30" : "bg-primary"
        )}
      />
    </div>
  );
}
