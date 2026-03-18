import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Specials from "@/components/Specials";
import Products from "@/components/Products";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Specials />
        <Products />
        <Stats />
        <Features />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
