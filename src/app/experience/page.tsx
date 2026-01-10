'use client';

import { SectionWrapper } from '@/components/animations/section-wrapper';
import { Timeline } from '@/components/animations/timeline';
import { experiences, getExperienceByType } from '@/data/experience';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Milestone, BookOpen, Code, Award } from 'lucide-react';

export default function ExperiencePage() {
  const selfLearning = getExperienceByType('Self-Learning');
  const projects = getExperienceByType('Project');
  const certifications = getExperienceByType('Certification');

  return (
    <div className="min-h-screen">
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-50 z-50 animate-pulse-glow" />

      <SectionWrapper className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
             <Badge variant="outline" className="mb-4 border-secondary/50 text-secondary">
              SYSTEM_LOGS
            </Badge>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Experience <span className="text-muted-foreground">&</span> Learning
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Compiling runtime data: from initialization to complex system architecture.
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8 text-primary">
              <BookOpen className="w-6 h-6" />
              <h2 className="text-3xl font-bold">Initialization Phase</h2>
            </div>
            <div className="glass-panel p-6 rounded-xl border-l-2 border-primary">
                 <Timeline items={selfLearning} />
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
             <div className="flex items-center gap-3 mb-8 text-secondary">
              <Code className="w-6 h-6" />
              <h2 className="text-3xl font-bold">Development Cycles</h2>
            </div>
            <div className="glass-panel p-6 rounded-xl border-l-2 border-secondary">
                <Timeline items={projects} />
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
             <div className="flex items-center gap-3 mb-8 text-accent">
              <Award className="w-6 h-6" />
              <h2 className="text-3xl font-bold">Credentials Acquired</h2>
            </div>
            <div className="glass-panel p-6 rounded-xl border-l-2 border-accent">
                <Timeline items={certifications} />
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-background/20 backdrop-blur-md border border-red-500/20">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <h2 className="text-2xl font-bold text-red-400">System Vulnerabilities (Learning Gaps)</h2>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { status: 'Patching...', title: 'Cloud Infrastructure', desc: 'AWS/GCP deployment & IaC' },
                    { status: 'Scanning...', title: 'GraphQL', desc: 'Schema design & performance' },
                    { status: 'Queued', title: 'Distributed Systems', desc: 'Event sourcing & CQRS' },
                    { status: 'Queued', title: 'Performance', desc: 'Low-level browser optimization' },
                  ].map((gap, i) => (
                      <div key={i} className="p-4 rounded-lg bg-black/40 border border-white/5">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-semibold text-foreground">{gap.title}</h3>
                            <span className="text-xs text-red-400/80 font-mono">[{gap.status}]</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{gap.desc}</p>
                      </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}