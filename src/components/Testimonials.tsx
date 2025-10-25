import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Adunni O.",
      role: "Certified Overthinker",
      content: "I've never felt so seen! This book is like having a conversation with my own anxiety, but hilarious. I laughed, I cried, I questioned every life choice—10/10 would recommend.",
      rating: 5
    },
    {
      name: "Chinedu A.",
      role: "Professional Procrastinator",
      content: "Finally, a book that makes my dysfunction feel normal! The author perfectly captures that special talent of turning minor social interactions into full-blown existential crises.",
      rating: 5
    },
    {
      name: "Fatima I.",
      role: "Queen of Self-Sabotage",
      content: "This is the book I needed but didn't know I was looking for. It's like therapy, but funnier and with better plot twists. My therapist is jealous.",
      rating: 5
    },
    {
      name: "Emeka N.",
      role: "Anxiety Enthusiast",
      content: "I bought this expecting comedy. I got comedy, self-reflection, and an unexpected emotional journey. Now I'm questioning everything, but in a good way?",
      rating: 5
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 gradient-subtle">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold font-display mb-6">
            What Fellow{" "}
            <span className="gradient-text">
              Overthinkers
            </span>
            {" "}Say
          </h2>
          <p className="text-xl text-muted-foreground">
            Join hundreds of readers who found comfort in chaos
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl p-8 shadow-card hover:shadow-elegant transition-smooth border border-border"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-6 text-lg">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center text-primary-foreground font-semibold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
