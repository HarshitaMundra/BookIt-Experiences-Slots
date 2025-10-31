# BookIt: Experiences & Slots 🎫

A beautiful fullstack travel booking platform where users can discover experiences, select time slots, and complete bookings.

![BookIt Platform](attached_assets/generated_images/Hero_adventure_travel_landscape_a479c370.png)

## ✨ Features

- **Browse Experiences**: Explore 9+ unique travel activities with stunning images
- **Real-time Availability**: See available time slots with capacity tracking
- **Smart Booking**: Prevent double-booking with atomic slot updates
- **Promo Codes**: Apply discount codes (SAVE10, FLAT100, WELCOME25)
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Beautiful UI**: Clean, modern interface following best design practices

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ installed
- **MongoDB** installed and running locally, OR
- **MongoDB Atlas** account (free tier available)

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd bookit
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up MongoDB**

**Option A: Local MongoDB**
- Install MongoDB: https://www.mongodb.com/docs/manual/installation/
- Start MongoDB service:
  ```bash
  # macOS
  brew services start mongodb-community
  
  # Linux
  sudo systemctl start mongod
  
  # Windows
  # MongoDB runs as a service automatically
  ```

**Option B: MongoDB Atlas (Cloud)**
- Create free account at https://www.mongodb.com/cloud/atlas
- Create a cluster and get connection string
- Set environment variable (see below)

4. **Configure environment**

Create a `.env` file in the root directory:
```env
# For local MongoDB (default)
MONGODB_URI=mongodb://localhost:27017/bookit

# OR for MongoDB Atlas
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bookit

PORT=5000
```

5. **Run the application**
```bash
npm run dev
```

6. **Open your browser**
Navigate to `http://localhost:5000`

## 📁 Project Structure

```
bookit/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   │   ├── Navigation.tsx
│   │   │   ├── ExperienceCard.tsx
│   │   │   ├── SlotSelector.tsx
│   │   │   └── PriceSummary.tsx
│   │   ├── pages/         # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── ExperienceDetails.tsx
│   │   │   ├── Checkout.tsx
│   │   │   └── Result.tsx
│   │   └── App.tsx
│   └── index.html
├── server/                 # Backend Express application
│   ├── db.ts              # MongoDB connection
│   ├── models.ts          # Mongoose schemas
│   ├── routes.ts          # API endpoints
│   ├── seed.ts            # Database seeding
│   └── index.ts           # Server entry point
├── shared/                 # Shared types and schemas
│   └── schema.ts          # Zod validation schemas
└── package.json
```

## 🎨 Design System

The application follows a comprehensive design system with:
- **Typography**: Inter for UI, Poppins for headings
- **Colors**: Professional blue accent with semantic color tokens
- **Spacing**: Consistent 4px/8px/16px/24px spacing scale
- **Components**: Shadcn UI component library
- **Responsive**: Mobile-first with md/lg breakpoints

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/experiences` | List all experiences |
| GET | `/api/experiences/:id` | Get experience details |
| GET | `/api/experiences/:id/slots` | Get available slots |
| GET | `/api/slots/:id` | Get slot details |
| GET | `/api/bookings/:id` | Get booking confirmation |
| POST | `/api/bookings` | Create new booking |
| POST | `/api/promo/validate` | Validate promo code |

## 💳 Available Promo Codes

- **SAVE10** - 10% off your booking
- **FLAT100** - $100 flat discount
- **WELCOME25** - 25% off (new users)

## 🧪 Testing the Application

### Manual Testing Flow

1. **Homepage**: Browse the 9 available experiences
2. **Experience Details**: Click any experience to view details and available slots
3. **Select Slot**: Choose a date and time slot
4. **Checkout**: Fill in customer details (use test data)
5. **Apply Promo**: Try promo code "SAVE10" for 10% discount
6. **Complete Booking**: Submit the form
7. **Confirmation**: View booking details with booking ID

### Test Data Examples

```
Name: John Doe
Email: john@example.com
Phone: +1 234 567 8900
Promo Code: SAVE10
```

## 📱 Screenshots

### Home Page
Beautiful hero section with experience grid and search functionality

### Experience Details
Detailed information, image gallery, and slot selection calendar

### Checkout
User-friendly form with real-time price summary

### Booking Confirmation
Clear confirmation with booking ID and all details

## 🛠️ Technology Decisions

### Why MongoDB?
- Flexible schema for experience data
- Easy to add new fields without migrations
- Great performance for read-heavy operations
- Mongoose provides excellent TypeScript support

### Why TailwindCSS?
- Rapid UI development
- Consistent design system
- Small production bundle size
- Excellent responsive utilities

### Why TanStack Query?
- Automatic caching and revalidation
- Built-in loading and error states
- Optimistic updates support
- Perfect for data-heavy applications

## 🚢 Deployment

The application is designed to be deployed on platforms like:
- **Replit** (recommended for quick deployment)
- **Vercel** (frontend) + **Railway** (backend + MongoDB)
- **Render** (full-stack deployment)
- **AWS** / **DigitalOcean** (production scale)

### Environment Variables for Production

```env
MONGODB_URI=<your-production-mongodb-uri>
PORT=5000
NODE_ENV=production
```

## 🤝 Contributing

This project was built as a fullstack intern assignment. Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

MIT License - feel free to use this project for learning or portfolio purposes.

## 👤 Author

Built with ❤️ for the Fullstack Intern Assignment

---

**Happy Booking! 🎉**
