import { Link, useLocation } from "wouter";
import { Calendar, User, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function Navigation() {
  const [location, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center gap-2 hover-elevate active-elevate-2 px-3 py-2 rounded-md"
            data-testid="link-home"
          >
            <Calendar className="h-6 w-6 text-primary" />
            <span className="font-heading text-xl font-bold">BookIt</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            <Button 
              variant={location === "/" ? "secondary" : "ghost"}
              className="font-medium"
              onClick={() => setLocation("/")}
              data-testid="button-experiences"
            >
              Experiences
            </Button>
            <Button variant="ghost" className="font-medium" data-testid="button-profile">
              <User className="h-4 w-4 mr-2" />
              Profile
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Button 
              variant={location === "/" ? "secondary" : "ghost"}
              className="w-full justify-start font-medium"
              onClick={() => {
                setMobileMenuOpen(false);
                setLocation("/");
              }}
              data-testid="button-mobile-experiences"
            >
              Experiences
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start font-medium"
              onClick={() => setMobileMenuOpen(false)}
              data-testid="button-mobile-profile"
            >
              <User className="h-4 w-4 mr-2" />
              Profile
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
