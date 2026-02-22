import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type ContactInput, type ProjectResponse, type TestimonialResponse } from "@shared/routes";

// ============================================
// PROJECTS
// ============================================
export function useProjects() {
  return useQuery<ProjectResponse[]>({
    queryKey: [api.projects.list.path],
    queryFn: async () => {
      const res = await fetch(api.projects.list.path);
      if (!res.ok) throw new Error("Failed to fetch projects");
      return await res.json();
    },
  });
}

export function useProject(id: number) {
  return useQuery<ProjectResponse>({
    queryKey: [api.projects.get.path, id],
    queryFn: async () => {
      const res = await fetch(api.projects.get.path.replace(':id', String(id)));
      if (!res.ok) throw new Error("Failed to fetch project");
      return await res.json();
    },
    enabled: !!id,
  });
}

// ============================================
// TESTIMONIALS
// ============================================
export function useTestimonials() {
  return useQuery<TestimonialResponse[]>({
    queryKey: [api.testimonials.list.path],
    queryFn: async () => {
      const res = await fetch(api.testimonials.list.path);
      if (!res.ok) throw new Error("Failed to fetch testimonials");
      return await res.json();
    },
  });
}

// ============================================
// CONTACT
// ============================================
export function useContactMessages() {
  return useQuery<ContactMessageResponse[]>({
    queryKey: [api.contact.list.path],
    queryFn: async () => {
      const res = await fetch(api.contact.list.path);
      if (!res.ok) throw new Error("Failed to fetch messages");
      return await res.json();
    },
  });
}

export function useContactMutation() {
  return useMutation({
    mutationFn: async (data: ContactInput) => {
      // Validate with Zod before sending (optional double check)
      // api.contact.create.input.parse(data); 

      const res = await fetch(api.contact.create.path, {
        method: api.contact.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to send message");
      }
      
      return await res.json();
    },
  });
}
