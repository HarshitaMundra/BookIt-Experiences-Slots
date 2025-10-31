import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Navigation } from "@/components/Navigation";
import { PriceSummary } from "@/components/PriceSummary";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { apiRequest } from "@/lib/queryClient";
import { checkoutFormSchema, type CheckoutFormData, type Experience, type Slot, type Booking } from "@shared/schema";
import { ArrowLeft, Tag, Loader2 } from "lucide-react";
import { format } from "date-fns";

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [promoApplied, setPromoApplied] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [promoCodeInput, setPromoCodeInput] = useState("");

  // Get query params
  const params = new URLSearchParams(window.location.search);
  const experienceId = params.get("experienceId");
  const slotId = params.get("slotId");
  const numberOfPeople = parseInt(params.get("people") || "1");

  const { data: experience, isLoading: experienceLoading } = useQuery<Experience>({
    queryKey: [`/api/experiences/${experienceId}`],
    enabled: !!experienceId,
  });

  const { data: slot, isLoading: slotLoading } = useQuery<Slot>({
    queryKey: [`/api/slots/${slotId}`],
    enabled: !!slotId,
  });

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      numberOfPeople: numberOfPeople,
      specialRequests: "",
      promoCode: "",
    },
  });

  const validatePromoMutation = useMutation({
    mutationFn: async (code: string) => {
      return await apiRequest<{ valid: boolean; discountType?: string; discountValue?: number; error?: string }>("POST", "/api/promo/validate", { code });
    },
    onSuccess: (data) => {
      if (data.valid && data.discountValue) {
        const basePrice = (experience?.pricePerPerson || 0) * numberOfPeople;
        const discountAmount = data.discountType === "percentage"
          ? (basePrice * data.discountValue) / 100
          : data.discountValue;
        
        setDiscount(discountAmount);
        setPromoApplied(true);
        form.setValue("promoCode", promoCodeInput);
        
        toast({
          title: "Promo code applied!",
          description: `You saved $${discountAmount.toFixed(2)}`,
        });
      }
    },
    onError: () => {
      toast({
        title: "Invalid promo code",
        description: "Please check the code and try again",
        variant: "destructive",
      });
    },
  });

  const bookingMutation = useMutation<Booking, Error, CheckoutFormData>({
    mutationFn: async (data: CheckoutFormData) => {
      const bookingData = {
        experienceId: experienceId!,
        slotId: slotId!,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        numberOfPeople: data.numberOfPeople,
        specialRequests: data.specialRequests || "",
        promoCode: data.promoCode || "",
        basePrice: experience!.pricePerPerson,
        discount: discount,
        totalPrice: (experience!.pricePerPerson * numberOfPeople) - discount,
      };

      return await apiRequest<Booking>("POST", "/api/bookings", bookingData);
    },
    onSuccess: (booking) => {
      setLocation(`/result?bookingId=${booking._id}`);
    },
    onError: () => {
      toast({
        title: "Booking failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleApplyPromo = () => {
    if (promoCodeInput.trim()) {
      validatePromoMutation.mutate(promoCodeInput.trim());
    }
  };

  const onSubmit = (data: CheckoutFormData) => {
    bookingMutation.mutate(data);
  };

  if (experienceLoading || slotLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-8">
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (!experience || !slot) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-16 text-center">
          <p className="text-lg text-muted-foreground">Booking information not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-8 space-y-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => setLocation(`/experience/${experienceId}`)}
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Experience
        </Button>

        <h1 className="font-heading text-3xl md:text-4xl font-bold">Complete Your Booking</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Form */}
          <div className="lg:col-span-2 space-y-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Contact Details */}
                <Card className="p-6 space-y-4">
                  <h2 className="font-heading font-semibold text-xl">Contact Details</h2>
                  
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="customerEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" {...field} data-testid="input-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="customerPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+1 234 567 8900" {...field} data-testid="input-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </Card>

                {/* Special Requests */}
                <Card className="p-6 space-y-4">
                  <h2 className="font-heading font-semibold text-xl">Special Requests (Optional)</h2>
                  
                  <FormField
                    control={form.control}
                    name="specialRequests"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea
                            placeholder="Any dietary restrictions, accessibility needs, or special requests..."
                            className="min-h-24"
                            {...field}
                            data-testid="input-special-requests"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </Card>

                {/* Promo Code */}
                <Card className="p-6 space-y-4">
                  <h2 className="font-heading font-semibold text-xl">Promo Code</h2>
                  
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter promo code"
                      value={promoCodeInput}
                      onChange={(e) => setPromoCodeInput(e.target.value.toUpperCase())}
                      disabled={promoApplied}
                      data-testid="input-promo-code"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleApplyPromo}
                      disabled={promoApplied || !promoCodeInput.trim() || validatePromoMutation.isPending}
                      data-testid="button-apply-promo"
                    >
                      {validatePromoMutation.isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          <Tag className="h-4 w-4 mr-2" />
                          Apply
                        </>
                      )}
                    </Button>
                  </div>
                </Card>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={bookingMutation.isPending}
                  data-testid="button-complete-booking"
                >
                  {bookingMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Complete Booking"
                  )}
                </Button>
              </form>
            </Form>
          </div>

          {/* Right - Summary */}
          <div className="space-y-6">
            {/* Experience Summary */}
            <Card className="p-6 space-y-4 sticky top-24">
              <h3 className="font-heading font-semibold text-lg">Booking Summary</h3>
              
              <div className="flex gap-3">
                <img
                  src={experience.imageUrl}
                  alt={experience.title}
                  className="w-20 h-20 object-cover rounded-md"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold line-clamp-2" data-testid="text-summary-title">
                    {experience.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">{experience.location}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span className="font-medium" data-testid="text-summary-date">
                    {format(new Date(slot.date), "PPP")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time</span>
                  <span className="font-medium" data-testid="text-summary-time">{slot.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Guests</span>
                  <span className="font-medium" data-testid="text-summary-guests">
                    {numberOfPeople} {numberOfPeople === 1 ? "person" : "people"}
                  </span>
                </div>
              </div>
            </Card>

            <PriceSummary
              basePrice={experience.pricePerPerson}
              numberOfPeople={numberOfPeople}
              discount={discount}
              promoCode={promoApplied ? promoCodeInput : undefined}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
