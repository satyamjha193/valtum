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

     
{/* GST Information */}
<div className="flex justify-center py-3">
  <p className="text-xs sm:text-sm text-muted-foreground tracking-wide">
    GSTIN: <span className="font-medium text-foreground/80">
      36ABDFV2434K1Z0
    </span>
  </p>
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