import { type Child, type InsertChild, type Servant, type InsertServant, children, servants } from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getAllChildren(): Promise<Child[]>;
  getChild(id: string): Promise<Child | undefined>;
  createChild(child: InsertChild): Promise<Child>;
  updateChild(id: string, child: InsertChild): Promise<Child | undefined>;
  deleteChild(id: string): Promise<boolean>;
  
  getAllServants(): Promise<Servant[]>;
  getServant(id: string): Promise<Servant | undefined>;
  createServant(servant: InsertServant): Promise<Servant>;
  updateServant(id: string, servant: InsertServant): Promise<Servant | undefined>;
  deleteServant(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private children: Map<string, Child>;
  private servants: Map<string, Servant>;

  constructor() {
    this.children = new Map();
    this.servants = new Map();
  }

  async getAllChildren(): Promise<Child[]> {
    return Array.from(this.children.values());
  }

  async getChild(id: string): Promise<Child | undefined> {
    return this.children.get(id);
  }

  async createChild(insertChild: InsertChild): Promise<Child> {
    const id = randomUUID();
    const child: Child = { 
      ...insertChild, 
      id,
      parentName: insertChild.parentName ?? null,
      parentPayment: insertChild.parentPayment ?? null,
    };
    this.children.set(id, child);
    return child;
  }

  async updateChild(id: string, insertChild: InsertChild): Promise<Child | undefined> {
    const existing = this.children.get(id);
    if (!existing) {
      return undefined;
    }
    const updated: Child = { 
      ...insertChild, 
      id,
      parentName: insertChild.parentName ?? null,
      parentPayment: insertChild.parentPayment ?? null,
    };
    this.children.set(id, updated);
    return updated;
  }

  async deleteChild(id: string): Promise<boolean> {
    return this.children.delete(id);
  }

  async getAllServants(): Promise<Servant[]> {
    return Array.from(this.servants.values());
  }

  async getServant(id: string): Promise<Servant | undefined> {
    return this.servants.get(id);
  }

  async createServant(insertServant: InsertServant): Promise<Servant> {
    const id = randomUUID();
    const servant: Servant = { ...insertServant, id };
    this.servants.set(id, servant);
    return servant;
  }

  async updateServant(id: string, insertServant: InsertServant): Promise<Servant | undefined> {
    const existing = this.servants.get(id);
    if (!existing) {
      return undefined;
    }
    const updated: Servant = { ...insertServant, id };
    this.servants.set(id, updated);
    return updated;
  }

  async deleteServant(id: string): Promise<boolean> {
    return this.servants.delete(id);
  }
}

export class DatabaseStorage implements IStorage {
  async getAllChildren(): Promise<Child[]> {
    if (!db) throw new Error("Database not initialized");
    return await db.select().from(children);
  }

  async getChild(id: string): Promise<Child | undefined> {
    if (!db) throw new Error("Database not initialized");
    const result = await db.select().from(children).where(eq(children.id, id));
    return result[0];
  }

  async createChild(insertChild: InsertChild): Promise<Child> {
    if (!db) throw new Error("Database not initialized");
    const result = await db.insert(children).values(insertChild).returning();
    return result[0];
  }

  async updateChild(id: string, insertChild: InsertChild): Promise<Child | undefined> {
    if (!db) throw new Error("Database not initialized");
    const result = await db
      .update(children)
      .set(insertChild)
      .where(eq(children.id, id))
      .returning();
    return result[0];
  }

  async deleteChild(id: string): Promise<boolean> {
    if (!db) throw new Error("Database not initialized");
    const result = await db.delete(children).where(eq(children.id, id)).returning();
    return result.length > 0;
  }

  async getAllServants(): Promise<Servant[]> {
    if (!db) throw new Error("Database not initialized");
    return await db.select().from(servants);
  }

  async getServant(id: string): Promise<Servant | undefined> {
    if (!db) throw new Error("Database not initialized");
    const result = await db.select().from(servants).where(eq(servants.id, id));
    return result[0];
  }

  async createServant(insertServant: InsertServant): Promise<Servant> {
    if (!db) throw new Error("Database not initialized");
    const result = await db.insert(servants).values(insertServant).returning();
    return result[0];
  }

  async updateServant(id: string, insertServant: InsertServant): Promise<Servant | undefined> {
    if (!db) throw new Error("Database not initialized");
    const result = await db
      .update(servants)
      .set(insertServant)
      .where(eq(servants.id, id))
      .returning();
    return result[0];
  }

  async deleteServant(id: string): Promise<boolean> {
    if (!db) throw new Error("Database not initialized");
    const result = await db.delete(servants).where(eq(servants.id, id)).returning();
    return result.length > 0;
  }
}

function createStorage(): IStorage {
  if (process.env.DATABASE_URL) {
    try {
      return new DatabaseStorage();
    } catch (error) {
      console.warn("Failed to initialize database storage, falling back to MemStorage:", error);
      return new MemStorage();
    }
  }
  return new MemStorage();
}

export const storage = createStorage();
