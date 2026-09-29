import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

import aboutBg from "@/assets/about-bg.jpg";

import industry from "@/assets/our-presence/industries.png";
import restaurant from "@/assets/our-presence/restaurants.png";
import residential from "@/assets/our-presence/residentials.png";
import hospital from "@/assets/our-presence/hospitals.png";
import villa from "@/assets/our-presence/villas.png";
import commercial from "@/assets/our-presence/commercial.png";



const values = [
  {
    title: "Safety",
    description:
      "Every system we design and install meets the highest safety standards, ensuring passenger security at all times.",
  },
  {
    title: "Innovation",
    description:
      "We leverage cutting-edge technology and engineering to deliver future-ready vertical mobility solutions.",
  },
  {
    title: "Reliability",
    description:
      "Our robust maintenance programs and 24/7 support ensure your elevators perform flawlessly every day.",
  },
  {
    title: "Excellence",
    description:
      "From materials to craftsmanship, we maintain uncompromising standards in every project we undertake.",
  },
];

const presenceData = [
{
image: industry,
title: "Industries",
},
{
image: restaurant,
title: "Restaurants",
},
{
image: residential,
title: "Residential Buildings",
},
{
image: hospital,
title: "Hospitals",
},
{
image: villa,
title: "Villas",
},
{
image: commercial,
title: "Commercial Spaces",
},
];

const About = () => {

  const [currentSlide, setCurrentSlide] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentSlide((prev) =>
      prev === presenceData.length - 1 ? 0 : prev + 1
    );
  }, 3000);

  return () => clearInterval(interval);
}, []);
  return (
    <div className="min-h-screen">
      <Header />

      <main>
{/* Hero Section */}

<section className="relative min-h-[90vh] flex items-center overflow-hidden">

{/* Background Image */}

  <div className="absolute inset-0">
    <img
      src={aboutBg}
      alt="Valtum Lifts"
      className="w-full h-full object-cover"
    />

{/* Dark Overlay */}
<div className="absolute inset-0 bg-black/65" />

{/* Gradient */}
<div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

  </div>

{/* Content */}

  <div className="container mx-auto px-6 relative z-10">
    <AnimatedSection>
      <div className="max-w-4xl">

    <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight">
      Elevating Buildings
      <br />
      <span className="text-primary">
        With Safety, Innovation & Trust
      </span>
    </h1>

    <p className="mt-8 text-lg md:text-xl text-white/80 leading-relaxed max-w-3xl">
      Valtum Lifts delivers premium elevator solutions engineered for
      residential, commercial, industrial, and healthcare spaces.
      We combine advanced technology, precision engineering, and
      dependable service to create seamless vertical mobility.
    </p>

  </div>
</AnimatedSection>


  </div>

{/* Scroll Indicator */}

  <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
    <div className="w-6 h-10 border border-white/40 rounded-full flex justify-center">
      <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce" />
    </div>
  </div>
</section>





{/* Mission & Vision */}
<section className="py-28 bg-surface">
  <div className="container mx-auto px-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

      <AnimatedSection>
        <div className="p-12 rounded-xl bg-card border border-border h-full">
          <h3 className="text-2xl font-heading font-bold mb-6 text-gradient">
            Our Mission
          </h3>

          <p className="text-muted-foreground leading-relaxed mb-4">
            Our mission is to provide dependable and high-performance elevator
            systems that enhance the safety, accessibility, and efficiency of
            modern infrastructure.
          </p>

          <p className="text-muted-foreground leading-relaxed">
            Through continuous innovation, advanced engineering practices, and
            uncompromising quality standards, we aim to create vertical mobility
            solutions that stand the test of time while exceeding client
            expectations at every stage of the project lifecycle.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <div className="p-12 rounded-xl bg-card border border-border h-full">
          <h3 className="text-2xl font-heading font-bold mb-6 text-gradient">
            Our Vision
          </h3>

          <p className="text-muted-foreground leading-relaxed mb-4">
            Our vision is to become one of India's most respected and trusted
            elevator brands, recognized for engineering excellence, innovation,
            and reliability.
          </p>

          <p className="text-muted-foreground leading-relaxed">
            We aspire to set new benchmarks in safety standards, sustainable
            practices, and customer-centric service, contributing meaningfully to
            the development of smarter and more efficient buildings across the
            country.
          </p>
        </div>
      </AnimatedSection>

    </div>
  </div>
</section>

        {/* Values */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <AnimatedSection className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 border border-primary/30 rounded-full text-primary text-xs font-heading font-semibold tracking-[0.2em] uppercase mb-4">
                Our Values
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold tracking-tight">
                What Drives Us
              </h2>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, i) => (
                <AnimatedSection key={value.title} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="p-8 rounded-lg bg-surface-elevated border border-border hover:border-primary/30 transition-all duration-500 h-full"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                      <span className="text-primary font-heading font-bold text-sm">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="text-lg font-heading font-semibold mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

{/* Our Presence */}
<section className="py-24 bg-surface overflow-hidden">
  <div className="container mx-auto px-6">
    <AnimatedSection className="text-center mb-12">
      <span className="inline-block px-4 py-1.5 border border-primary/30 rounded-full text-primary text-xs font-heading font-semibold tracking-[0.2em] uppercase mb-4">
        Our Presence
      </span>

  <h2 className="text-3xl md:text-4xl font-heading font-bold tracking-tight">
    Elevating Every Space
  </h2>

  <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
    Trusted across industries, hospitals, villas, restaurants,
    residential projects and commercial developments.
  </p>
</AnimatedSection>

<div className="max-w-6xl mx-auto">
  <div className="relative h-[450px] md:h-[550px] overflow-hidden rounded-3xl shadow-2xl">

    <AnimatePresence mode="wait">
      <motion.div
        key={currentSlide}
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: -300, opacity: 0 }}
        transition={{
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="absolute inset-0"
      >
        <img
          src={presenceData[currentSlide].image}
          alt={presenceData[currentSlide].title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-6">
            <h3 className="text-white text-4xl md:text-6xl font-heading font-bold">
              {presenceData[currentSlide].title}
            </h3>

            <p className="text-white/90 mt-4 text-lg md:text-xl max-w-2xl">
              Premium elevator solutions designed for modern
              {` ${presenceData[currentSlide].title.toLowerCase()}`}.
            </p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  </div>

  <div className="flex justify-center gap-3 mt-8">
    {presenceData.map((_, index) => (
      <button
        key={index}
        onClick={() => setCurrentSlide(index)}
        className={`w-3 h-3 rounded-full transition-all duration-300 ${
          currentSlide === index
            ? "bg-primary scale-125"
            : "bg-primary/30"
        }`}
      />
    ))}
  </div>

  <div className="flex justify-center mt-10">
    <a
      href="/products"
      className="px-6 py-3 border border-primary text-primary font-heading text-sm tracking-wide rounded-md hover:bg-primary hover:text-white transition"
    >
      Check Products →
    </a>
  </div>
</div>


  </div>
</section>




        {/* Founding Team */}
<section className="py-20">
  <div className="container mx-auto px-6">
    <AnimatedSection className="text-center mb-12">
      <span className="inline-block px-4 py-1.5 border border-primary/30 rounded-full text-primary text-xs font-heading font-semibold tracking-[0.2em] uppercase mb-4">
        Founding Team
      </span>

      <h2 className="text-3xl md:text-4xl font-heading font-bold tracking-tight">
        Built by Passion & Partnership
      </h2>

      <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
        Valtum Lifts was founded with a shared vision of delivering reliable,
        safe, and innovative vertical mobility solutions for modern India.
      </p>
    </AnimatedSection>

    <AnimatedSection>
      <div className="flex flex-col md:flex-row justify-center items-center gap-16 text-center">
        <div>
          <p className="text-xl font-heading font-semibold">
            Satyam Jha
          </p>
          <p className="text-muted-foreground text-sm">
            Co-Founder
          </p>
        </div>

        <div>
          <p className="text-xl font-heading font-semibold">
            Sramanth Kumar
          </p>
          <p className="text-muted-foreground text-sm">
            Co-Founder
          </p>
        </div>
      </div>
    </AnimatedSection>
  </div>
</section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
