import Hero from "../sections/Hero";
import About from "../sections/About";
import Nutshell from "../sections/Nutshell";
import Programs from "../sections/Programs";
import Admissions from "../sections/Admissions";
import CampusLife from "../sections/CampusLife";
import Faq from "../sections/Faq";
import NewsBoard from "../sections/NewsBoard";
import MoreHighlights from "../sections/MoreHighlights";
import WhyChoose from "../components/common/WhyChoose";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Nutshell />
      <WhyChoose />
      <Programs />
      <MoreHighlights />
      <CampusLife />
      <NewsBoard />
      <Admissions />
      <Faq />
    </main>
  );
}
