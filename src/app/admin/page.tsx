
"use client";

import { useState } from "react";
import { generateProjectDescription, GenerateProjectDescriptionInput } from "@/ai/flows/ai-project-description-assistant";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, Copy, Loader2, Building, Trash2, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [generatedContent, setGeneratedContent] = useState("");
  const [formData, setFormData] = useState<GenerateProjectDescriptionInput>({
    projectName: "",
    location: "",
    projectType: "Commercial",
    materialsUsed: [],
    projectSize: "",
    keyFeatures: [],
    challengesOvercome: [],
  });

  const [currentMaterial, setCurrentMaterial] = useState("");
  const [currentFeature, setCurrentFeature] = useState("");

  const handleGenerate = async () => {
    if (!formData.projectName || !formData.location) {
      toast({ title: "Error", description: "Project Name and Location are required.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      const result = await generateProjectDescription(formData);
      setGeneratedContent(result.description);
    } catch (error) {
      console.error(error);
      toast({ title: "AI Error", description: "Failed to generate description. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    toast({ title: "Copied!", description: "Content copied to clipboard." });
  };

  const addItem = (listName: 'materialsUsed' | 'keyFeatures', value: string, setter: (s: string) => void) => {
    if (!value.trim()) return;
    setFormData(prev => ({
      ...prev,
      [listName]: [...(prev[listName] || []), value]
    }));
    setter("");
  };

  const removeItem = (listName: 'materialsUsed' | 'keyFeatures', index: number) => {
    setFormData(prev => ({
      ...prev,
      [listName]: (prev[listName] || []).filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-12 w-12 bg-primary rounded-xl flex items-center justify-center text-white">
          <Building className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your content and leverage AI tools.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card className="shadow-lg border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              Project Description Assistant
            </CardTitle>
            <CardDescription>Enter project details to generate a professional marketing description.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Project Name</Label>
                <Input 
                  placeholder="e.g. Skyline Plaza" 
                  value={formData.projectName}
                  onChange={(e) => setFormData({...formData, projectName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input 
                  placeholder="e.g. Manhattan, NY" 
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Project Type</Label>
                <Input 
                  placeholder="e.g. Mixed-use Commercial" 
                  value={formData.projectType}
                  onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Scale/Size</Label>
                <Input 
                  placeholder="e.g. 150,000 sq ft" 
                  value={formData.projectSize}
                  onChange={(e) => setFormData({...formData, projectSize: e.target.value})}
                />
              </div>
            </div>

            {/* List Inputs */}
            <div className="space-y-4">
              <div>
                <Label className="mb-2 block">Key Materials</Label>
                <div className="flex gap-2">
                  <Input 
                    placeholder="Add material..." 
                    value={currentMaterial}
                    onChange={(e) => setCurrentMaterial(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addItem('materialsUsed', currentMaterial, setCurrentMaterial)}
                  />
                  <Button size="icon" variant="outline" onClick={() => addItem('materialsUsed', currentMaterial, setCurrentMaterial)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {formData.materialsUsed.map((m, i) => (
                    <span key={i} className="inline-flex items-center gap-1 px-3 py-1 bg-primary/5 rounded-full text-xs font-medium border border-primary/20">
                      {m}
                      <button onClick={() => removeItem('materialsUsed', i)} className="hover:text-destructive"><Trash2 className="h-3 w-3" /></button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <Label className="mb-2 block">Key Features</Label>
                <div className="flex gap-2">
                  <Input 
                    placeholder="Add feature..." 
                    value={currentFeature}
                    onChange={(e) => setCurrentFeature(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addItem('keyFeatures', currentFeature, setCurrentFeature)}
                  />
                  <Button size="icon" variant="outline" onClick={() => addItem('keyFeatures', currentFeature, setCurrentFeature)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {formData.keyFeatures?.map((f, i) => (
                    <span key={i} className="inline-flex items-center gap-1 px-3 py-1 bg-accent/5 rounded-full text-xs font-medium border border-accent/20">
                      {f}
                      <button onClick={() => removeItem('keyFeatures', i)} className="hover:text-destructive"><Trash2 className="h-3 w-3" /></button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <Button 
              className="w-full h-12 bg-primary hover:bg-primary/90" 
              onClick={handleGenerate}
              disabled={loading}
            >
              {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</> : "Generate Description"}
            </Button>
          </CardContent>
        </Card>

        {/* Output */}
        <Card className="shadow-lg border-border">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Generated Content
              {generatedContent && (
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  <Copy className="h-4 w-4 mr-2" /> Copy
                </Button>
              )}
            </CardTitle>
            <CardDescription>Your AI-crafted project description will appear here.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="min-h-[400px] w-full bg-background rounded-xl border border-dashed border-border p-6 font-body leading-relaxed text-muted-foreground">
              {generatedContent ? (
                <div className="animate-in fade-in slide-in-from-top-4 duration-500 whitespace-pre-wrap text-foreground">
                  {generatedContent}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 opacity-40">
                  <Sparkles className="h-12 w-12 mb-4" />
                  <p>Input project details and click generate to see the magic happen.</p>
                </div>
              )}
            </div>
            
            {generatedContent && (
              <div className="mt-8 p-6 bg-accent/5 rounded-2xl border border-accent/20">
                <h4 className="font-bold text-primary mb-2">Pro Tip:</h4>
                <p className="text-sm text-muted-foreground">
                  You can refine the generated content manually after copying it to your content management system. This AI tool is designed to provide a strong narrative foundation.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
