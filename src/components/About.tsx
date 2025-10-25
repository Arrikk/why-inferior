import { Brain, Heart, Laugh, Users } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Laugh,
      title: "Hilariously Relatable",
      description: "If you've ever overanalyzed a text message for three hours, this is your book."
    },
    {
      icon: Brain,
      title: "Overthinking Expert",
      description: "Life as an unedited sitcom where your brain won't stop analyzing every cringeworthy moment."
    },
    {
      icon: Heart,
      title: "Heartwarming Journey",
      description: "Behind the sarcasm and self-deprecation lies a beautiful story of growth and acceptance."
    },
    {
      icon: Users,
      title: "Fabulously Flawed",
      description: "Root for a heroine trying to survive love, friendship, and the beautiful mess in between."
    }
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold font-display mb-6">
            Dysfunction Has Never Been{" "}
            <span className="gradient-text">
              This Entertaining
            </span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            "Why So Inferior?" is more than just a book—it's a mirror reflecting every awkward, 
            anxiety-inducing, laugh-out-loud moment we've all experienced but never talked about.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl border-2 border-border bg-card hover:shadow-card hover:border-primary transition-smooth"
            >
              <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center mb-4 group-hover:shadow-glow transition-smooth">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-muted rounded-3xl p-8 sm:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-6 font-display">
              The Chronicles of My Dysfunctional Inner Thoughts
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Follow our protagonist as she navigates the treacherous waters of social anxiety, 
              imposter syndrome, and the eternal question: "Did I just say something incredibly stupid, 
              or am I overthinking again?" (Spoiler: It's always both.)
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Through witty observations and painfully honest moments, this book transforms everyday 
              awkwardness into pure comedy gold while sneaking in genuine life lessons when you least expect them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
