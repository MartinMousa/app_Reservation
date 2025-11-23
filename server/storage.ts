import { type Child, type InsertChild, type Servant, type InsertServant } from "@shared/schema";
import { randomUUID } from "crypto";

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
    const child: Child = { ...insertChild, id };
    this.children.set(id, child);
    return child;
  }

  async updateChild(id: string, insertChild: InsertChild): Promise<Child | undefined> {
    const existing = this.children.get(id);
    if (!existing) {
      return undefined;
    }
    const updated: Child = { ...insertChild, id };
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

export const storage = new MemStorage();
