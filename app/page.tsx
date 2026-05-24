import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Dissertation from "@/components/Dissertation";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Dissertation />
        <Stack />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
