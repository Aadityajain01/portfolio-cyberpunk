'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionWrapper } from '@/components/animations/section-wrapper';
import { ProjectCard } from '@/components/animations/project-card';
import { StaggerContainer, StaggerItem } from '@/components/animations/fade-in';
import { siteConfig } from '@/data/site';
import { getFeaturedProjects } from '@/data/projects';
import { ArrowRight, Code, Database, Layers, Terminal, Cpu, Network } from 'lucide-react';

const featuredProjects = getFeaturedProjects();

const whatIDo = [
  {
    icon: <Network className="h-6 w-6" />,
    title: 'BACKEND_ARCH',
    description:
      'Designing robust API networks and database structures. Scalability priority: HIGH.',
  },
  {
    icon: <Code className="h-6 w-6" />,
    title: 'FRONTEND_UI',
    description:
      'Responsive interface deployment. Component reusability and performance optimization protocols.',
  },
  {
    icon: <Cpu className="h-6 w-6" />,
    title: 'PRODUCT_DEV',
    description:
      'Full lifecycle management from concept initialization to final deployment. User-focused solutions.',
  },
  {
    icon: <Database className="h-6 w-6" />,
    title: 'SYSTEMS_THINKING',
    description:
      'Holistic development approach. Mitigation of technical debt. Long-term maintainability assurance.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen font-mono selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      
      {/* Decorative Background Elements */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 z-50"></div>
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 z-50"></div>

      {/* Hero Section */}
      <section className="relative container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-40 flex flex-col items-start border-l border-r border-border/30">
        
        <div className="absolute top-6 right-6 md:top-10 md:right-10 text-[10px] md:text-xs text-muted-foreground hidden sm:block">
          <p>SYS.VER.2.0.4</p>
          <p>STATUS: ONLINE</p>
          <div className="flex gap-1 mt-2">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            <span className="w-2 h-2 bg-primary/30 rounded-full"></span>
            <span className="w-2 h-2 bg-primary/30 rounded-full"></span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-block border border-primary/50 bg-primary/10 px-3 py-1 text-xs md:text-sm text-primary backdrop-blur-sm"
        >
          &gt; INITIALIZING PORTFOLIO SEQUENCE...
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl w-full"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tighter break-words"
          >
            {siteConfig.name.toUpperCase()}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="text-lg sm:text-2xl md:text-3xl text-primary font-semibold mb-6 border-l-4 border-primary pl-4"
          >
            {siteConfig.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            className="text-base sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed"
          >
            // {siteConfig.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <Link href="/projects" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-lg border-2 border-primary bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-none clip-path-slant relative overflow-hidden group">
                <span className="relative z-10">EXECUTE_PROJECTS</span>
              </Button>
            </Link>
            <Link href="/contact" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-lg border-2 rounded-none hover:bg-white/5 transition-colors">
                ESTABLISH_UPLINK
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* What I Do Section */}
      <SectionWrapper className="py-16 md:py-20 border-t border-border/50 bg-black/50" id="what-i-do">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 mb-12"
          >
             <span className="text-primary text-xl md:text-2xl font-bold">[ 01 ]</span>
            <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-widest">
              Core_Capabilities
            </h2>
            <div className="h-px bg-border flex-grow ml-4 hidden sm:block"></div>
          </motion.div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whatIDo.map((item, index) => (
              <StaggerItem key={index}>
                <div className="h-full group border border-border bg-card/20 hover:border-primary/80 transition-all duration-300 p-6 relative overflow-hidden">
                  
                  {/* Hover Glitch Decoration */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/10 to-transparent -translate-y-10 translate-x-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500"></div>

                  <div className="w-12 h-12 border border-primary/30 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-black transition-colors duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                  
                  {/* Corner Accents */}
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </SectionWrapper>

      {/* Featured Projects Section */}
      <SectionWrapper className="py-16 md:py-20" id="projects">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
             className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 mb-12"
          >
             <span className="text-accent text-xl md:text-2xl font-bold">[ 02 ]</span>
            <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-widest">
              Deployments
            </h2>
             <div className="h-px bg-border flex-grow ml-4 hidden sm:block"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12 md:mt-16"
          >
            <Link href="/projects" className="block w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-none border-primary text-primary hover:bg-primary hover:text-black px-10 py-6 text-base md:text-lg tracking-widest uppercase">
                &gt; Access_All_Projects
              </Button>
            </Link>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Call to Action Section */}
      <SectionWrapper className="py-16 md:py-24 border-t border-border/50 relative overflow-hidden">
        {/* Background Grid Animation - Contained to prevent overflow */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
             style={{ 
               backgroundImage: 'linear-gradient(0deg, transparent 24%, var(--primary) 25%, var(--primary) 26%, transparent 27%, transparent 74%, var(--primary) 75%, var(--primary) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, var(--primary) 25%, var(--primary) 26%, transparent 27%, transparent 74%, var(--primary) 75%, var(--primary) 76%, transparent 77%, transparent)', 
               backgroundSize: '50px 50px' 
             }}>
        </div>

        <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background/80 backdrop-blur-md p-6 md:p-10 border border-primary/20"
          >
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-6 break-words">
              READY TO COLLABORATE?
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Transmission open for new opportunities. Let's engineer the future.
            </p>
            <Link href="/contact" className="block w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto rounded-none h-14 px-8 md:px-10 text-lg md:text-xl bg-primary text-black hover:bg-primary/80 font-bold whitespace-normal">
                INITIATE_CONTACT_PROTOCOL
              </Button>
            </Link>
          </motion.div>
        </div>
      </SectionWrapper>
    </div>
  );
}