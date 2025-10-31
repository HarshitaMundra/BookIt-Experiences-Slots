import mongoose, { Schema, Document } from "mongoose";
import type { Experience, Slot, Booking, PromoCode } from "@shared/schema";

// Experience Model
export interface IExperience extends Omit<Experience, '_id'>, Document {}

const experienceSchema = new Schema<IExperience>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  shortDescription: { type: String, required: true },
  location: { type: String, required: true },
  category: { type: String, required: true },
  duration: { type: String, required: true },
  pricePerPerson: { type: Number, required: true },
  rating: { type: Number, required: true },
  reviewCount: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  highlights: { type: [String], required: true },
  included: { type: [String], required: true },
  meetingPoint: { type: String, required: true },
  cancellationPolicy: { type: String, required: true },
  maxGroupSize: { type: Number, required: true },
});

// Slot Model
export interface ISlot extends Omit<Slot, '_id'>, Document {}

const slotSchema = new Schema<ISlot>({
  experienceId: { type: String, required: true, index: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  availableSpots: { type: Number, required: true },
  totalSpots: { type: Number, required: true },
  isAvailable: { type: Boolean, required: true },
});

slotSchema.index({ experienceId: 1, date: 1, time: 1 });

// Booking Model
export interface IBooking extends Omit<Booking, '_id'>, Document {}

const bookingSchema = new Schema<IBooking>({
  experienceId: { type: String, required: true },
  slotId: { type: String, required: true },
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  numberOfPeople: { type: Number, required: true },
  specialRequests: { type: String },
  promoCode: { type: String },
  basePrice: { type: Number, required: true },
  discount: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  status: { type: String, enum: ["confirmed", "pending", "cancelled"], default: "confirmed" },
  bookingDate: { type: String, default: () => new Date().toISOString() },
});

// Promo Code Model
export interface IPromoCode extends PromoCode, Document {}

const promoCodeSchema = new Schema<IPromoCode>({
  code: { type: String, required: true, unique: true },
  discountType: { type: String, enum: ["percentage", "fixed"], required: true },
  discountValue: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
});

export const ExperienceModel = mongoose.model<IExperience>("Experience", experienceSchema);
export const SlotModel = mongoose.model<ISlot>("Slot", slotSchema);
export const BookingModel = mongoose.model<IBooking>("Booking", bookingSchema);
export const PromoCodeModel = mongoose.model<IPromoCode>("PromoCode", promoCodeSchema);
