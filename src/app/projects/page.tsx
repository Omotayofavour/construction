
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const categories = ["All", "Residential", "Commercial", "Industrial", "Infrastructure"];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  
  const allProjects = [
    { id: '1', title: 'Skyline Residence', category: 'Residential', image: PlaceHolderImages.find(i => i.id === 'project-1') },
    { id: '2', title: 'Vertex Office Hub', category: 'Commercial', image: PlaceHolderImages.find(i => i.id === 'project-2') },
    { id: '3', title: 'Eco Valley Park', category: 'Infrastructure', image: PlaceHolderImages.find(i => i.id === 'project-3') },
    { id: '4', title: 'Titan Logistics', category: 'Industrial', image: PlaceHolderImages.find(i => i.id === 'project-4') },
    { id: '5', title: 'Azure Harbor Bridge', category: 'Infrastructure', image: { imageUrl: 'https://picsum.photos/seed/p5/800/600', description: 'Harbor Bridge' } },
    { id: '6', title: 'The Modern Loft', category: 'Residential', image: { imageUrl: 'https://picsum.photos/seed/p6/800/600', description: 'Modern Loft' } },
  ];

  const filteredProjects = filter === "All" 
    ? allProjects 
    : allProjects.filter(p => p.category === filter);

  return (
    <div className="bg-background min-h-screen pb-24">
      {/* Header */}
      <section className="bg-primary py-24 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold font-headline mb-6">Our Portfolio</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Discover a showcase of our most ambitious and successful construction projects across various sectors.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="container mx-auto px-4 -mt-8">
        <div className="bg-white p-2 rounded-2xl shadow-xl flex justify-center max-w-3xl mx-auto border border-border">
          <Tabs defaultValue="All" className="w-full">
            <TabsList className="grid w-full grid-cols-3 md:grid-cols-5 bg-transparent h-auto">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat}
                  value={cat}
                  onClick={() => setFilter(cat)}
                  className="data-[state=active]:bg-accent data-[state=active]:text-white h-12 rounded-xl transition-all"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Grid */}
      <section className="container mx-auto px-4 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-border hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.image?.imageUrl || "https://picsum.photos/seed/def/800/600"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  data-ai-hint="construction architecture"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary/90 text-white text-xs font-bold px-4 py-2 rounded-full backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-3">{project.title}</h3>
                  <p className="text-muted-foreground mb-6 line-clamp-2">
                    A testament to modern engineering and sustainable architectural practices, built to exceed industry standards.
                  </p>
                </div>
                <Link href={`/projects/${project.id}`}>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors border-primary/20 text-primary">
                    View Project Details
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
