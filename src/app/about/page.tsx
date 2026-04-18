
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle2, History, Target, Users } from "lucide-react";

export default function AboutPage() {
  const team = [
    { name: "Robert Anderson", role: "CEO & Founder", img: PlaceHolderImages.find(i => i.id === 'team-1') },
    { name: "Elena Martinez", role: "Lead Architect", img: PlaceHolderImages.find(i => i.id === 'team-2') },
    { name: "David Chen", role: "Project Director", img: PlaceHolderImages.find(i => i.id === 'team-3') },
    { name: "Michael O'Neil", role: "Operations Manager", img: { imageUrl: 'https://picsum.photos/seed/t4/400/400', description: 'Operations Manager' } },
  ];

  return (
    <div className="bg-background pb-24">
      {/* Hero */}
      <section className="bg-primary py-32 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold font-headline mb-8">Building The Future <br /><span className="text-accent">Since 1995</span></h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            ModernBuild Connect is a premier construction firm dedicated to delivering exceptional quality, innovative design, and sustainable infrastructure solutions across the globe.
          </p>
        </div>
      </section>

      {/* History/Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-6">
              <h2 className="text-accent font-bold uppercase tracking-widest text-sm">Our Legacy</h2>
              <h3 className="text-4xl font-bold font-headline text-primary">A Journey of Excellence</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Founded over two decades ago with a single mission: to revolutionize the construction industry through transparency and superior craftsmanship. What started as a small family firm has grown into a leading force in modern architecture.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                <div className="flex gap-4 p-6 bg-background rounded-2xl border border-border">
                  <History className="h-10 w-10 text-accent shrink-0" />
                  <div>
                    <h4 className="font-bold text-primary mb-1">Established</h4>
                    <p className="text-sm text-muted-foreground">Founded in New York City in 1995.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-6 bg-background rounded-2xl border border-border">
                  <Target className="h-10 w-10 text-accent shrink-0" />
                  <div>
                    <h4 className="font-bold text-primary mb-1">Mission</h4>
                    <p className="text-sm text-muted-foreground">To build spaces that elevate lives.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-[600px] rounded-[3rem] overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-700">
              <Image 
                src="https://picsum.photos/seed/about-img/800/1000" 
                alt="Construction Team" 
                fill 
                className="object-cover"
                data-ai-hint="construction team blueprint"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Core Values</h2>
            <h3 className="text-4xl font-bold font-headline text-primary">What Drives Us Every Day</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { t: "Integrity", d: "We maintain the highest ethical standards and transparency in every contract." },
              { t: "Innovation", d: "Integrating the latest AI and building technologies to optimize outcomes." },
              { t: "Excellence", d: "A relentless pursuit of perfection in every brick laid and beam placed." }
            ].map((v, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl text-center border border-border hover:shadow-xl transition-shadow">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-2xl font-bold mb-4">{v.t}</h4>
                <p className="text-muted-foreground leading-relaxed">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Expert Team</h2>
              <h3 className="text-4xl font-bold font-headline text-primary">The Minds Behind The Masterpieces</h3>
            </div>
            <div className="flex items-center gap-2 text-primary font-bold">
              <Users className="h-5 w-5" /> 120+ Professionals
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <div key={i} className="group">
                <div className="relative h-96 mb-6 rounded-3xl overflow-hidden">
                  <Image
                    src={member.img?.imageUrl || "https://picsum.photos/seed/t/400/400"}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint="professional headshot"
                  />
                  <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex gap-4">
                      {/* Placeholder social icons */}
                      <div className="h-10 w-10 bg-white/20 rounded-full backdrop-blur-md cursor-pointer hover:bg-accent transition-colors"></div>
                      <div className="h-10 w-10 bg-white/20 rounded-full backdrop-blur-md cursor-pointer hover:bg-accent transition-colors"></div>
                    </div>
                  </div>
                </div>
                <h4 className="text-xl font-bold text-primary">{member.name}</h4>
                <p className="text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
