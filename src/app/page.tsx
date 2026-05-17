import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Story from "@/components/Story";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import Quote from "@/components/Quote";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Services />
        <Portfolio />
        <Process />
        <Quote />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
