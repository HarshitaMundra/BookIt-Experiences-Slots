import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle2, Calendar, Clock, Users, 
  Mail, Phone, MapPin, Home
} from "lucide-react";
import type { Booking, Experience, Slot } from "@shared/schema";
import { format } from "date-fns";
import successImage from "@assets/generated_images/Booking_success_confirmation_illustration_6b0093fc.png";

export default function Result() {
  const [, setLocation] = useLocation();

  const params = new URLSearchParams(window.location.search);
  const bookingId = params.get("bookingId");

  const { data: booking, isLoading: bookingLoading } = useQuery<Booking>({
    queryKey: [`/api/bookings/${bookingId}`],
    enabled: !!bookingId,
  });

  const { data: experience, isLoading: experienceLoading } = useQuery<Experience>({
    queryKey: [`/api/experiences/${booking?.experienceId}`],
    enabled: !!booking?.experienceId,
  });

  const { data: slot, isLoading: slotLoading } = useQuery<Slot>({
    queryKey: [`/api/slots/${booking?.slotId}`],
    enabled: !!booking?.slotId,
  });

  if (bookingLoading || experienceLoading || slotLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 py-16">
          <div className="text-center space-y-6">
            <Skeleton className="h-32 w-32 mx-auto rounded-full" />
            <Skeleton className="h-12 w-64 mx-auto" />
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!booking || !experience || !slot) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 py-16 text-center">
          <p className="text-lg text-muted-foreground">Booking not found</p>
          <Button onClick={() => setLocation("/")} className="mt-6">
            <Home className="h-4 w-4 mr-2" />
            Go to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center space-y-6 mb-12">
          {/* Success Icon */}
          <div className="inline-block animate-in zoom-in duration-500">
            <img
              src={successImage}
              alt="Success"
              className="w-32 h-32 mx-auto"
            />
          </div>

          {/* Success Message */}
          <div className="space-y-2">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-green-600">
              Booking Confirmed!
            </h1>
            <p className="text-lg text-muted-foreground">
              Your adventure is all set. We've sent a confirmation email to{" "}
              <span className="font-medium text-foreground">{booking.customerEmail}</span>
            </p>
          </div>

          {/* Booking ID */}
          <div className="inline-flex items-center gap-2 bg-muted px-4 py-2 rounded-lg">
            <span className="text-sm text-muted-foreground">Booking ID:</span>
            <code className="font-mono font-semibold text-foreground" data-testid="text-booking-id">
              {booking._id}
            </code>
          </div>
        </div>

        {/* Booking Details Card */}
        <Card className="p-8 space-y-6">
          {/* Experience Info */}
          <div className="flex gap-4">
            <img
              src={experience.imageUrl}
              alt={experience.title}
              className="w-24 h-24 object-cover rounded-lg"
              data-testid="img-experience"
            />
            <div className="flex-1">
              <Badge className="mb-2">{experience.category}</Badge>
              <h2 className="font-heading font-semibold text-2xl" data-testid="text-experience-title">
                {experience.title}
              </h2>
              <div className="flex items-center gap-1 text-muted-foreground mt-1">
                <MapPin className="h-4 w-4" />
                <span>{experience.location}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Booking Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                Schedule
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-semibold" data-testid="text-booking-date">
                      {format(new Date(slot.date), "EEEE, MMMM d, yyyy")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Time</p>
                    <p className="font-semibold" data-testid="text-booking-time">{slot.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Guests</p>
                    <p className="font-semibold" data-testid="text-booking-guests">
                      {booking.numberOfPeople} {booking.numberOfPeople === 1 ? "person" : "people"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                Contact Information
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-semibold" data-testid="text-customer-name">{booking.customerName}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-semibold text-sm break-all" data-testid="text-customer-email">
                      {booking.customerEmail}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-semibold" data-testid="text-customer-phone">{booking.customerPhone}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Price Breakdown */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
              Payment Summary
            </h3>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  ₹{booking.basePrice} × {booking.numberOfPeople} {booking.numberOfPeople === 1 ? "person" : "people"}
                </span>
                <span className="font-medium">
                  ₹{(booking.basePrice * booking.numberOfPeople).toFixed(2)}
                </span>
              </div>

              {booking.discount > 0 && booking.promoCode && (
                <div className="flex justify-between text-sm">
                  <span className="text-green-600">
                    Discount ({booking.promoCode})
                  </span>
                  <span className="font-medium text-green-600">
                    -₹{booking.discount.toFixed(2)}
                  </span>
                </div>
              )}

              <Separator />

              <div className="flex justify-between items-baseline pt-2">
                <span className="font-semibold text-lg">Total Paid</span>
                <span className="font-heading font-bold text-3xl" data-testid="text-total-price">
                  ₹{booking.totalPrice.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {booking.specialRequests && (
            <>
              <Separator />
              <div className="space-y-2">
                <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                  Special Requests
                </h3>
                <p className="text-muted-foreground">{booking.specialRequests}</p>
              </div>
            </>
          )}
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Button
            size="lg"
            className="flex-1"
            onClick={() => setLocation("/")}
            data-testid="button-book-another"
          >
            <Home className="h-4 w-4 mr-2" />
            Book Another Experience
          </Button>
        </div>
      </div>
    </div>
  );
}
