# BookIt: Experiences & Slots

A complete fullstack travel booking platform where users can browse experiences, select time slots, and complete bookings with promo code validation.

## Project Overview

BookIt is a modern web application built with React + TypeScript on the frontend and Express + MongoDB on the backend. Users can:
- Browse beautiful travel experiences with detailed information
- View available time slots with real-time availability
- Select dates and times for their preferred experiences
- Complete bookings with contact information
- Apply promo codes for discounts
- Receive booking confirmation with all details

## Tech Stack

### Frontend
- **React 18** with TypeScript for type-safe UI components
- **Vite** for fast development and optimized builds
- **TailwindCSS** for beautiful, responsive styling
- **Wouter** for client-side routing
- **TanStack Query** for efficient data fetching and caching
- **React Hook Form** + **Zod** for form validation
- **Shadcn UI** components for consistent design system

### Backend
- **Express.js** for REST API server
- **MongoDB** with **Mongoose** ODM for data persistence
- **Zod** for runtime validation
- **date-fns** for date manipulation

## Architecture

### Database Schema
- **Experience**: Travel activities with descriptions, pricing, images, and details
- **Slot**: Available time slots for each experience with capacity tracking
- **Booking**: Customer bookings with contact info and payment details
- **PromoCode**: Discount codes with percentage or fixed value discounts

### API Endpoints
- `GET /api/experiences` - List all experiences
- `GET /api/experiences/:id` - Get single experience details
- `GET /api/experiences/:id/slots` - Get available slots for an experience
- `GET /api/slots/:id` - Get single slot details
- `GET /api/bookings/:id` - Get booking confirmation
- `POST /api/bookings` - Create a new booking
- `POST /api/promo/validate` - Validate promo code

### Key Features
1. **Double-booking Prevention**: Slot availability is updated atomically when bookings are created
2. **Promo Code System**: Supports both percentage and fixed-value discounts (SAVE10, FLAT100, WELCOME25)
3. **Real-time Availability**: Slots show "Almost Full" when capacity is low
4. **Responsive Design**: Works beautifully on mobile, tablet, and desktop
5. **Loading States**: Skeleton screens and loading indicators throughout
6. **Form Validation**: Email, phone, and required field validation with helpful error messages

## Development Workflow

The application uses a single server that handles both API requests and serves the frontend. In development mode, Vite provides hot module replacement for instant updates.

## Recent Changes

### 2025-10-31: Initial Implementation
- Created complete fullstack booking platform
- Implemented all frontend pages and components
- Built MongoDB backend with seed data
- Added 9 unique travel experiences with images
- Implemented booking flow with promo codes
- Added responsive design following design guidelines

## User Preferences

- Uses MongoDB for database (via Mongoose)
- TailwindCSS for all styling
- Travel-themed design with beautiful imagery
- Student-friendly, clean, and modern UI
