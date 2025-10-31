import type { Express } from "express";
import { createServer, type Server } from "http";
import { ExperienceModel, SlotModel, BookingModel, PromoCodeModel } from "./models";
import { insertBookingSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // GET /api/experiences - Get all experiences
  app.get("/api/experiences", async (req, res) => {
    try {
      const experiences = await ExperienceModel.find().sort({ rating: -1 });
      res.json(experiences);
    } catch (error) {
      console.error("Error fetching experiences:", error);
      res.status(500).json({ error: "Failed to fetch experiences" });
    }
  });

  // GET /api/experiences/:id - Get single experience
  app.get("/api/experiences/:id", async (req, res) => {
    try {
      const experience = await ExperienceModel.findById(req.params.id);
      if (!experience) {
        return res.status(404).json({ error: "Experience not found" });
      }
      res.json(experience);
    } catch (error) {
      console.error("Error fetching experience:", error);
      res.status(500).json({ error: "Failed to fetch experience" });
    }
  });

  // GET /api/experiences/:id/slots - Get slots for an experience
  app.get("/api/experiences/:id/slots", async (req, res) => {
    try {
      const slots = await SlotModel.find({ 
        experienceId: req.params.id,
        isAvailable: true 
      }).sort({ date: 1, time: 1 });
      
      res.json(slots);
    } catch (error) {
      console.error("Error fetching slots:", error);
      res.status(500).json({ error: "Failed to fetch slots" });
    }
  });

  // GET /api/slots/:id - Get single slot
  app.get("/api/slots/:id", async (req, res) => {
    try {
      const slot = await SlotModel.findById(req.params.id);
      if (!slot) {
        return res.status(404).json({ error: "Slot not found" });
      }
      res.json(slot);
    } catch (error) {
      console.error("Error fetching slot:", error);
      res.status(500).json({ error: "Failed to fetch slot" });
    }
  });

  // POST /api/promo/validate - Validate promo code
  app.post("/api/promo/validate", async (req, res) => {
    try {
      const { code } = req.body;
      
      if (!code) {
        return res.status(400).json({ error: "Promo code is required" });
      }

      const promoCode = await PromoCodeModel.findOne({ 
        code: code.toUpperCase(),
        isActive: true 
      });

      if (!promoCode) {
        return res.status(404).json({ 
          valid: false, 
          error: "Invalid or expired promo code" 
        });
      }

      res.json({
        valid: true,
        discountType: promoCode.discountType,
        discountValue: promoCode.discountValue,
      });
    } catch (error) {
      console.error("Error validating promo code:", error);
      res.status(500).json({ error: "Failed to validate promo code" });
    }
  });

  // POST /api/bookings - Create a booking
  app.post("/api/bookings", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertBookingSchema.parse(req.body);

      // Check if slot exists and has availability
      const slot = await SlotModel.findById(validatedData.slotId);
      if (!slot) {
        return res.status(404).json({ error: "Slot not found" });
      }

      if (!slot.isAvailable || slot.availableSpots < validatedData.numberOfPeople) {
        return res.status(400).json({ 
          error: "Not enough spots available for this slot" 
        });
      }

      // Create the booking
      const booking = await BookingModel.create({
        ...validatedData,
        status: "confirmed",
        bookingDate: new Date().toISOString(),
      });

      // Update slot availability
      slot.availableSpots -= validatedData.numberOfPeople;
      if (slot.availableSpots === 0) {
        slot.isAvailable = false;
      }
      await slot.save();

      res.status(201).json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: "Invalid booking data", 
          details: error.errors 
        });
      }
      console.error("Error creating booking:", error);
      res.status(500).json({ error: "Failed to create booking" });
    }
  });

  // GET /api/bookings/:id - Get booking details
  app.get("/api/bookings/:id", async (req, res) => {
    try {
      const booking = await BookingModel.findById(req.params.id);
      if (!booking) {
        return res.status(404).json({ error: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      console.error("Error fetching booking:", error);
      res.status(500).json({ error: "Failed to fetch booking" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
