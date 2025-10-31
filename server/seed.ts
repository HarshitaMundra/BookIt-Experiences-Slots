import { ExperienceModel, SlotModel, PromoCodeModel } from "./models";
import { addDays, format } from "date-fns";

export async function seedDatabase() {
  // Check if already seeded
  const experienceCount = await ExperienceModel.countDocuments();
  if (experienceCount > 0) {
    console.log("Database already seeded");
    return;
  }

  console.log("Seeding database...");

  // Image mappings - using Unsplash for royalty-free images
  const imageMap = {
    kayaking: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    cooking: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80",
    paragliding: "https://images.unsplash.com/photo-1582825431513-0c87413b1f1e?w=800&q=80",
    cityTour: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80",
    scuba: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
    wine: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80",
    biking: "https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=800&q=80",
    yoga: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    balloon: "https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?w=800&q=80",
  };

  // Create Experiences
  const experiences = await ExperienceModel.insertMany([
    {
      title: "Tropical Kayaking Adventure",
      description: "Paddle through crystal-clear turquoise waters and explore hidden caves and limestone formations. This guided kayaking tour takes you to some of the most beautiful spots along the coast. You'll have opportunities to swim, snorkel, and discover marine life in their natural habitat. Perfect for both beginners and experienced paddlers.",
      shortDescription: "Explore hidden caves and pristine waters on this guided kayaking tour",
      location: "Phuket, Thailand",
      category: "Water Sports",
      duration: "4 hours",
      pricePerPerson: 89,
      rating: 4.8,
      reviewCount: 342,
      imageUrl: imageMap.kayaking,
      highlights: [
        "Paddle through stunning limestone caves",
        "Swim in crystal-clear tropical waters",
        "Spot exotic marine life while snorkeling",
        "Professional guide and safety equipment included"
      ],
      included: [
        "Kayak and safety equipment",
        "Professional guide",
        "Snorkeling gear",
        "Light refreshments",
        "Hotel pickup and drop-off"
      ],
      meetingPoint: "Ao Po Grand Marina, Phuket",
      cancellationPolicy: "Free cancellation up to 24 hours before the activity starts",
      maxGroupSize: 12,
    },
    {
      title: "Authentic Italian Cooking Class",
      description: "Learn to cook traditional Italian dishes from a local chef in a charming rustic kitchen. This hands-on experience will teach you the secrets of making fresh pasta, authentic sauces, and classic desserts. You'll prepare a complete three-course meal using fresh, local ingredients and enjoy your creations with wine pairings.",
      shortDescription: "Master traditional Italian cuisine with a local chef",
      location: "Rome, Italy",
      category: "Food & Drink",
      duration: "3.5 hours",
      pricePerPerson: 125,
      rating: 4.9,
      reviewCount: 587,
      imageUrl: imageMap.cooking,
      highlights: [
        "Hands-on cooking with expert chef",
        "Learn to make fresh pasta from scratch",
        "Prepare a full three-course Italian meal",
        "Enjoy your meal with wine pairings"
      ],
      included: [
        "All ingredients and cooking equipment",
        "Expert chef instruction",
        "Recipe cards to take home",
        "Full meal with wine pairings",
        "Apron and chef's hat"
      ],
      meetingPoint: "Via del Corso, 126, Rome",
      cancellationPolicy: "Free cancellation up to 48 hours before the class",
      maxGroupSize: 10,
    },
    {
      title: "Coastal Paragliding Experience",
      description: "Soar above stunning coastlines and experience the thrill of paragliding with certified instructors. Take off from mountain peaks and glide peacefully over beaches, cliffs, and turquoise waters. This tandem flight is perfect for first-timers and includes all safety equipment and pre-flight training.",
      shortDescription: "Fly over breathtaking coastal landscapes on a tandem paragliding flight",
      location: "Ölüdeniz, Turkey",
      category: "Adventure",
      duration: "2 hours",
      pricePerPerson: 175,
      rating: 5.0,
      reviewCount: 891,
      imageUrl: imageMap.paragliding,
      highlights: [
        "Tandem flight with certified instructor",
        "Breathtaking aerial views of the coast",
        "Photos and videos of your flight",
        "Safe landing on the beach"
      ],
      included: [
        "All paragliding equipment",
        "Certified tandem pilot",
        "Safety briefing and training",
        "Flight photos and videos",
        "Insurance coverage"
      ],
      meetingPoint: "Babadağ Cable Car Station",
      cancellationPolicy: "Weather-dependent. Full refund if cancelled due to weather conditions",
      maxGroupSize: 6,
    },
    {
      title: "Historic City Walking Tour",
      description: "Explore the rich history and stunning architecture of a European old town with a knowledgeable local guide. Walk through cobblestone streets, visit hidden courtyards, and discover stories behind famous landmarks. This intimate small-group tour offers insider knowledge and photo opportunities at every turn.",
      shortDescription: "Discover hidden gems and historic landmarks with a local expert",
      location: "Prague, Czech Republic",
      category: "Culture",
      duration: "3 hours",
      pricePerPerson: 45,
      rating: 4.7,
      reviewCount: 1243,
      imageUrl: imageMap.cityTour,
      highlights: [
        "Small group for personalized experience",
        "Visit iconic landmarks and hidden spots",
        "Learn fascinating historical stories",
        "Professional local guide"
      ],
      included: [
        "Expert local guide",
        "Skip-the-line access to select sites",
        "Historical anecdotes and stories",
        "Map of the city"
      ],
      meetingPoint: "Old Town Square, Prague",
      cancellationPolicy: "Free cancellation up to 24 hours in advance",
      maxGroupSize: 15,
    },
    {
      title: "Tropical Scuba Diving Adventure",
      description: "Dive into an underwater paradise and explore vibrant coral reefs teeming with tropical fish. This guided scuba diving experience is suitable for both beginners and certified divers. You'll visit multiple dive sites and have the chance to see sea turtles, reef sharks, and colorful marine life in their natural environment.",
      shortDescription: "Explore vibrant coral reefs and encounter amazing marine life",
      location: "Great Barrier Reef, Australia",
      category: "Water Sports",
      duration: "5 hours",
      pricePerPerson: 195,
      rating: 4.9,
      reviewCount: 756,
      imageUrl: imageMap.scuba,
      highlights: [
        "Visit multiple pristine dive sites",
        "See sea turtles and tropical fish",
        "Professional diving instruction",
        "All equipment provided"
      ],
      included: [
        "Full scuba diving equipment",
        "PADI certified instructor",
        "Boat transportation",
        "Light lunch and refreshments",
        "Underwater photos"
      ],
      meetingPoint: "Cairns Marina, Queensland",
      cancellationPolicy: "Free cancellation up to 48 hours before departure",
      maxGroupSize: 10,
    },
    {
      title: "Vineyard Wine Tasting Experience",
      description: "Spend an afternoon at a prestigious vineyard learning about wine production and sampling premium wines. Tour the beautiful vineyard estate, explore the wine cellars, and enjoy a guided tasting of carefully selected wines paired with local cheeses and gourmet bites. A sommelier will share insights into the wine-making process and help you discover new favorites.",
      shortDescription: "Sample premium wines at a beautiful vineyard estate",
      location: "Bordeaux, France",
      category: "Food & Drink",
      duration: "3 hours",
      pricePerPerson: 95,
      rating: 4.8,
      reviewCount: 423,
      imageUrl: imageMap.wine,
      highlights: [
        "Tour of historic vineyard and cellars",
        "Guided tasting of 6 premium wines",
        "Cheese and charcuterie pairings",
        "Learn from expert sommelier"
      ],
      included: [
        "Vineyard and cellar tour",
        "Wine tasting (6 wines)",
        "Cheese and charcuterie board",
        "Expert sommelier guide",
        "Souvenir wine glass"
      ],
      meetingPoint: "Château Margaux, Bordeaux",
      cancellationPolicy: "Free cancellation up to 72 hours in advance",
      maxGroupSize: 20,
    },
    {
      title: "Mountain Biking Trail Adventure",
      description: "Ride through scenic forest trails and challenging terrain on this guided mountain biking adventure. Suitable for intermediate to advanced riders, this experience takes you through lush forests, across streams, and up to breathtaking viewpoints. All equipment is provided, and guides ensure a safe and thrilling ride.",
      shortDescription: "Conquer forest trails on an exciting mountain biking expedition",
      location: "Whistler, Canada",
      category: "Adventure",
      duration: "4 hours",
      pricePerPerson: 110,
      rating: 4.7,
      reviewCount: 312,
      imageUrl: imageMap.biking,
      highlights: [
        "Ride through stunning forest trails",
        "Professional-grade mountain bikes",
        "Experienced guide and support",
        "Multiple difficulty options"
      ],
      included: [
        "High-quality mountain bike",
        "Helmet and safety gear",
        "Professional guide",
        "Trail snacks and water",
        "First aid support"
      ],
      meetingPoint: "Whistler Village, British Columbia",
      cancellationPolicy: "Free cancellation up to 24 hours before the ride",
      maxGroupSize: 8,
    },
    {
      title: "Beach Sunrise Yoga Retreat",
      description: "Start your day with peace and mindfulness at a beautiful beach yoga session. This rejuvenating experience includes a guided meditation, flowing yoga practice, and breathing exercises, all set against the backdrop of a stunning sunrise. Suitable for all levels, from beginners to experienced yogis. Mats and props provided.",
      shortDescription: "Find inner peace with yoga and meditation at sunrise",
      location: "Bali, Indonesia",
      category: "Wellness",
      duration: "2 hours",
      pricePerPerson: 55,
      rating: 4.9,
      reviewCount: 678,
      imageUrl: imageMap.yoga,
      highlights: [
        "Yoga practice at sunrise on the beach",
        "Guided meditation session",
        "Breathing exercises and mindfulness",
        "Suitable for all skill levels"
      ],
      included: [
        "Yoga mat and props",
        "Expert yoga instructor",
        "Fresh tropical fruit and tea",
        "Meditation guidance",
        "Beach access"
      ],
      meetingPoint: "Sanur Beach, Bali",
      cancellationPolicy: "Free cancellation up to 12 hours in advance",
      maxGroupSize: 25,
    },
    {
      title: "Hot Air Balloon Sunrise Flight",
      description: "Experience the magic of floating above picturesque landscapes in a hot air balloon at sunrise. This unforgettable journey offers panoramic views of rolling hills, patchwork fields, and distant mountains. The flight includes a traditional champagne toast upon landing and a commemorative flight certificate. Truly a once-in-a-lifetime experience.",
      shortDescription: "Float above stunning landscapes at sunrise in a hot air balloon",
      location: "Cappadocia, Turkey",
      category: "Adventure",
      duration: "3 hours",
      pricePerPerson: 225,
      rating: 5.0,
      reviewCount: 1567,
      imageUrl: imageMap.balloon,
      highlights: [
        "Sunrise flight over magical landscapes",
        "Panoramic views from 3,000 feet",
        "Champagne toast upon landing",
        "Flight certificate and photos"
      ],
      included: [
        "1-hour balloon flight",
        "Hotel pickup and drop-off",
        "Pre-flight refreshments",
        "Champagne toast",
        "Flight certificate and digital photos"
      ],
      meetingPoint: "Hotel pickup from Göreme area",
      cancellationPolicy: "Weather-dependent. Full refund if flight is cancelled",
      maxGroupSize: 16,
    },
  ]);

  console.log(`✅ Created ${experiences.length} experiences`);

  // Create slots for each experience (next 14 days)
  const slots = [];
  const today = new Date();
  
  for (const experience of experiences) {
    const timeSlotsPerDay = experience.category === "Wellness" ? ["06:00", "17:30"] : ["09:00", "14:00"];
    
    for (let dayOffset = 0; dayOffset < 14; dayOffset++) {
      const date = format(addDays(today, dayOffset), "yyyy-MM-dd");
      
      for (const time of timeSlotsPerDay) {
        const totalSpots = Math.floor(experience.maxGroupSize * 0.8);
        const bookedSpots = dayOffset < 2 ? Math.floor(Math.random() * totalSpots * 0.3) : 0;
        const availableSpots = totalSpots - bookedSpots;
        
        slots.push({
          experienceId: String(experience._id),
          date,
          time,
          availableSpots,
          totalSpots,
          isAvailable: availableSpots > 0,
        });
      }
    }
  }

  await SlotModel.insertMany(slots);
  console.log(`✅ Created ${slots.length} slots`);

  // Create promo codes
  await PromoCodeModel.insertMany([
    {
      code: "SAVE10",
      discountType: "percentage",
      discountValue: 10,
      isActive: true,
    },
    {
      code: "FLAT100",
      discountType: "fixed",
      discountValue: 100,
      isActive: true,
    },
    {
      code: "WELCOME25",
      discountType: "percentage",
      discountValue: 25,
      isActive: true,
    },
  ]);

  console.log("✅ Created promo codes");
  console.log("🎉 Database seeding complete!");
}
