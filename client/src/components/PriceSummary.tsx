import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

interface PriceSummaryProps {
  basePrice: number;
  numberOfPeople: number;
  discount?: number;
  promoCode?: string;
  className?: string;
}

export function PriceSummary({ 
  basePrice, 
  numberOfPeople, 
  discount = 0, 
  promoCode,
  className = "" 
}: PriceSummaryProps) {
  const subtotal = basePrice * numberOfPeople;
  const total = subtotal - discount;

  return (
    <Card className={`p-6 space-y-4 ${className}`}>
      <h3 className="font-heading font-semibold text-lg">Price Summary</h3>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            ₹{basePrice} × {numberOfPeople} {numberOfPeople === 1 ? 'person' : 'people'}
          </span>
          <span className="font-medium" data-testid="text-subtotal">
            ₹{subtotal.toFixed(2)}
          </span>
        </div>

        {discount > 0 && promoCode && (
          <div className="flex justify-between text-sm items-center">
            <div className="flex items-center gap-2">
              <span className="text-green-600">Promo discount</span>
              <Badge variant="secondary" className="text-xs">
                {promoCode}
                <CheckCircle2 className="h-3 w-3 ml-1 inline" />
              </Badge>
            </div>
            <span className="font-medium text-green-600" data-testid="text-discount">
              -₹{discount.toFixed(2)}
            </span>
          </div>
        )}

        <Separator />

        <div className="flex justify-between items-baseline pt-2">
          <span className="font-semibold text-lg">Total</span>
          <div className="text-right">
            <div className="font-heading font-bold text-2xl" data-testid="text-total">
              ₹{total.toFixed(2)}
            </div>
            <div className="text-xs text-muted-foreground">
              All taxes included
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
