import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth first
  await setupAuth(app);
  registerAuthRoutes(app);

  // Projects
  app.get(api.projects.list.path, async (req, res) => {
    try {
      const allProjects = await storage.getProjects();
      res.json(allProjects);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.get(api.projects.get.path, async (req, res) => {
    try {
      const project = await storage.getProject(Number(req.params.id));
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json(project);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  app.post(api.projects.create.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.projects.create.input.parse(req.body);
      const project = await storage.createProject(input);
      res.status(201).json(project);
    } catch (err) {
      res.status(400).json({ message: "Invalid project data" });
    }
  });

  app.patch(api.projects.update.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.projects.update.input.parse(req.body);
      const project = await storage.updateProject(Number(req.params.id), input);
      res.json(project);
    } catch (err) {
      res.status(400).json({ message: "Invalid update data" });
    }
  });

  app.delete(api.projects.delete.path, isAuthenticated, async (req, res) => {
    try {
      await storage.deleteProject(Number(req.params.id));
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ message: "Failed to delete project" });
    }
  });

  // Testimonials
  app.get(api.testimonials.list.path, async (req, res) => {
    try {
      const allTestimonials = await storage.getTestimonials();
      res.json(allTestimonials);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch testimonials" });
    }
  });

  app.post(api.testimonials.create.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.testimonials.create.input.parse(req.body);
      const testimonial = await storage.createTestimonial(input);
      res.status(201).json(testimonial);
    } catch (err) {
      res.status(400).json({ message: "Invalid testimonial data" });
    }
  });

  app.delete(api.testimonials.delete.path, isAuthenticated, async (req, res) => {
    try {
      await storage.deleteTestimonial(Number(req.params.id));
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ message: "Failed to delete testimonial" });
    }
  });

  // Contact
  app.get(api.contact.list.path, isAuthenticated, async (req, res) => {
    try {
      const messages = await storage.getContactMessages();
      res.json(messages);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const message = await storage.createContactMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Failed to submit message" });
    }
  });

  // Seed database if empty
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingProjects = await storage.getProjects();
  if (existingProjects.length === 0) {
    // Branding projects
    await storage.createProject({
      title: "SixtyNine69",
      description: "Complete branding, naming, slogan, and visual identity for a modern lifestyle brand.",
      category: "branding",
      imageUrl: "https://images.unsplash.com/photo-1600132806608-231446b2e7af?q=80&w=1000&auto=format&fit=crop",
      link: "https://sixtynine69.com",
    });
    
    await storage.createProject({
      title: "Noldanga Delivery",
      description: "Authentic, trustworthy branding designed specifically for rural and local audiences.",
      category: "branding",
      imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8ed7c83f98?q=80&w=1000&auto=format&fit=crop",
    });

    // App & Web Design
    await storage.createProject({
      title: "FinTech Dashboard UX",
      description: "Clean, accessible user interface for a modern finance app with complex data visualization.",
      category: "app",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    });

    // Video Editing & Motion
    await storage.createProject({
      title: "Cinematic Product Reel",
      description: "High-energy promotional video showcasing new tech hardware with 3D motion graphics.",
      category: "video",
      imageUrl: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop",
    });

    // Storytelling
    await storage.createProject({
      title: "Children's Audio Tales",
      description: "Original bilingual storytelling and musical composition aimed at young learners.",
      category: "storytelling",
      imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1000&auto=format&fit=crop",
    });
  }

  const existingTestimonials = await storage.getTestimonials();
  if (existingTestimonials.length === 0) {
    await storage.createTestimonial({
      name: "Ahmed Rahman",
      role: "CEO, Noldanga Services",
      content: "Shopnil understood our local audience perfectly. His branding work completely transformed how our rural customers perceive and trust our delivery service.",
      avatarUrl: "https://i.pravatar.cc/150?u=ahmed",
    });

    await storage.createTestimonial({
      name: "Sarah Jenkins",
      role: "Marketing Director",
      content: "The motion graphics and video editing were top-tier. Shopnil brings an incredible blend of technical skill and creative vision to every project.",
      avatarUrl: "https://i.pravatar.cc/150?u=sarah",
    });
  }
}
