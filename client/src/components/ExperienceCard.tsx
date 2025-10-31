import { Star, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Experience } from "@shared/schema";
import { Link } from "wouter";

interface ExperienceCardProps {
  experience: Experience;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <Link href={`/experience/${experience._id}`}>
      <a data-testid={`link-experience-${experience._id}`}>
        <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-lg group">
          <div className="relative aspect-4/3 overflow-hidden">
            <img
              src={experience.imageUrl}
              alt={experience.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              data-testid={`img-experience-${experience._id}`}
            />
            <div className="absolute top-3 left-3">
              <Badge className="bg-background/90 backdrop-blur-sm text-foreground border-border">
                {experience.category}
              </Badge>
            </div>
          </div>
          
          <div className="p-4 space-y-3">
            <div className="space-y-1">
              <h3 className="font-heading font-semibold text-lg line-clamp-2" data-testid={`text-title-${experience._id}`}>
                {experience.title}
              </h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                <span data-testid={`text-location-${experience._id}`}>{experience.location}</span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-description-${experience._id}`}>
              {experience.shortDescription}
            </p>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium text-sm" data-testid={`text-rating-${experience._id}`}>
                  {experience.rating.toFixed(1)}
                </span>
                <span className="text-xs text-muted-foreground">
                  ({experience.reviewCount})
                </span>
              </div>
              
              <div className="text-right">
                <div className="font-heading font-bold text-xl" data-testid={`text-price-${experience._id}`}>
                  ${experience.pricePerPerson}
                </div>
                <div className="text-xs text-muted-foreground">per person</div>
              </div>
            </div>
          </div>
        </Card>
      </a>
    </Link>
  );
}
