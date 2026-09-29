import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import AboutPreview from "@/components/AboutPreview";
import ServicesPreview from "@/components/ServicesPreview";
import CTABanner from "@/components/CTABanner";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* GST Highlight */}
      <div className="flex justify-center py-3">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-bold text-primary">
            GST REGISTERED
          </span>

          <span className="text-primary/40">
            •
          </span>

          <span className="font-medium text-foreground/70">
            GSTIN: 36XXXXXXXXXXXXX
          </span>
        </div>
      </div>

      <main>
        <HeroSection />
        <AboutPreview />
        <ServicesPreview />
        <CTABanner />
      </main>

      <Footer />
    </div>
  );
};

export default Index;