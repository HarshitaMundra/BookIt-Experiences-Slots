import { z } from "zod";

// Experience Schema
export const experienceSchema = z.object({
  _id: z.string(),
  title: z.string(),
  description: z.string(),
  shortDescription: z.string(),
  location: z.string(),
  category: z.string(),
  duration: z.string(),
  pricePerPerson: z.number(),
  rating: z.number(),
  reviewCount: z.number(),
  imageUrl: z.string(),
  highlights: z.array(z.string()),
  included: z.array(z.string()),
  meetingPoint: z.string(),
  cancellationPolicy: z.string(),
  maxGroupSize: z.number(),
});

export const insertExperienceSchema = experienceSchema.omit({ _id: true });

export type Experience = z.infer<typeof experienceSchema>;
export type InsertExperience = z.infer<typeof insertExperienceSchema>;

// Slot Schema
export const slotSchema = z.object({
  _id: z.string(),
  experienceId: z.string(),
  date: z.string(), // ISO date string
  time: z.string(), // e.g., "09:00", "14:00"
  availableSpots: z.number(),
  totalSpots: z.number(),
  isAvailable: z.boolean(),
});

export const insertSlotSchema = slotSchema.omit({ _id: true });

export type Slot = z.infer<typeof slotSchema>;
export type InsertSlot = z.infer<typeof insertSlotSchema>;

// Booking Schema
export const bookingSchema = z.object({
  _id: z.string(),
  experienceId: z.string(),
  slotId: z.string(),
  customerName: z.string(),
  customerEmail: z.string(),
  customerPhone: z.string(),
  numberOfPeople: z.number(),
  specialRequests: z.string().optional(),
  promoCode: z.string().optional(),
  basePrice: z.number(),
  discount: z.number(),
  totalPrice: z.number(),
  status: z.enum(["confirmed", "pending", "cancelled"]),
  bookingDate: z.string(), // ISO date string
});

export const insertBookingSchema = bookingSchema.omit({ _id: true, bookingDate: true, status: true });

export type Booking = z.infer<typeof bookingSchema>;
export type InsertBooking = z.infer<typeof insertBookingSchema>;

// Promo Code Schema
export const promoCodeSchema = z.object({
  code: z.string(),
  discountType: z.enum(["percentage", "fixed"]),
  discountValue: z.number(),
  isActive: z.boolean(),
});

export type PromoCode = z.infer<typeof promoCodeSchema>;

// Form Validation Schemas
export const checkoutFormSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Please enter a valid email address"),
  customerPhone: z.string().regex(/^\+?[\d\s-()]+$/, "Please enter a valid phone number"),
  numberOfPeople: z.number().min(1, "At least 1 person required").max(20, "Maximum 20 people"),
  specialRequests: z.string().optional(),
  promoCode: z.string().optional(),
});

export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;
