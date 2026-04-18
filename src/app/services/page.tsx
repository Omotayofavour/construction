
import Image from "next/image";
import Link from "next/link";
import { Hammer, Building2, Ruler, ShieldCheck, Factory, HardHat, Zap, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    id: "residential",
    title: "Residential Construction",
    desc: "From custom luxury homes to large-scale residential complexes, we build living spaces that inspire.",
    icon: Building2,
    image: "https://picsum.photos/seed/s1/600/400"
  },
  {
    id: "commercial",
    title: "Commercial Projects",
    desc: "Modern office buildings, retail spaces, and mixed-use developments tailored for business excellence.",
    icon: Factory,
    image: "https://picsum.photos/seed/s2/600/400"
  },
  {
    id: "infrastructure",
    title: "Infrastructure Development",
    desc: "Bridges, roads, and public facilities built with long-term sustainability and safety in mind.",
    icon: Ruler,
    image: "https://picsum.photos/seed/s3/600/400"
  },
  {
    id: "renovation",
    title: "Renovation & Remodeling",
    desc: "Transforming existing structures with modern designs and state-of-the-art materials.",
    icon: Hammer,
    image: "https://picsum.photos/seed/s4/600/400"
  },
  {
    id: "management",
    title: "Project Management",
    desc: "End-to-end management ensuring timely delivery, budget adherence, and quality control.",
    icon: ShieldCheck,
    image: "https://picsum.photos/seed/s5/600/400"
  },
  {
    id: "sustainability",
    title: "Sustainable Building",
    desc: "Eco-friendly construction practices and LEED-certified building solutions for a greener future.",
    icon: Droplets,
    image: "https://picsum.photos/seed/s6/600/400"
  }
];

export default function ServicesPage() {
  return (
    <div className="bg-background pb-24">
      {/* Header */}
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <Building2 className="absolute -top-10 -right-10 h-96 w-96 rotate-12" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold font-headline mb-6">Our Services</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            We offer a full spectrum of construction services, leveraging advanced technology and expert craftsmanship.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-3xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 flex flex-col h-full">
              <div className="relative h-56">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  data-ai-hint="construction work"
                />
                <div className="absolute -bottom-6 left-8 h-12 w-12 bg-accent rounded-xl flex items-center justify-center text-white shadow-lg">
                  <service.icon className="h-6 w-6" />
                </div>
              </div>
              <div className="p-10 pt-12 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  {service.desc}
                </p>
                <div className="mt-auto">
                  <Link href={`/services/${service.id}`}>
                    <Button variant="link" className="p-0 text-primary font-bold group">
                      Explore Service Details <HardHat className="ml-2 h-4 w-4 transition-transform group-hover:rotate-12" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative h-[500px] rounded-3xl overflow-hidden">
              <Image 
                src="https://picsum.photos/seed/why/800/600" 
                alt="Expertise" 
                fill 
                className="object-cover"
                data-ai-hint="engineer blueprints"
              />
            </div>
            <div>
              <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">The ModernBuild Edge</h2>
              <h3 className="text-4xl font-bold font-headline text-primary mb-6">Why Partners Choose Our Expertise</h3>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                We combine decades of traditional craftsmanship with cutting-edge construction technology to deliver projects that aren't just buildings, but lasting legacies.
              </p>
              <ul className="space-y-6">
                {[
                  { t: "Uncompromising Quality", d: "We follow rigorous quality control protocols at every stage." },
                  { t: "Transparent Pricing", d: "Detailed quotes and honest timelines, with zero hidden costs." },
                  { t: "Safety First Culture", d: "Our team operates under the strictest safety standards in the industry." },
                  { t: "Eco-Conscious Building", d: "Integrating sustainable materials and energy-efficient designs." }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="mt-1 h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                      <Zap className="h-3 w-3 text-accent fill-accent" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">{item.t}</h4>
                      <p className="text-muted-foreground">{item.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
