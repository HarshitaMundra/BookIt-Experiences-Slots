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

  // Image mappings - using Pexels for royalty-free images (more reliable)
  const imageMap = {
    tajMahal: "https://images.pexels.com/photos/1583339/pexels-photo-1583339.jpeg?auto=compress&cs=tinysrgb&w=800",
    keralaBackwaters: "https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg?auto=compress&cs=tinysrgb&w=800",
    jaipur: "https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg?auto=compress&cs=tinysrgb&w=800",
    goa: "https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800",
    varanasi: "https://images.pexels.com/photos/7919/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
    himalayas: "https://images.pexels.com/photos/1193743/pexels-photo-1193743.jpeg?auto=compress&cs=tinysrgb&w=800",
    rajasthan: "https://images.pexels.com/photos/1029243/pexels-photo-1029243.jpeg?auto=compress&cs=tinysrgb&w=800",
    rishikesh: "https://images.pexels.com/photos/3408354/pexels-photo-3408354.jpeg?auto=compress&cs=tinysrgb&w=800",
    udaipur: "https://images.pexels.com/photos/3881104/pexels-photo-3881104.jpeg?auto=compress&cs=tinysrgb&w=800",
    mysore: "https://images.pexels.com/photos/10715708/pexels-photo-10715708.jpeg?auto=compress&cs=tinysrgb&w=800",
    hampi: "https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg?auto=compress&cs=tinysrgb&w=800",
    andaman: "https://images.pexels.com/photos/994605/pexels-photo-994605.jpeg?auto=compress&cs=tinysrgb&w=800",
  };

  // Create Experiences - Featuring Amazing Indian Tourist Destinations
  const experiences = await ExperienceModel.insertMany([
    {
      title: "Taj Mahal Sunrise Tour with Breakfast",
      description: "Experience the breathtaking beauty of the Taj Mahal at sunrise, when the monument glows in golden light. This guided tour includes skip-the-line access, a professional guide who will share the fascinating history and love story behind this UNESCO World Heritage Site. After the tour, enjoy a traditional Indian breakfast at a local restaurant. Witness one of the Seven Wonders of the World in the most magical light.",
      shortDescription: "Visit the iconic Taj Mahal at sunrise with a local expert guide",
      location: "Agra, Uttar Pradesh",
      category: "Culture",
      duration: "5 hours",
      pricePerPerson: 3750,
      rating: 4.9,
      reviewCount: 2847,
      imageUrl: imageMap.tajMahal,
      highlights: [
        "Skip-the-line entry to Taj Mahal",
        "Expert guide sharing history and stories",
        "Witness sunrise over the monument",
        "Traditional Indian breakfast included"
      ],
      included: [
        "Professional tour guide",
        "Taj Mahal entry tickets",
        "Traditional breakfast",
        "Hotel pickup and drop-off",
        "Bottled water"
      ],
      meetingPoint: "Hotel pickup from Agra city center",
      cancellationPolicy: "Free cancellation up to 24 hours before the tour",
      maxGroupSize: 15,
    },
    {
      title: "Kerala Backwaters Houseboat Cruise",
      description: "Glide through the serene backwaters of Kerala on a traditional houseboat. This full-day cruise takes you through lush coconut groves, rice paddies, and picturesque villages. Enjoy freshly prepared Kerala cuisine onboard while watching local life unfold along the waterways. Perfect for experiencing the tranquil beauty of God's Own Country.",
      shortDescription: "Cruise through scenic backwaters on a traditional Kerala houseboat",
      location: "Alleppey, Kerala",
      category: "Water Sports",
      duration: "6 hours",
      pricePerPerson: 7000,
      rating: 4.8,
      reviewCount: 1523,
      imageUrl: imageMap.keralaBackwaters,
      highlights: [
        "Traditional Kerala houseboat experience",
        "Authentic Kerala lunch on board",
        "Scenic views of backwaters and villages",
        "Spot local wildlife and birds"
      ],
      included: [
        "Houseboat rental with crew",
        "Traditional Kerala lunch",
        "Welcome drinks and snacks",
        "Life jackets",
        "Scenic route through canals"
      ],
      meetingPoint: "Alleppey Boat Jetty",
      cancellationPolicy: "Free cancellation up to 48 hours before departure",
      maxGroupSize: 12,
    },
    {
      title: "Jaipur Pink City Heritage Walk",
      description: "Explore the magnificent Pink City of Jaipur with an expert local guide. Walk through bustling bazaars, visit stunning palaces, and discover hidden gems in the old city. Learn about Rajasthani culture, architecture, and royal history while experiencing the vibrant colors and flavors of this incredible city.",
      shortDescription: "Discover Jaipur's royal heritage and vibrant markets with a local guide",
      location: "Jaipur, Rajasthan",
      category: "Culture",
      duration: "4 hours",
      pricePerPerson: 2900,
      rating: 4.7,
      reviewCount: 982,
      imageUrl: imageMap.jaipur,
      highlights: [
        "Visit City Palace and Hawa Mahal",
        "Explore traditional bazaars",
        "Learn about Rajput history",
        "Photo opportunities at colorful streets"
      ],
      included: [
        "Expert local guide",
        "Entry to City Palace",
        "Traditional chai break",
        "Walking tour map",
        "Historical insights"
      ],
      meetingPoint: "Hawa Mahal, Jaipur",
      cancellationPolicy: "Free cancellation up to 24 hours in advance",
      maxGroupSize: 15,
    },
    {
      title: "Goa Beach Water Sports Adventure",
      description: "Experience the thrill of Goa's water sports scene! This action-packed experience includes parasailing, jet skiing, banana boat rides, and more. Enjoy the beautiful beaches of Goa while getting your adrenaline pumping. Perfect for adventure seekers and groups looking for fun in the sun.",
      shortDescription: "Thrilling water sports adventure at Goa's beautiful beaches",
      location: "Calangute Beach, Goa",
      category: "Water Sports",
      duration: "3 hours",
      pricePerPerson: 5400,
      rating: 4.6,
      reviewCount: 1245,
      imageUrl: imageMap.goa,
      highlights: [
        "Parasailing with ocean views",
        "High-speed jet skiing",
        "Fun banana boat rides",
        "All safety equipment provided"
      ],
      included: [
        "All water sports activities",
        "Safety equipment and life jackets",
        "Professional instructors",
        "Insurance coverage",
        "Changing room access"
      ],
      meetingPoint: "Calangute Beach water sports center",
      cancellationPolicy: "Free cancellation up to 24 hours before activity",
      maxGroupSize: 20,
    },
    {
      title: "Varanasi Ganga Aarti Evening Ceremony",
      description: "Witness the mesmerizing Ganga Aarti ceremony on the ghats of Varanasi, one of India's most spiritual cities. This evening tour includes a boat ride on the Ganges River, visits to ancient temples, and a front-row view of the spectacular fire ceremony. Experience the spiritual heart of India in this unforgettable evening.",
      shortDescription: "Experience the spiritual Ganga Aarti ceremony in the holy city",
      location: "Varanasi, Uttar Pradesh",
      category: "Culture",
      duration: "3 hours",
      pricePerPerson: 2500,
      rating: 5.0,
      reviewCount: 2156,
      imageUrl: imageMap.varanasi,
      highlights: [
        "Boat ride on the sacred Ganges",
        "Witness spectacular Ganga Aarti",
        "Visit ancient temples",
        "Experience spiritual atmosphere"
      ],
      included: [
        "Private boat ride",
        "Experienced guide",
        "Temple visits",
        "Aarti viewing spot",
        "Flower offerings for Ganga"
      ],
      meetingPoint: "Dashashwamedh Ghat",
      cancellationPolicy: "Free cancellation up to 12 hours in advance",
      maxGroupSize: 10,
    },
    {
      title: "Himalayan Trekking Adventure in Manali",
      description: "Embark on a breathtaking trek through the Himalayan foothills. This guided trek takes you through pine forests, apple orchards, and mountain villages with stunning views of snow-capped peaks. Suitable for beginners to intermediate trekkers, this adventure combines nature, culture, and mountain beauty.",
      shortDescription: "Trek through stunning Himalayan landscapes with expert guides",
      location: "Manali, Himachal Pradesh",
      category: "Adventure",
      duration: "8 hours",
      pricePerPerson: 6200,
      rating: 4.9,
      reviewCount: 687,
      imageUrl: imageMap.himalayas,
      highlights: [
        "Panoramic Himalayan mountain views",
        "Trek through pine forests",
        "Visit traditional mountain villages",
        "Packed mountain lunch included"
      ],
      included: [
        "Professional trekking guide",
        "Trekking equipment",
        "Packed lunch and snacks",
        "First aid kit",
        "Hotel pickup and drop-off"
      ],
      meetingPoint: "Manali town center",
      cancellationPolicy: "Free cancellation up to 48 hours before trek",
      maxGroupSize: 12,
    },
    {
      title: "Rajasthan Desert Safari with Camel Ride",
      description: "Experience the magic of the Thar Desert with a thrilling camel safari. Watch a stunning desert sunset, enjoy traditional Rajasthani folk performances, and savor an authentic dinner under the stars. This cultural experience offers a glimpse into desert life and Rajasthani traditions.",
      shortDescription: "Desert camel safari with cultural performances and dinner",
      location: "Jaisalmer, Rajasthan",
      category: "Adventure",
      duration: "5 hours",
      pricePerPerson: 4600,
      rating: 4.8,
      reviewCount: 1432,
      imageUrl: imageMap.rajasthan,
      highlights: [
        "Camel ride through sand dunes",
        "Spectacular desert sunset",
        "Traditional folk music and dance",
        "Rajasthani dinner under stars"
      ],
      included: [
        "Camel safari with guide",
        "Cultural performances",
        "Traditional Rajasthani dinner",
        "Campfire experience",
        "Transportation to desert"
      ],
      meetingPoint: "Jaisalmer Fort entrance",
      cancellationPolicy: "Free cancellation up to 24 hours before safari",
      maxGroupSize: 18,
    },
    {
      title: "Rishikesh River Rafting Adventure",
      description: "Experience the thrill of white water rafting on the holy Ganges River in Rishikesh. Navigate through exciting rapids while surrounded by stunning Himalayan scenery. This adventure is perfect for both beginners and experienced rafters, with professional guides ensuring safety throughout the journey.",
      shortDescription: "Thrilling white water rafting on the Ganges River",
      location: "Rishikesh, Uttarakhand",
      category: "Adventure",
      duration: "4 hours",
      pricePerPerson: 4200,
      rating: 4.9,
      reviewCount: 1876,
      imageUrl: imageMap.rishikesh,
      highlights: [
        "Navigate exciting Ganges rapids",
        "Stunning Himalayan mountain views",
        "Professional rafting guides",
        "Safety equipment and training"
      ],
      included: [
        "Rafting equipment and life jackets",
        "Professional river guides",
        "Safety briefing",
        "Riverside refreshments",
        "Transportation from Rishikesh"
      ],
      meetingPoint: "Rishikesh rafting point",
      cancellationPolicy: "Free cancellation up to 24 hours before rafting",
      maxGroupSize: 16,
    },
    {
      title: "Udaipur Lake Palace Sunset Cruise",
      description: "Sail on the beautiful Lake Pichola and witness a magical sunset over Udaipur's stunning palaces. This romantic boat cruise offers spectacular views of the City Palace, Jag Mandir, and the famous Lake Palace. Enjoy traditional Rajasthani snacks while learning about the royal history of this enchanting city.",
      shortDescription: "Romantic sunset cruise on Lake Pichola with palace views",
      location: "Udaipur, Rajasthan",
      category: "Culture",
      duration: "2 hours",
      pricePerPerson: 3300,
      rating: 4.8,
      reviewCount: 1654,
      imageUrl: imageMap.udaipur,
      highlights: [
        "Sunset views over Lake Pichola",
        "See Lake Palace and City Palace",
        "Traditional Rajasthani snacks",
        "Professional guide narration"
      ],
      included: [
        "Boat cruise on Lake Pichola",
        "Traditional snacks and beverages",
        "Guide with historical insights",
        "Life jackets",
        "Hotel pickup option"
      ],
      meetingPoint: "City Palace boat jetty",
      cancellationPolicy: "Free cancellation up to 12 hours in advance",
      maxGroupSize: 25,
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
      code: "FLAT500",
      discountType: "fixed",
      discountValue: 500,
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
