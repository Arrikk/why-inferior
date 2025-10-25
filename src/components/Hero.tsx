import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import bookCover from "@/assets/book-cover.png";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen gradient-subtle flex items-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>A Journey of Hilariously Flawed Self-Discovery</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-display leading-tight">
              Why So{" "}
              <span className="gradient-text">
                Inferior?
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              A hilarious and chaotic dive into the mind of an overthinker battling a crippling 
              inferiority complex—but don't let that fool you. Beneath the sarcasm lies a 
              heartwarming journey of self-discovery.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                variant="hero" 
                size="xl"
                onClick={() => scrollToSection('buy')}
                className="group"
              >
                Get Your Copy
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="xl"
                onClick={() => scrollToSection('about')}
              >
                Learn More
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-8">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div 
                    key={i}
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary border-4 border-background flex items-center justify-center"
                  >
                    <Heart className="w-5 h-5 text-primary-foreground" />
                  </div>
                ))}
              </div>
              <div>
                <p className="font-semibold text-foreground">500+ Happy Readers</p>
                <p className="text-sm text-muted-foreground">Join them in this hilarious journey</p>
              </div>
            </div>
          </div>

          <div className="relative animate-in fade-in slide-in-from-right duration-700">
            <div className="absolute inset-0 gradient-hero opacity-20 blur-3xl rounded-full"></div>
            <div className="relative shadow-glow rounded-3xl overflow-hidden transform hover:scale-105 transition-bounce">
              <img 
                src={bookCover} 
                alt="Why So Inferior? Book Cover" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
