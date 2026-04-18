
"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, MapPin, Tag, Ruler, HardHat } from "lucide-react";

export default function ProjectDetailPage() {
  const { id } = useParams();
  
  // In a real app, this would fetch from Firestore. 
  // For now, we match against placeholder data or mock it.
  const project = PlaceHolderImages.find(p => p.id === id) || {
    id: id as string,
    description: "Featured Infrastructure Project",
    imageUrl: `https://picsum.photos/seed/${id}/1200/600`,
    imageHint: "construction site"
  };

  const projectDetails = {
    location: "Manhattan, New York",
    date: "October 2023",
    category: "Commercial / Infrastructure",
    size: "150,000 sq ft",
    client: "Global Urban Dev Group",
    overview: "This landmark project represents the pinnacle of modern architectural engineering. Integrating sustainable materials and advanced structural design, it serves as a blueprint for future-ready urban infrastructure.",
    highlights: [
      "LEED Platinum Certification for sustainability.",
      "Integrated AI-driven energy management systems.",
      "Innovative use of recycled high-tensile steel.",
      "Completion delivered 2 months ahead of schedule."
    ]
  };

  return (
    <div className="bg-background min-h-screen pb-24">
      <section className="relative h-[60vh] w-full">
        <Image
          src={project.imageUrl}
          alt={project.description}
          fill
          className="object-cover"
          priority
          data-ai-hint="modern building exterior"
        />
        <div className="absolute inset-0 bg-primary/30" />
        <div className="absolute inset-0 flex items-end pb-12">
          <div className="container mx-auto px-4">
            <Link href="/projects">
              <Button variant="outline" className="mb-6 bg-white/20 text-white border-white/40 hover:bg-white/40 backdrop-blur-md">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Portfolio
              </Button>
            </Link>
            <h1 className="text-4xl md:text-6xl font-bold text-white font-headline max-w-4xl">
              {project.description}
            </h1>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Project Overview</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {projectDetails.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-6">Key Statistics</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-muted-foreground flex items-center gap-2"><MapPin className="h-4 w-4" /> Location</span>
                    <span className="font-medium">{projectDetails.location}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-muted-foreground flex items-center gap-2"><Calendar className="h-4 w-4" /> Completion</span>
                    <span className="font-medium">{projectDetails.date}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-muted-foreground flex items-center gap-2"><Tag className="h-4 w-4" /> Category</span>
                    <span className="font-medium">{projectDetails.category}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-muted-foreground flex items-center gap-2"><Ruler className="h-4 w-4" /> Total Area</span>
                    <span className="font-medium">{projectDetails.size}</span>
                  </div>
                </div>
              </div>

              <div className="relative rounded-3xl overflow-hidden h-full min-h-[300px]">
                <Image 
                  src="https://picsum.photos/seed/plans/600/600" 
                  alt="Architectural Plans" 
                  fill 
                  className="object-cover"
                  data-ai-hint="blueprint architectural plan"
                />
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Key Highlights</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projectDetails.highlights.map((h, i) => (
                  <li key={i} className="flex gap-4 p-6 bg-accent/5 rounded-2xl border border-accent/10">
                    <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center shrink-0">
                      <HardHat className="h-3 w-3 text-white" />
                    </div>
                    <span className="font-medium text-primary/80">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              <div className="bg-primary p-10 rounded-3xl text-white shadow-xl">
                <h3 className="text-2xl font-bold mb-6">Interested in a similar project?</h3>
                <p className="text-white/80 mb-8">
                  Our team of experts is ready to help you bring your vision to life with precision and innovation.
                </p>
                <Link href="/contact">
                  <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-primary-foreground font-bold h-14">
                    Get A Consultation
                  </Button>
                </Link>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-border">
                <h4 className="font-bold text-primary mb-4">Project Gallery</h4>
                <div className="grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="relative h-24 rounded-xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                      <Image 
                        src={`https://picsum.photos/seed/gal-${i}/300/300`} 
                        alt="Gallery" 
                        fill 
                        className="object-cover"
                        data-ai-hint="construction detail"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
