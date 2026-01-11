'use client';

import { SectionWrapper } from '@/components/animations/section-wrapper';
import { SkillCard } from '@/components/animations/skill-card';
import { StaggerContainer, StaggerItem } from '@/components/animations/fade-in';
import { Card, CardContent } from '@/components/ui/card';
import { skills, skillCategories } from '@/data/skills';
import { getSkillsByCategory } from '@/data/skills';

export default function SkillsPage() {
  return (
    <div className="min-h-screen">
      <SectionWrapper className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
             <div className="inline-block px-3 py-1 mb-4 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-mono tracking-widest">
                ARSENAL_LOADED
             </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
              Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Stack</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Operational tools and frameworks for high-velocity development.
            </p>
          </div>
        </div>
      </SectionWrapper>
{/* 
      <SectionWrapper className="py-12">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {[
                { label: 'Expert', description: 'Mastery Level' },
                { label: 'Advanced', description: 'High Proficiency' },
                { label: 'Proficient', description: 'Operational' },
                { label: 'Learning', description: 'Acquiring Data' },
              ].map((item, i) => (
                <Card
                  key={item.label}
                  className="bg-white/5 border-white/10 hover:border-primary/50 transition-colors backdrop-blur-sm"
                >
                  <CardContent className="p-4 text-center">
                    <h3 className={`font-mono text-lg mb-1 ${i === 0 ? 'text-primary' : 'text-foreground'}`}>{item.label}</h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper> */}

      {skillCategories.map((category, categoryIndex) => {
        const categorySkills = getSkillsByCategory(category);
        return (
          <SectionWrapper
            key={category}
            className="py-12"
          >
            <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    {category}
                    </h2>
                    <div className="h-px bg-white/10 flex-grow" />
                </div>
                
                <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {categorySkills.map((skill, index) => (
                    <StaggerItem key={skill.name}>
                       {/* You might want to update the SkillCard component itself to match the theme, 
                           but putting it in a container helps. 
                           For now, we assume SkillCard renders a Card internally. 
                           We can wrap it or just let it inherit styles if it uses standard Card components.
                       */}
                      <div className="group relative">
                        <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <SkillCard skill={skill} index={index} />
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </div>
          </SectionWrapper>
        );
      })}
    </div>
  );
}