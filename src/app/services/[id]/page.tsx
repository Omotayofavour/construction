
"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Hammer, Building2, Ruler, ShieldCheck, Factory, Droplets, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

const serviceData: Record<string, any> = {
  residential: {
    title: "Residential Construction",
    icon: Building2,
    image: "https://picsum.photos/seed/s-res/1200/600",
    desc: "We specialize in crafting bespoke living environments that combine luxury, comfort, and state-of-the-art technology.",
    features: ["Custom Home Design", "Luxury Apartments", "Green Housing Solutions", "Smart Home Integration"],
    details: "Our residential approach focuses on the individual's lifestyle. We manage every phase from initial site selection and architectural drafting to the final interior finishes, ensuring a seamless experience for homeowners."
  },
  commercial: {
    title: "Commercial Projects",
    icon: Factory,
    image: "https://picsum.photos/seed/s-comm/1200/600",
    desc: "Delivering high-performance workspaces and retail environments designed to foster business growth and innovation.",
    features: ["Office Complexes", "Retail Centers", "Mixed-Use Developments", "Corporate Headquarters"],
    details: "In the commercial sector, efficiency and timing are critical. We employ agile construction methodologies to ensure projects are delivered on budget and ahead of schedule, with minimal disruption to your business operations."
  },
  infrastructure: {
    title: "Infrastructure Development",
    icon: Ruler,
    image: "https://picsum.photos/seed/s-infra/1200/600",
    desc: "Large-scale civil engineering projects that form the backbone of modern, future-ready cities.",
    features: ["Bridges & Highways", "Public Utilities", "Transit Hubs", "Civil Engineering"],
    details: "Our infrastructure team handles the most complex engineering challenges. From seismic retrofitting to massive scale development, we prioritize public safety, long-term durability, and sustainable design."
  },
  renovation: {
    title: "Renovation & Remodeling",
    icon: Hammer,
    image: "https://picsum.photos/seed/s-reno/1200/600",
    desc: "Breathe new life into existing structures with modern architectural upgrades and structural enhancements.",
    features: ["Historic Restoration", "Facade Modernization", "Structural Reinforcement", "Interior Overhaul"],
    details: "Renovation requires a delicate touch. We blend respect for original architecture with the requirements of modern living and working, providing upgrades that significantly increase property value and functionality."
  },
  management: {
    title: "Project Management",
    icon: ShieldCheck,
    image: "https://picsum.photos/seed/s-mgmt/1200/600",
    desc: "Comprehensive oversight and coordination ensuring every aspect of construction meets our rigorous standards.",
    features: ["Quality Assurance", "Budget Optimization", "Safety Management", "Supply Chain Logistics"],
    details: "Expert project management is the difference between success and failure. Our dedicated managers use real-time reporting and risk-assessment tools to keep your project moving forward smoothly."
  },
  sustainability: {
    title: "Sustainable Building",
    icon: Droplets,
    image: "https://picsum.photos/seed/s-sust/1200/600",
    desc: "Pioneering eco-friendly construction practices that reduce environmental impact and lower operational costs.",
    features: ["LEED Consulting", "Solar Integration", "Water Recycling Systems", "Low-Carbon Materials"],
    details: "Sustainability is at the core of our philosophy. We help clients achieve the highest environmental certifications while creating healthier, more efficient spaces that stand the test of time."
  }
};

export default function ServiceDetailPage() {
  const { id } = useParams();
  const service = serviceData[id as string] || serviceData.residential;
  const Icon = service.icon;

  return (
    <div className="bg-background min-h-screen pb-24">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <Image 
          src={service.image} 
          alt={service.title} 
          fill 
          className="object-cover" 
          priority
          data-ai-hint="construction service"
        />
        <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px]" />
        <div className="container relative z-10 px-4 text-center text-white">
          <div className="inline-flex items-center justify-center h-20 w-20 bg-accent rounded-3xl mb-6 shadow-2xl">
            <Icon className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4">{service.title}</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">{service.desc}</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-10">
            <div>
              <Link href="/services">
                <Button variant="link" className="p-0 text-primary mb-4 font-bold">
                  <ArrowLeft className="mr-2 h-4 w-4" /> All Services
                </Button>
              </Link>
              <h2 className="text-4xl font-bold text-primary mb-6">Our Approach to {service.title}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {service.details}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.features.map((feature: string, i: number) => (
                <div key={i} className="flex items-center gap-3 p-6 bg-white rounded-2xl border border-border shadow-sm">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <span className="font-bold text-primary/80">{feature}</span>
                </div>
              ))}
            </div>

            <div className="p-8 bg-primary rounded-3xl text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-4">Start Your Project</h3>
              <p className="text-white/70 mb-8">Discuss your requirements with our dedicated specialists and get a tailored proposal.</p>
              <Link href="/contact">
                <Button className="bg-white text-primary hover:bg-white/90 font-bold px-8 h-12">
                  Contact Us Today <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl">
            <Image 
              src={`https://picsum.photos/seed/${id}-detail/800/1000`} 
              alt="Expertise" 
              fill 
              className="object-cover"
              data-ai-hint="construction site professional"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
