
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // === Products ===
  app.get(api.products.list.path, async (req, res) => {
    const isFeatured = req.query.isFeatured === 'true';
    const products = await storage.getProducts(isFeatured);
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  });

  // === Reviews ===
  app.get(api.reviews.list.path, async (req, res) => {
    const reviews = await storage.getReviews();
    res.json(reviews);
  });

  app.post(api.reviews.create.path, async (req, res) => {
    try {
      const input = api.reviews.create.input.parse(req.body);
      const review = await storage.createReview(input);
      res.status(201).json(review);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    console.log("Seeding database...");
    
    // Seed Products
    const productsToSeed = [
      {
        name: "Sabot Boston Beige",
        description: "The classic Boston model in soft beige suede. Perfect for everyday comfort with a touch of luxury.",
        price: 349,
        originalPrice: 399,
        images: ["/images/beige_clog_shoe_comf_4c38da33.jpg"],
        sizes: ["36", "37", "38", "39", "40"],
        colors: ["Beige"],
        isFeatured: true,
        category: "sabot"
      },
      {
        name: "Arizona Taupe",
        description: "Timeless Arizona two-strap design in versatile taupe. Adjustable straps for a custom fit.",
        price: 299,
        originalPrice: null,
        images: ["/images/taupe_two_strap_sand_666e43b5.jpg"],
        sizes: ["36", "37", "38", "39", "40", "41"],
        colors: ["Taupe"],
        isFeatured: true,
        category: "sabot"
      },
      {
        name: "Gizeh White",
        description: "Elegant Gizeh thong sandal in crisp white. A minimalist choice for summer days.",
        price: 329,
        originalPrice: 379,
        images: ["/images/white_thong_sandal_e_2bbedd13.jpg"],
        sizes: ["37", "38", "39"],
        colors: ["White"],
        isFeatured: false,
        category: "sandale"
      },
      {
        name: "Sabot Boston Mocha",
        description: "Dark mocha suede Boston sabots. Deep, rich color perfect for autumn and winter transitions.",
        price: 349,
        originalPrice: null,
        images: ["/images/dark_brown_mocha_clo_2382791f.jpg"],
        sizes: ["38", "39", "40"],
        colors: ["Mocha"],
        isFeatured: false,
        category: "sabot"
      },
       {
        name: "Madrid Big Buckle",
        description: "Single strap Madrid model featuring an elegant large buckle.",
        price: 399,
        originalPrice: 449,
        images: ["/images/single_strap_sandal__e64c0c8e.jpg"],
        sizes: ["36", "37", "38", "39"],
        colors: ["Cognac"],
        isFeatured: true,
        category: "sandale"
      }
    ];

    for (const p of productsToSeed) {
      await storage.createProduct(p);
    }

    // Seed Reviews
    const reviewsToSeed = [
      {
        customerName: "Sarah M.",
        rating: 5,
        comment: "Très confortable et livraison rapide. Je recommande vivement !",
      },
      {
        customerName: "Amina B.",
        rating: 5,
        comment: "Qualité excellente, exactement comme sur les photos.",
      },
      {
        customerName: "Leila K.",
        rating: 4,
        comment: "Sabots très stylés et confortables. Merci PiedChic.",
      }
    ];

    for (const r of reviewsToSeed) {
      await storage.createReview(r);
    }
    
    console.log("Seeding complete.");
  }
}
