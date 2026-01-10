'use client';

import { useState } from 'react';
import { SectionWrapper } from '@/components/animations/section-wrapper';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { contactInfo, socialLinks } from '@/data/site';
import { Github, Linkedin, Twitter, Mail, Send, Radio } from 'lucide-react';

const iconMap = {
  Github: Github,
  Linkedin: Linkedin,
  Twitter: Twitter,
  Mail: Mail,
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen">
      <div className="fixed -right-20 top-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      <SectionWrapper className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm font-medium">Channel Open</span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Establish <span className="text-primary text-glow">Uplink</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Awaiting transmission. Responses typically within 24-48 hours.
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Form */}
            <Card className="bg-background/40 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/50">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                    <Radio className="w-5 h-5 text-primary" />
                    Secure Message Protocol
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="name" className="text-xs uppercase tracking-wider text-muted-foreground">Identity</Label>
                        <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Name" required className="bg-white/5 border-white/10 focus:border-primary/50" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-xs uppercase tracking-wider text-muted-foreground">Frequency (Email)</Label>
                        <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email" required className="bg-white/5 border-white/10 focus:border-primary/50" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-xs uppercase tracking-wider text-muted-foreground">Subject</Label>
                    <Input id="subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="Topic" required className="bg-white/5 border-white/10 focus:border-primary/50" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-xs uppercase tracking-wider text-muted-foreground">Payload</Label>
                    <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Message content..." rows={6} required className="bg-white/5 border-white/10 focus:border-primary/50" />
                  </div>

                  <Button type="submit" className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-bold tracking-wide" disabled={isSubmitting}>
                    {isSubmitting ? 'TRANSMITTING...' : 'INITIATE TRANSFER'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Info */}
            <div className="space-y-8">
               <div className="bg-gradient-to-br from-white/5 to-transparent p-1 rounded-2xl">
                   <div className="bg-black/40 backdrop-blur-md rounded-xl p-8 h-full">
                       <h3 className="text-xl font-bold mb-6 text-white border-b border-white/10 pb-4">Signal Coordinates</h3>
                       
                       <div className="space-y-6">
                           <div>
                               <p className="text-xs text-muted-foreground uppercase mb-1">Direct Line</p>
                               <a href={`mailto:${contactInfo.email}`} className="text-lg text-primary hover:text-glow transition-all">{contactInfo.email}</a>
                           </div>
                           <div>
                               <p className="text-xs text-muted-foreground uppercase mb-1">Base Location</p>
                               <p className="text-lg text-white">{contactInfo.location}</p>
                           </div>
                       </div>
                   </div>
               </div>

                <div className="grid grid-cols-2 gap-4">
                    {socialLinks.map((social) => {
                      const Icon = iconMap[social.icon as keyof typeof iconMap];
                      return (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center justify-center p-6 rounded-xl bg-white/5 border border-white/10 hover:border-primary hover:bg-primary/10 transition-all duration-300 group"
                        >
                          <Icon className="h-8 w-8 text-muted-foreground group-hover:text-primary mb-3 transition-colors" />
                          <span className="text-sm font-medium">{social.name}</span>
                        </a>
                      );
                    })}
                </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}