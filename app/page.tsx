import About from "@/components/About";
import Contact from "@/components/Contact";
import Courses from "@/components/Courses";
import Dates from "@/components/Dates";
import Footer from "@/components/Footer";
import FooterHeight from "@/components/FooterHeight";
import Founders from "@/components/Founders";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import Hero from "@/components/Hero";
import Stories from "@/components/Stories";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Courses />
        <Dates />
        <Founders />
        <Stories />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FooterHeight />
      <SmoothScroll />
    </>
  );
}
