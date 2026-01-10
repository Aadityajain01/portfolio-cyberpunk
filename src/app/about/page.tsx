'use client';

import { SectionWrapper } from '@/components/animations/section-wrapper';
import { Timeline } from '@/components/animations/timeline';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { aboutContent, personalPhilosophy } from '@/data/about';
import { Badge } from '@/components/ui/badge';
import { Brain, Cpu, Target } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
       {/* Background Elements */}
       <div className="fixed inset-0 pointer-events-none z-[-1]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] opacity-50" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] opacity-50" />
      </div>

      <SectionWrapper className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto relative">
             <div className="absolute -left-12 top-0 text-9xl font-bold text-white/5 pointer-events-none select-none -z-10">
              01
            </div>
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary bg-primary/10 backdrop-blur-md">
              IDENTITY_VERIFIED
            </Badge>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50">
              About Me
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed border-l-2 border-primary/50 pl-6">
              {aboutContent.introduction}
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Brain className="w-8 h-8 text-secondary animate-pulse-glow" />
              <h2 className="text-3xl sm:text-4xl font-bold">Neural Architecture</h2>
            </div>
            
            <div className="glass-panel p-8 rounded-2xl mb-12 border-l-4 border-l-secondary">
               <p className="text-lg text-muted-foreground">
                {aboutContent.thinking}
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {personalPhilosophy.map((item, index) => (
                <Card
                  key={index}
                  className="bg-background/20 backdrop-blur-md border-white/10 hover:border-primary/50 transition-all duration-500 group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <CardHeader>
                    <CardTitle className="text-xl text-primary group-hover:text-glow transition-all">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground group-hover:text-foreground transition-colors">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Target className="w-8 h-8 text-primary animate-pulse-glow" />
              <h2 className="text-3xl sm:text-4xl font-bold">
                Active Directives
              </h2>
            </div>
            <div className="space-y-4">
              {aboutContent.currentFocus.map((item, index) => (
                <div
                  key={index}
                  className="relative p-6 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300 backdrop-blur-sm"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-transparent opacity-50 rounded-l-xl" />
                  <h3 className="font-semibold text-lg mb-2 text-white">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
               <Cpu className="w-8 h-8 text-secondary animate-pulse-glow" />
               <h2 className="text-3xl sm:text-4xl font-bold">
                Data Stream
              </h2>
            </div>
            <div className="p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent">
                <div className="bg-background/80 backdrop-blur-xl rounded-xl p-8">
                    <Timeline items={aboutContent.learningTimeline} />
                </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}