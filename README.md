# BookIt: Experiences & Slots 🎫

A beautiful fullstack travel booking platform featuring amazing Indian tourist destinations. Users can discover experiences, select time slots, and complete bookings seamlessly with prices in Indian Rupees (₹).

## ✨ Features

- **Browse Indian Experiences**: Explore 9+ unique activities across incredible Indian destinations
  - Taj Mahal Sunrise Tour
  - Kerala Backwaters Houseboat Cruise
  - Jaipur Pink City Heritage Walk
  - Goa Beach Water Sports
  - Varanasi Ganga Aarti Ceremony
  - Himalayan Trekking in Manali
  - Rajasthan Desert Safari
  - Rishikesh River Rafting
  - Udaipur Lake Palace Cruise
- **Real-time Availability**: See available time slots with capacity tracking
- **Smart Booking**: Prevent double-booking with atomic slot updates
- **Promo Codes**: Apply discount codes (SAVE10, FLAT500, WELCOME25)
- **Indian Pricing**: All prices displayed in Indian Rupees (₹)
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Beautiful UI**: Clean, modern interface following best design practices
- **Live Images**: High-quality images from Pexels (royalty-free)

## 🚀 Quick Start

### For VS Code Users (Recommended)

#### Prerequisites
- **Node.js** 18 or higher ([Download here](https://nodejs.org/))
- **VS Code** ([Download here](https://code.visualstudio.com/))
- No MongoDB installation needed (uses in-memory database by default)

#### Installation Steps

1. **Download the Project**
   - If on Replit: Download the project as a ZIP file from the project menu
   - Extract the ZIP file to your preferred location
   - OR clone from GitHub: `git clone <your-repo-url>`

2. **Open in VS Code**
   ```bash
   cd bookit
   code .
   ```

3. **Install Dependencies**
   
   Open VS Code Terminal (`` Ctrl+` `` or `` Cmd+` ``) and run:
   ```bash
   npm install
   ```
   
   This will install all required packages (may take 2-3 minutes)

4. **Run the Application**
   ```bash
   npm run dev
   ```
   
   You should see:
   ```
   ✅ Connected to MongoDB (in-memory)
   Seeding database...
   ✅ Created 9 experiences
   🎉 Database seeding complete!
   serving on port 5000
   ```

5. **Open in Browser**
   
   Navigate to: `http://localhost:5000`
   
   The application will automatically:
   - Create an in-memory MongoDB database
   - Seed it with 9 Indian travel experiences
   - Load all images from Pexels (internet required)

### Using MongoDB (Optional)

By default, the app uses an in-memory database (perfect for development). To use a real MongoDB:

**Option A: Local MongoDB**
```bash
# Install MongoDB from https://www.mongodb.com/docs/manual/installation/

# Create .env file in root directory:
echo "MONGODB_URI=mongodb://localhost:27017/bookit" > .env
echo "PORT=5000" >> .env

# Start MongoDB service and run app
npm run dev
```

**Option B: MongoDB Atlas (Cloud - Free)**
```bash
# 1. Create free account at https://www.mongodb.com/cloud/atlas
# 2. Create cluster and get connection string
# 3. Create .env file:
echo "MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bookit" > .env
echo "PORT=5000" >> .env

# Run app
npm run dev
```

### Troubleshooting

**Port 5000 already in use?**
```bash
# Find and kill the process
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux  
lsof -ti:5000 | xargs kill -9
```

**Dependencies installation fails?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Images not loading?**
- Make sure you have internet connection (images load from Pexels CDN)
- Check browser console for errors
- Try refreshing the page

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
- **FLAT500** - ₹500 flat discount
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
