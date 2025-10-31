import { useLocation } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-md text-center space-y-6">
          <div className="space-y-2">
            <h1 className="font-heading text-6xl md:text-7xl font-bold text-primary">404</h1>
            <h2 className="font-heading text-2xl md:text-3xl font-semibold">Page Not Found</h2>
            <p className="text-muted-foreground">
              The page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => setLocation("/")} data-testid="button-home">
              <Home className="h-4 w-4 mr-2" />
              Go to Home
            </Button>
            <Button variant="outline" onClick={() => setLocation("/")} data-testid="button-browse">
              <Search className="h-4 w-4 mr-2" />
              Browse Experiences
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
