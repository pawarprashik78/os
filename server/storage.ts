import { db } from "./db";
import {
  inquiries,
  type InsertInquiry,
  type Inquiry
} from "@shared/schema";

export interface IStorage {
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
}

export class DatabaseStorage implements IStorage {
  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    if (!db) {
      // Static mode - just return the input with mock id and timestamp
      console.log("📝 Inquiry received (static mode):", insertInquiry);
      return {
        id: Date.now(),
        ...insertInquiry,
        createdAt: new Date()
      } as Inquiry;
    }
    const [inquiry] = await db.insert(inquiries).values(insertInquiry).returning();
    return inquiry;
  }
}

export const storage = new DatabaseStorage();
