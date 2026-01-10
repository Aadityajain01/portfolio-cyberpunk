'use client';

import { SectionWrapper } from '@/components/animations/section-wrapper';
import { HorizontalTimeline } from '@/components/animations/timeline';
import { roadmapItems, currentFocus, longTermGoals } from '@/data/vision';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Compass, Telescope, Flag } from 'lucide-react';

export default function VisionPage() {
  return (
    <div className="min-h-screen">
      <div className="fixed inset-0 z-[-1] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <SectionWrapper className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
             <div className="flex items-center gap-2 mb-4 text-secondary">
                <Compass className="w-6 h-6 animate-spin-slow" />
                <span className="font-mono text-sm tracking-widest">NAVIGATION_SYSTEM</span>
             </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Vision <span className="text-muted-foreground">&</span> Roadmap
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Trajectory calculations and future waypoints.
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Telescope className="w-6 h-6 text-primary" />
                Current Focus
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {currentFocus.map((item, index) => (
                <div
                  key={index}
                  className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 overflow-hidden transition-all"
                >
                  <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">{item.title}</h3>
                    <p className="text-muted-foreground group-hover:text-white/80 transition-colors">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Execution Roadmap</h2>
            <div className="bg-background/40 backdrop-blur-xl border-y border-white/10 py-12">
                 <HorizontalTimeline items={roadmapItems} />
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Flag className="w-6 h-6 text-accent" />
                Long-Term Objectives
            </h2>
            <div className="space-y-4">
              {longTermGoals.map((goal, index) => (
                <div key={index} className="flex gap-6 p-6 rounded-xl border border-white/5 hover:bg-white/5 transition-colors">
                    <div className="text-4xl font-black text-white/10">0{index + 1}</div>
                    <div>
                        <h3 className="font-bold text-xl mb-2 text-foreground">{goal.title}</h3>
                        <p className="text-muted-foreground">{goal.description}</p>
                    </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}