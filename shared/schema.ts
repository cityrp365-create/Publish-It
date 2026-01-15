
import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(), // Main name (can be FR)
  description: text("description").notNull(), // Main description
  price: integer("price").notNull(), // In DH
  originalPrice: integer("original_price"), // For sale display
  images: text("images").array().notNull(), // Array of image URLs
  sizes: text("sizes").array().notNull(), // Available sizes e.g. ["36", "37"]
  colors: text("colors").array().notNull(), // Available colors e.g. ["Beige", "Taupe"]
  isFeatured: boolean("is_featured").default(false),
  category: text("category").default("sabot"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  rating: integer("rating").notNull().default(5),
  comment: text("comment").notNull(),
  date: timestamp("date").defaultNow(),
});

// === SCHEMAS ===

export const insertProductSchema = createInsertSchema(products).omit({ id: true, createdAt: true });
export const insertReviewSchema = createInsertSchema(reviews).omit({ id: true, date: true });

// === TYPES ===

export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;

export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;

// === API TYPES ===

export type ProductResponse = Product;
export type ReviewResponse = Review;
