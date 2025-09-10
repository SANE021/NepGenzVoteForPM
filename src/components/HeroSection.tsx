import { Crown, Vote, Users, Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/nepal-mountains-hero.jpg";

interface HeroSectionProps {
  onGetStarted: () => void;
}

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-secondary/80" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full animate-pulse" />
        <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-white/30 rounded-full animate-pulse delay-1000" />
        <div className="absolute bottom-1/4 left-1/2 w-1.5 h-1.5 bg-white/25 rounded-full animate-pulse delay-500" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Icon Row */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <Mountain className="h-8 w-8 text-white/90" />
            <Crown className="h-10 w-10 text-white" />
            <Mountain className="h-8 w-8 text-white/90" />
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Nepal Gen Z
              <span className="block bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                PM Voting 2025
              </span>
            </h1>
            <div className="h-1 w-24 bg-white mx-auto rounded-full" />
          </div>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 font-medium max-w-2xl mx-auto leading-relaxed">
            Your Voice, Your Choice, Your Nepal
          </p>

          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Cast your vote for Nepal's next Prime Minister. Join thousands of citizens making their voices heard in this historic moment for our nation.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto mt-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <Users className="h-6 w-6 text-white mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">5</div>
              <div className="text-sm text-white/80">Candidates</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <Vote className="h-6 w-6 text-white mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">1</div>
              <div className="text-sm text-white/80">Vote Per Person</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <Crown className="h-6 w-6 text-white mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">∞</div>
              <div className="text-sm text-white/80">Democracy</div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="pt-8">
            <Button 
              onClick={onGetStarted}
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-6 text-lg shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-white/20"
            >
              Cast Your Vote Now
              <Vote className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="pt-12">
            <div className="animate-bounce">
              <div className="w-6 h-10 border-2 border-white/50 rounded-full mx-auto">
                <div className="w-1 h-3 bg-white/70 rounded-full mx-auto mt-2 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;