import Hero from "@/components/Hero";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import WhyRead from "@/components/WhyRead";
import Author from "@/components/Author";
import BuyNow from "@/components/BuyNow";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Testimonials />
      <WhyRead />
      <Author />
      <BuyNow />
      <Footer />
    </main>
  );
};

export default Index;
