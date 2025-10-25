import { Pen } from "lucide-react";

const Author = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 gradient-subtle">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Pen className="w-4 h-4" />
              <span>Meet the Author</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold font-display mb-6">
              Ifeoma Stella{" "}
              <span className="gradient-text">
                Owuamanam
              </span>
            </h2>
          </div>

          <div className="bg-card rounded-3xl p-8 sm:p-12 shadow-card border border-border">
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Ifeoma Stella Owuamanam is a writer who turned her lifelong battle with 
                overthinking into an art form. After years of analyzing every social 
                interaction with the intensity of a FBI profiler, she decided to channel 
                that energy into something productive (well, semi-productive).
              </p>
              <p>
                Armed with an overactive imagination, a tendency to catastrophize minor 
                inconveniences, and an unhealthy relationship with her inner critic, Ifeoma 
                crafted "Why So Inferior?"—a love letter to everyone who's ever felt like 
                they're starring in their own psychological thriller.
              </p>
              <p className="text-foreground font-medium">
                When she's not writing, Ifeoma enjoys overthinking whether she should have 
                phrased that email differently, wondering if people secretly hate her, and 
                trying to convince herself that making eye contact isn't actually that scary.
              </p>
              <p className="italic">
                "If my dysfunction can make someone else feel less alone in their dysfunction, 
                then I've succeeded in being dysfunctional together. Which is basically friendship."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Author;
