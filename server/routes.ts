import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertChildSchema, insertServantSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get('/api/children', async (req, res) => {
    try {
      const children = await storage.getAllChildren();
      res.json(children);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch children" });
    }
  });

  app.post('/api/children', async (req, res) => {
    try {
      const result = insertChildSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          message: fromZodError(result.error).message 
        });
      }
      
      const child = await storage.createChild(result.data);
      res.status(201).json(child);
    } catch (error) {
      res.status(500).json({ message: "Failed to create child" });
    }
  });

  app.patch('/api/children/:id', async (req, res) => {
    try {
      const result = insertChildSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          message: fromZodError(result.error).message 
        });
      }
      
      const child = await storage.updateChild(req.params.id, result.data);
      if (!child) {
        return res.status(404).json({ message: "Child not found" });
      }
      res.json(child);
    } catch (error) {
      res.status(500).json({ message: "Failed to update child" });
    }
  });

  app.delete('/api/children/:id', async (req, res) => {
    try {
      const deleted = await storage.deleteChild(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Child not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete child" });
    }
  });

  app.get('/api/servants', async (req, res) => {
    try {
      const servants = await storage.getAllServants();
      res.json(servants);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch servants" });
    }
  });

  app.post('/api/servants', async (req, res) => {
    try {
      const result = insertServantSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          message: fromZodError(result.error).message 
        });
      }
      
      const servant = await storage.createServant(result.data);
      res.status(201).json(servant);
    } catch (error) {
      res.status(500).json({ message: "Failed to create servant" });
    }
  });

  app.patch('/api/servants/:id', async (req, res) => {
    try {
      const result = insertServantSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          message: fromZodError(result.error).message 
        });
      }
      
      const servant = await storage.updateServant(req.params.id, result.data);
      if (!servant) {
        return res.status(404).json({ message: "Servant not found" });
      }
      res.json(servant);
    } catch (error) {
      res.status(500).json({ message: "Failed to update servant" });
    }
  });

  app.delete('/api/servants/:id', async (req, res) => {
    try {
      const deleted = await storage.deleteServant(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Servant not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete servant" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
