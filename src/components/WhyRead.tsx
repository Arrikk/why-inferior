import { BookOpen, Coffee, Lightbulb, Smile } from "lucide-react";

const WhyRead = () => {
  const reasons = [
    {
      icon: Smile,
      title: "You Need a Good Laugh",
      description: "Because sometimes the best therapy is laughing at someone else's dysfunction (even if that someone is uncomfortably similar to you)."
    },
    {
      icon: Lightbulb,
      title: "Self-Discovery Disguised as Comedy",
      description: "Get life lessons sneaked into your entertainment. It's like vegetables hidden in dessert, but way more effective."
    },
    {
      icon: Coffee,
      title: "Perfect for Any Mood",
      description: "Feeling anxious? Read it. Feeling confident? Read it and remember humility. Feeling nothing? Read it and feel everything."
    },
    {
      icon: BookOpen,
      title: "Refreshingly Honest",
      description: "No sugar-coating, no false promises of 'fixing' yourself. Just raw, honest, hilarious truth about being beautifully flawed."
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold font-display mb-6">
            Why You Need{" "}
            <span className="gradient-text">
              This Book
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            (Besides the fact that you've already read this far and are clearly intrigued)
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="flex gap-6 p-6 rounded-2xl bg-muted hover:bg-card hover:shadow-card transition-smooth border border-transparent hover:border-primary"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center shadow-elegant">
                  <reason.icon className="w-8 h-8 text-accent-foreground" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-primary/10 border-2 border-primary rounded-3xl p-8 max-w-2xl">
            <p className="text-2xl font-semibold text-foreground mb-2">
              Still on the fence?
            </p>
            <p className="text-lg text-muted-foreground">
              That's very on-brand for an overthinker. But trust us, this is one decision 
              you won't regret. Well, maybe you'll regret not buying it sooner. But that's 
              a good kind of regret. The productive kind. You know what we mean.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyRead;
