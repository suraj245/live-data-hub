import Navbar from "../components/layout/Navbar";
import Homebanner from "../components/home/HeroBanner";
import DashboardPreview from "../components/home/DashboardPreview";
import FeatureSection from "../components/home/FeaturesSection";
// import HowItWorks from "../components/home/HowItWorks";
import CTASection from "../components/home/CTASection";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <Homebanner />
        <DashboardPreview />
        <FeatureSection />
        {/* <HowItWorks /> */}
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}