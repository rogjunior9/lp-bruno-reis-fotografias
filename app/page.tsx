import Hero from "@/components/Hero";
import About from "@/components/About";
import Header from "@/components/Header";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <Hero />
      <About />
      <Portfolio />
      <Footer />
    </main>
  );
}
