
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, HardHat, Ruler, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Projects Completed", value: 250, suffix: "+", icon: Building2 },
  { label: "Expert Workers", value: 120, suffix: "+", icon: HardHat },
  { label: "Design Awards", value: 15, suffix: "", icon: Ruler },
  { label: "Safety Rating", value: 100, suffix: "%", icon: ShieldCheck },
];

const heroSlides = [
  { url: "https://picsum.photos/seed/hero1/1920/1080", hint: "modern skyscraper" },
  { url: "https://picsum.photos/seed/hero2/1920/1080", hint: "construction crane" },
  { url: "https://picsum.photos/seed/hero3/1920/1080", hint: "architectural design" },
];

function CountUp({ end, suffix, duration = 2000 }: { end: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
}

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredProjects = PlaceHolderImages.filter(img => img.id.startsWith("project-")).slice(0, 3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section with Slideshow */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-in-out",
              index === currentSlide ? "opacity-100" : "opacity-0"
            )}
          >
            <Image
              src={slide.url}
              alt="Construction site"
              fill
              className="object-cover"
              priority={index === 0}
              data-ai-hint={slide.hint}
            />
            <div className="absolute inset-0 bg-primary/40 backdrop-brightness-75" />
          </div>
        ))}
        
        <div className="container relative z-10 px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            Constructing Your <br />
            <span className="text-accent">Vision With Precision</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Innovative solutions, unparalleled craftsmanship, and a commitment to excellence in every project we undertake.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <Link href="/projects">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white min-w-[200px]">
                View Our Work
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/40 hover:bg-white/20 min-w-[200px]">
                Get In Touch
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 z-20">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={cn(
                "h-2 w-8 rounded-full transition-all",
                i === currentSlide ? "bg-accent" : "bg-white/30"
              )}
            />
          ))}
        </div>
      </section>

      {/* Features/Stats Section with Animated Counters */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl bg-background/50 border border-border/50">
                <stat.icon className="h-8 w-8 text-accent mb-4" />
                <span className="text-3xl font-bold font-headline text-primary mb-1">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </span>
                <span className="text-sm text-muted-foreground uppercase tracking-widest font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Summary */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h2>
              <h3 className="text-4xl md:text-5xl font-bold font-headline text-primary">
                Comprehensive Solutions For Modern Infrastructure
              </h3>
            </div>
            <Link href="/services">
              <Button variant="link" className="text-primary font-bold group">
                All Services <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Residential", desc: "Crafting modern homes that blend luxury with functionality.", icon: Building2 },
              { title: "Commercial", desc: "Designing and building spaces that drive business success.", icon: Building2 },
              { title: "Infrastructure", desc: "Large-scale engineering projects for future-ready cities.", icon: Ruler },
            ].map((service, i) => (
              <Card key={i} className="group hover:border-accent transition-all duration-300">
                <CardContent className="p-8">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                  <p className="text-muted-foreground mb-6">
                    {service.desc}
                  </p>
                  <Link href={`/services/${service.title.toLowerCase()}`} className="text-primary font-medium hover:underline inline-flex items-center">
                    Learn More <ArrowRight className="ml-2 h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Showcase Preview with Background Image */}
      <section className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://picsum.photos/seed/portfolio-bg/1920/1080"
            alt="Portfolio Background"
            fill
            className="object-cover opacity-10 grayscale"
            data-ai-hint="architectural blueprint"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-bold font-headline text-primary">
              Landmark Projects
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project, i) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl h-[400px]">
                <Image
                  src={project.imageUrl}
                  alt={project.description}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  data-ai-hint={project.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <h4 className="text-2xl font-bold text-white mb-2">{project.description}</h4>
                  <p className="text-white/80">Excellence in architectural engineering and design.</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link href="/projects">
              <Button size="lg" className="bg-primary px-10">Explore All Projects</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background overflow-hidden relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Client Feedback</h2>
              <h3 className="text-4xl md:text-5xl font-bold font-headline text-primary mb-8">
                What Our Partners Say About Us
              </h3>
              <div className="space-y-8">
                {[
                  { name: "John Smith", role: "Real Estate Developer", quote: "ModernBuild Connect delivered our office complex ahead of schedule with flawless execution. Their attention to detail is unmatched." },
                  { name: "Sarah Williams", role: "City Planner", quote: "Working with them on the bridge renovation was a masterclass in professional infrastructure development. High quality, safe, and efficient." }
                ].map((testimonial, i) => (
                  <div key={i} className="p-8 bg-white rounded-2xl shadow-sm border border-border/50">
                    <p className="text-lg italic text-muted-foreground mb-6">"{testimonial.quote}"</p>
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent">
                        {testimonial.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-primary">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[600px] hidden lg:block">
              <Image 
                src="https://picsum.photos/seed/123/800/1000" 
                alt="Partnership" 
                fill 
                className="object-cover rounded-3xl"
                data-ai-hint="business people handshake"
              />
              <div className="absolute -bottom-8 -left-8 bg-accent p-12 rounded-3xl text-white max-w-xs shadow-xl">
                <span className="text-6xl font-bold font-headline block mb-4">15+</span>
                <span className="text-lg font-medium">Years of building trust and excellence across the globe.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to Start Your Next Project?</h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Let's build something extraordinary together. Our team of experts is ready to turn your vision into reality.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary-foreground font-bold px-12 h-14 rounded-full">
              Get A Free Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
