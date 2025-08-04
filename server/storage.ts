import { type User, type InsertUser, type Invoice, type InsertInvoice, type InvoiceTemplate, type InsertInvoiceTemplate } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Invoice operations
  createInvoice(invoice: InsertInvoice): Promise<Invoice>;
  getInvoice(id: string): Promise<Invoice | undefined>;
  updateInvoice(id: string, invoice: Partial<InsertInvoice>): Promise<Invoice | undefined>;
  deleteInvoice(id: string): Promise<boolean>;
  getAllInvoices(): Promise<Invoice[]>;
  
  // Template operations
  createTemplate(template: InsertInvoiceTemplate): Promise<InvoiceTemplate>;
  getTemplate(id: string): Promise<InvoiceTemplate | undefined>;
  getAllTemplates(): Promise<InvoiceTemplate[]>;
  updateTemplate(id: string, template: Partial<InsertInvoiceTemplate>): Promise<InvoiceTemplate | undefined>;
  deleteTemplate(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private invoices: Map<string, Invoice>;
  private templates: Map<string, InvoiceTemplate>;

  constructor() {
    this.users = new Map();
    this.invoices = new Map();
    this.templates = new Map();
    
    // Add default templates
    this.initializeDefaultTemplates();
  }

  private initializeDefaultTemplates() {
    const defaultTemplates = [
      {
        id: randomUUID(),
        name: "Modern Business",
        description: "Clean and professional modern invoice template",
        components: {
          layout: "modern",
          colors: { primary: "#2563eb", secondary: "#64748b" },
          typography: { fontFamily: "Inter", fontSize: 14 }
        },
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Classic Invoice",
        description: "Traditional invoice layout with elegant styling",
        components: {
          layout: "classic",
          colors: { primary: "#1f2937", secondary: "#6b7280" },
          typography: { fontFamily: "Times New Roman", fontSize: 12 }
        },
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Minimal Design",
        description: "Simple and clean minimal invoice design",
        components: {
          layout: "minimal",
          colors: { primary: "#000000", secondary: "#9ca3af" },
          typography: { fontFamily: "Helvetica", fontSize: 13 }
        },
        createdAt: new Date(),
      },
    ];

    defaultTemplates.forEach(template => {
      this.templates.set(template.id, template);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createInvoice(insertInvoice: InsertInvoice): Promise<Invoice> {
    const id = randomUUID();
    const now = new Date();
    const invoice: Invoice = { 
      ...insertInvoice,
      templateId: insertInvoice.templateId || null,
      id, 
      createdAt: now,
      updatedAt: now
    };
    this.invoices.set(id, invoice);
    return invoice;
  }

  async getInvoice(id: string): Promise<Invoice | undefined> {
    return this.invoices.get(id);
  }

  async updateInvoice(id: string, updates: Partial<InsertInvoice>): Promise<Invoice | undefined> {
    const invoice = this.invoices.get(id);
    if (!invoice) return undefined;
    
    const updatedInvoice = { 
      ...invoice, 
      ...updates, 
      updatedAt: new Date() 
    };
    this.invoices.set(id, updatedInvoice);
    return updatedInvoice;
  }

  async deleteInvoice(id: string): Promise<boolean> {
    return this.invoices.delete(id);
  }

  async getAllInvoices(): Promise<Invoice[]> {
    return Array.from(this.invoices.values());
  }

  async createTemplate(insertTemplate: InsertInvoiceTemplate): Promise<InvoiceTemplate> {
    const id = randomUUID();
    const template: InvoiceTemplate = { 
      ...insertTemplate,
      description: insertTemplate.description || null,
      id, 
      createdAt: new Date() 
    };
    this.templates.set(id, template);
    return template;
  }

  async getTemplate(id: string): Promise<InvoiceTemplate | undefined> {
    return this.templates.get(id);
  }

  async getAllTemplates(): Promise<InvoiceTemplate[]> {
    return Array.from(this.templates.values());
  }

  async updateTemplate(id: string, updates: Partial<InsertInvoiceTemplate>): Promise<InvoiceTemplate | undefined> {
    const template = this.templates.get(id);
    if (!template) return undefined;
    
    const updatedTemplate = { ...template, ...updates };
    this.templates.set(id, updatedTemplate);
    return updatedTemplate;
  }

  async deleteTemplate(id: string): Promise<boolean> {
    return this.templates.delete(id);
  }
}

export const storage = new MemStorage();
