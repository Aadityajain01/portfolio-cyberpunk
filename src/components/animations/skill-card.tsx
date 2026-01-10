'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skill } from '@/data/skills';

interface SkillCardProps {
  skill: Skill;
  index?: number;
}

export function SkillCard({ skill, index = 0 }: SkillCardProps) {
  const getConfidenceColor = (confidence: Skill['confidence']) => {
    switch (confidence) {
      case 'Expert':
        return 'text-green-500';
      case 'Advanced':
        return 'text-blue-500';
      case 'Proficient':
        return 'text-purple-500';
      case 'Learning':
        return 'text-yellow-500';
      default:
        return 'text-primary';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.05, y: -2 }}
    >
      <Card className="h-full border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 bg-card/50 backdrop-blur-sm cursor-default">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{skill.icon}</span>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm truncate">{skill.name}</h3>
              <Badge variant="outline" className={`text-xs mt-1 ${getConfidenceColor(skill.confidence)}`}>
                {skill.confidence}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
