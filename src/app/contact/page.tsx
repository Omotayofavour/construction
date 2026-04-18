
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log(values);
    setIsSubmitting(false);
    setIsSuccess(true);
    toast({
      title: "Inquiry Sent!",
      description: "Thank you for reaching out. We will get back to you shortly.",
    });
  }

  return (
    <div className="bg-background min-h-screen pb-24">
      {/* Header */}
      <section className="bg-primary py-24 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold font-headline mb-6">Contact Us</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Ready to start your journey with us? Our team is here to help you every step of the way.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 -mt-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-border">
              <h3 className="text-2xl font-bold text-primary mb-8">Get In Touch</h3>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-accent/20 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary">Office Address</h4>
                    <p className="text-muted-foreground">123 Building Way, Construction City, NY 10001</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-accent/20 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary">Phone Number</h4>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-accent/20 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary">Email Support</h4>
                    <p className="text-muted-foreground">info@modernbuild.com</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 pt-12 border-t border-border">
                <h4 className="font-bold text-primary mb-4">Follow Our Progress</h4>
                <div className="flex gap-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-10 w-10 bg-primary/5 rounded-full hover:bg-accent transition-colors cursor-pointer border border-border"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 md:p-16 rounded-3xl shadow-xl border border-border h-full">
              {isSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
                  <div className="h-24 w-24 bg-accent/20 rounded-full flex items-center justify-center mb-8">
                    <CheckCircle2 className="h-12 w-12 text-accent" />
                  </div>
                  <h2 className="text-4xl font-bold text-primary mb-4">Message Received!</h2>
                  <p className="text-lg text-muted-foreground max-w-md mx-auto mb-10">
                    Thank you for your inquiry. One of our experts will review your request and get back to you within 24 hours.
                  </p>
                  <Button onClick={() => setIsSuccess(false)} variant="outline">Send Another Message</Button>
                </div>
              ) : (
                <>
                  <h3 className="text-3xl font-bold text-primary mb-4">Send An Inquiry</h3>
                  <p className="text-muted-foreground mb-12">
                    Fill out the form below and we'll connect you with the right department to discuss your requirements.
                  </p>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" {...field} className="h-12 bg-background" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address</FormLabel>
                              <FormControl>
                                <Input placeholder="john@example.com" {...field} className="h-12 bg-background" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Subject</FormLabel>
                            <FormControl>
                              <Input placeholder="Project Inquiry - Residential" {...field} className="h-12 bg-background" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Your Message</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Tell us about your project..." {...field} className="min-h-[150px] bg-background" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" className="w-full md:w-auto px-12 h-14 bg-primary text-white font-bold" disabled={isSubmitting}>
                        {isSubmitting ? "Sending..." : "Send Message"} <Send className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </Form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="container mx-auto px-4 mt-24">
        <div className="h-[400px] w-full bg-muted rounded-3xl overflow-hidden relative border border-border">
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            <p className="text-xl font-medium flex items-center gap-2">
              <MapPin className="h-6 w-6" /> Interactive Map Placeholder
            </p>
          </div>
          {/* Real Map Integration would go here */}
        </div>
      </section>
    </div>
  );
}
