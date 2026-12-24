import Collections from "@/components/Collections";
import Contact from "@/components/Contact";
import Craft from "@/components/Craft";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Preloader from "@/components/Preloader";
import Royal from "@/components/Royal";
import Signature from "@/components/Signature";
import Story from "@/components/Story";

export default function Home() {
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <Hero />
        <Intro />
        <Collections />
        <Signature />
        <Craft />
        <Royal />
        <Story />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
