import { useMutation } from "@tanstack/react-query";
import { api, type InsertSubscriber } from "@shared/routes";

// Even though the brief didn't explicitly ask for a form, 
// having the hook ready allows for future expansion or a hidden 'notify me' feature.
export function useCreateSubscriber() {
  return useMutation({
    mutationFn: async (data: InsertSubscriber) => {
      const res = await fetch(api.subscribers.create.path, {
        method: api.subscribers.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          throw new Error("Invalid email address");
        }
        throw new Error("Failed to subscribe");
      }
      
      return api.subscribers.create.responses[201].parse(await res.json());
    },
  });
}
