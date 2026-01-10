'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SectionWrapper } from '@/components/animations/section-wrapper';
import { StaggerContainer, StaggerItem } from '@/components/animations/fade-in';
import { ArrowLeft, ArrowRight, Github, Layers, Lightbulb, Target, Zap, Cpu, Activity, Code } from 'lucide-react';

// Define the type for your project data to ensure type safety
// You can import this from your data file if exported, or define it locally based on usage
interface Project {
  slug: string;
  title: string;
  type: string;
  status: string;
  shortDescription: string;
  vision: string;
  problem: string;
  features: string[];
  techStack: string[];
  architecture: string[];
  challenges: string[];
  learnings: string[];
  futureVision: string;
  futureImprovements: string[];
  currentStatus: string;
}

export default function ProjectClient({ project }: { project: Project }) {
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'border-green-500/50 text-green-400 bg-green-500/10 shadow-[0_0_15px_-3px_rgba(74,222,128,0.3)]';
      case 'In Progress':
      case 'Active Development':
        return 'border-blue-500/50 text-blue-400 bg-blue-500/10 shadow-[0_0_15px_-3px_rgba(96,165,250,0.3)]';
      case 'Concept → MVP':
        return 'border-purple-500/50 text-purple-400 bg-purple-500/10 shadow-[0_0_15px_-3px_rgba(192,132,252,0.3)]';
      default:
        return 'border-primary/50 text-primary bg-primary/10 shadow-[0_0_15px_-3px_var(--primary)]';
    }
  };

  return (
    <div className="min-h-screen">
       {/* Background Grid & Atmosphere */}
       <div className="fixed inset-0 z-[-1]" 
        style={{
             backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.03) 1px, transparent 0)',
             backgroundSize: '40px 40px'
        }}
      />
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-[-1]" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none z-[-1]" />

      <SectionWrapper className="pt-24 pb-12 md:pt-32 md:pb-16">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/projects">
            <Button variant="ghost" className="mb-8 group text-muted-foreground hover:text-primary pl-0 hover:bg-transparent transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              RETURN_TO_ARCHIVES
            </Button>
          </Link>

          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <Badge variant="outline" className={`${getStatusStyle(project.status)} backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2`}>
                   <Activity className="w-3 h-3 animate-pulse" />
                   {project.status.toUpperCase()}
                </Badge>
                <div className="h-px w-12 bg-white/10 hidden sm:block" />
                <span className="text-sm font-mono text-muted-foreground uppercase tracking-widest">
                  {project.type}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-white text-glow">
                {project.title}
              </h1>
              
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm mb-10 relative overflow-hidden group">
                 <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-secondary" />
                 <p className="text-xl text-muted-foreground leading-relaxed relative z-10">
                    {project.shortDescription}
                </p>
                <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors duration-500" />
              </div>

              <div className="flex flex-wrap gap-2 mb-10">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="secondary" className="bg-white/5 hover:bg-white/10 text-secondary border border-white/5 px-3 py-1 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_10px_-5px_var(--secondary)]">
                    {tech}
                  </Badge>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Vision Card */}
                <Card className="glass-panel border-white/10 hover:border-primary/30 transition-all duration-300 overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Lightbulb className="w-24 h-24 rotate-12" />
                    </div>
                    <CardContent className="p-8 relative z-10">
                        <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-primary/10 text-primary shadow-[0_0_15px_-3px_var(--primary)] backdrop-blur-xl">
                            <Lightbulb className="h-6 w-6" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold mb-3 text-white">Project Vision</h2>
                            <p className="text-muted-foreground leading-relaxed">{project.vision}</p>
                        </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Problem Card */}
                <Card className="glass-panel border-white/10 hover:border-secondary/30 transition-all duration-300 overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Target className="w-24 h-24 -rotate-12" />
                    </div>
                    <CardContent className="p-8 relative z-10">
                        <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-secondary/10 text-secondary shadow-[0_0_15px_-3px_var(--secondary)] backdrop-blur-xl">
                            <Target className="h-6 w-6" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold mb-3 text-white">Problem Solved</h2>
                            <p className="text-muted-foreground leading-relaxed">{project.problem}</p>
                        </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
                <Zap className="h-6 w-6 text-accent animate-pulse" />
                <h2 className="text-3xl sm:text-4xl font-bold">System Capabilities</h2>
            </div>
            
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.features.map((feature, index) => (
                <StaggerItem key={index}>
                  <div className="group relative p-6 bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-all hover:border-primary/30">
                      <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="flex items-start gap-3 relative z-10">
                        <Cpu className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <span className="text-lg text-white/90">{feature}</span>
                      </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
             <div className="flex items-center gap-3 mb-8">
                <Layers className="h-6 w-6 text-secondary" />
                <h2 className="text-3xl sm:text-4xl font-bold">Architecture</h2>
            </div>
            
            <Card className="glass-panel border-white/10 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-50" />
              <CardContent className="p-8">
                <StaggerContainer className="grid md:grid-cols-2 gap-y-6 gap-x-12">
                  {project.architecture.map((item, index) => (
                    <StaggerItem key={index}>
                      <div className="flex items-center gap-4 group">
                        <div className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--primary)] group-hover:scale-150 transition-transform" />
                        <span className="text-muted-foreground font-mono group-hover:text-white transition-colors">{item}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
             <div className="flex items-center gap-3 mb-8">
                {/* Lucide-react doesn't have Database imported above, so we use Layers or another icon if needed, but Database is in standard lucide imports. I added Code above, let's use that or stick to imported icons */}
                <Code className="h-6 w-6 text-primary" />
                <h2 className="text-3xl sm:text-4xl font-bold">Post-Mortem Analysis</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-red-500/30 transition-colors">
                  <h3 className="font-bold text-xl mb-6 text-white border-b border-white/10 pb-4 flex items-center gap-2">
                    <span className="text-red-400">⚠</span> Challenges
                  </h3>
                  <ul className="space-y-4">
                    {project.challenges.map((challenge, index) => (
                      <li key={index} className="flex gap-3 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                        {challenge}
                      </li>
                    ))}
                  </ul>
              </div>

               <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-green-500/30 transition-colors">
                  <h3 className="font-bold text-xl mb-6 text-white border-b border-white/10 pb-4 flex items-center gap-2">
                    <span className="text-green-400">✓</span> Knowledge Gained
                  </h3>
                  <ul className="space-y-4">
                    {project.learnings.map((learning, index) => (
                      <li key={index} className="flex gap-3 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                        {learning}
                      </li>
                    ))}
                  </ul>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <Card className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 backdrop-blur-md">
              <CardContent className="p-8">
                <div className="mb-8">
                    <h3 className="font-bold text-lg mb-4 text-primary uppercase tracking-widest flex items-center gap-2">
                        <Code className="w-4 h-4" /> Future Roadmap
                    </h3>
                    <p className="text-white/80 text-lg mb-6">{project.futureVision}</p>
                    
                    <div className="space-y-3 pl-4 border-l-2 border-primary/30">
                        {project.futureImprovements.map((improvement, index) => (
                            <div key={index} className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors">
                                <ArrowRight className="h-4 w-4 text-primary" />
                                {improvement}
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
                    <div className="flex items-center gap-2">
                         <div className={`w-2 h-2 rounded-full ${project.currentStatus === 'Completed' ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : 'bg-blue-500 shadow-[0_0_8px_#3b82f6]'} animate-pulse`} />
                        <span className="text-sm font-mono text-muted-foreground">
                            STATUS: <span className="text-white font-bold">{project.currentStatus.toUpperCase()}</span>
                        </span>
                    </div>
                    
                    <Button variant="outline" className="border-primary/50 hover:bg-primary/20 text-primary hover:text-white transition-all">
                        <Github className="mr-2 h-4 w-4" /> View Repository
                    </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}