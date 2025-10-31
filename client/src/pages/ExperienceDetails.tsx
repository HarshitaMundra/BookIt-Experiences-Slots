import { useQuery } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { Navigation } from "@/components/Navigation";
import { SlotSelector } from "@/components/SlotSelector";
import { PriceSummary } from "@/components/PriceSummary";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  MapPin, Clock, Users, Star, CheckCircle2, 
  Calendar, ArrowLeft
} from "lucide-react";
import { useState } from "react";
import type { Experience, Slot } from "@shared/schema";

export default function ExperienceDetails() {
  const [, params] = useRoute("/experience/:id");
  const [, setLocation] = useLocation();
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [numberOfPeople, setNumberOfPeople] = useState(1);

  const { data: experience, isLoading: experienceLoading } = useQuery<Experience>({
    queryKey: [`/api/experiences/${params?.id}`],
    enabled: !!params?.id,
  });

  const { data: slots = [], isLoading: slotsLoading } = useQuery<Slot[]>({
    queryKey: [`/api/experiences/${params?.id}/slots`],
    enabled: !!params?.id,
  });

  const handleBookNow = () => {
    if (selectedSlot && experience) {
      setLocation(`/checkout?experienceId=${experience._id}&slotId=${selectedSlot._id}&people=${numberOfPeople}`);
    }
  };

  if (experienceLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
          <Skeleton className="h-[60vh] w-full rounded-xl mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-32 w-full" />
            </div>
            <Skeleton className="h-96" />
          </div>
        </div>
      </div>
    );
  }

  if (!experience) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 text-center">
          <p className="text-lg text-muted-foreground">Experience not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 space-y-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => setLocation("/")}
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Experiences
        </Button>

        {/* Hero Image */}
        <div className="relative h-[50vh] md:h-[60vh] rounded-xl overflow-hidden">
          <img
            src={experience.imageUrl}
            alt={experience.title}
            className="w-full h-full object-cover"
            data-testid="img-experience-hero"
          />
          <div className="absolute top-4 left-4">
            <Badge className="bg-background/90 backdrop-blur-sm text-foreground border-border">
              {experience.category}
            </Badge>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title and Location */}
            <div className="space-y-3">
              <h1 className="font-heading text-4xl md:text-5xl font-bold" data-testid="text-experience-title">
                {experience.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span data-testid="text-experience-location">{experience.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{experience.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>Max {experience.maxGroupSize} people</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium text-foreground">{experience.rating.toFixed(1)}</span>
                  <span>({experience.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <Card className="p-6">
              <h2 className="font-heading font-semibold text-xl mb-3">About this experience</h2>
              <p className="text-muted-foreground leading-relaxed" data-testid="text-experience-description">
                {experience.description}
              </p>
            </Card>

            {/* Highlights */}
            <Card className="p-6">
              <h2 className="font-heading font-semibold text-xl mb-4">Highlights</h2>
              <ul className="space-y-2">
                {experience.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* What's Included */}
            <Card className="p-6">
              <h2 className="font-heading font-semibold text-xl mb-4">What's included</h2>
              <ul className="space-y-2">
                {experience.included.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Additional Info */}
            <Card className="p-6 space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Meeting Point</h3>
                <p className="text-muted-foreground">{experience.meetingPoint}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Cancellation Policy</h3>
                <p className="text-muted-foreground">{experience.cancellationPolicy}</p>
              </div>
            </Card>
          </div>

          {/* Right Column - Booking */}
          <div className="space-y-6">
            {/* Slot Selection */}
            {slotsLoading ? (
              <Skeleton className="h-96" />
            ) : (
              <SlotSelector
                slots={slots}
                selectedSlot={selectedSlot}
                onSlotSelect={setSelectedSlot}
              />
            )}

            {/* Number of People */}
            {selectedSlot && (
              <Card className="p-6 space-y-4">
                <h3 className="font-heading font-semibold text-lg">Number of People</h3>
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setNumberOfPeople(Math.max(1, numberOfPeople - 1))}
                    disabled={numberOfPeople <= 1}
                    data-testid="button-decrease-people"
                  >
                    -
                  </Button>
                  <span className="font-semibold text-xl" data-testid="text-number-people">
                    {numberOfPeople}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setNumberOfPeople(Math.min(selectedSlot.availableSpots, numberOfPeople + 1))}
                    disabled={numberOfPeople >= selectedSlot.availableSpots}
                    data-testid="button-increase-people"
                  >
                    +
                  </Button>
                </div>
              </Card>
            )}

            {/* Price Summary */}
            {selectedSlot && (
              <>
                <PriceSummary
                  basePrice={experience.pricePerPerson}
                  numberOfPeople={numberOfPeople}
                  className="sticky top-24"
                />

                <Button
                  onClick={handleBookNow}
                  className="w-full"
                  size="lg"
                  data-testid="button-book-now"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Continue to Checkout
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
