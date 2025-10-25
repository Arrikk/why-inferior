import { Button } from "@/components/ui/button";
import { ShoppingCart, BookOpen, Gift, Check } from "lucide-react";
import bookCover from "@/assets/book-cover.png";

const BuyNow = () => {
  const benefits = [
    "Instant digital download",
    "Available in PDF format",
    "30-day money-back guarantee (if you're not laughing)",
    "Bonus: Author's annotated edition with extra chaotic thoughts"
  ];

  return (
    <section id="buy" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold font-display mb-6">
              Get Your{" "}
              <span className="gradient-text">
                Copy Today
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Join the dysfunction revolution. Your future self will thank you. Probably.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-card rounded-3xl p-8 sm:p-10 shadow-elegant border-2 border-primary">
                <div className="mb-8">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-5xl font-bold text-foreground">₦5,000</span>
                    <span className="text-2xl text-muted-foreground line-through">₦8,000</span>
                  </div>
                  <p className="text-primary font-semibold text-lg">
                    Limited Time Offer - 37% Off!
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <p className="text-foreground">{benefit}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <Button 
                    variant="cta" 
                    size="xl" 
                    className="w-full group"
                    asChild
                  >
                    <a 
                      href="https://selar.com/499q77" 
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      Buy Now
                    </a>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="w-full"
                    asChild
                  >
                    <a 
                      href="https://selar.com/499q77" 
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Gift className="w-5 h-5" />
                      Gift This Book
                    </a>
                  </Button>
                </div>

                <p className="text-center text-sm text-muted-foreground mt-6">
                  Secure checkout powered by Selar. Your inferiority complex is safe with us.
                </p>
              </div>

              <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span>150+ Pages</span>
                </div>
                <div className="h-4 w-px bg-border"></div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>DRM-Free</span>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className="absolute inset-0 gradient-accent opacity-20 blur-3xl rounded-full"></div>
              <div className="relative">
                <img 
                  src={bookCover} 
                  alt="Why So Inferior? Book Cover" 
                  className="w-full h-auto rounded-3xl shadow-glow"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Still overthinking this purchase? That's exactly why you need this book. 
              Click the button. Do it. Your anxiety will be there either way, might as 
              well give it some quality reading material.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuyNow;
