'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface TimelineItem {
  year?: string;
  title: string;
  description: string;
  highlights?: string[];
  status?: string;
}

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

export function Timeline({ items, className = '' }: TimelineProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Timeline line */}
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-primary/20 rounded-full" />

      {/* Timeline items */}
      <div className="space-y-8">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative pl-12"
          >
            {/* Timeline dot */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
              className="absolute left-2 top-4 w-4 h-4 rounded-full bg-primary border-4 border-background"
            />

            <Card className="border-border/50 hover:border-primary/30 transition-all duration-300 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  {item.year && (
                    <Badge variant="outline" className="font-mono text-xs">
                      {item.year}
                    </Badge>
                  )}
                  {item.status && (
                    <Badge variant="secondary" className="text-xs">
                      {item.status}
                    </Badge>
                  )}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {item.description}
                </p>
                {item.highlights && item.highlights.length > 0 && (
                  <ul className="space-y-1">
                    {item.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-muted-foreground flex items-start gap-2"
                      >
                        <span className="text-primary mt-1">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

interface HorizontalTimelineProps {
  items: {
    title: string;
    description: string;
    timeline: string;
    status: string;
  }[];
  className?: string;
}

export function HorizontalTimeline({ items, className = '' }: HorizontalTimelineProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Horizontal line */}
      <div className="absolute top-6 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-primary/50 to-primary/20 rounded-full hidden md:block" />

      {/* Timeline items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative pt-12 md:pt-0"
          >
            {/* Timeline dot */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
              className="absolute left-1/2 md:left-6 top-6 -translate-x-1/2 md:translate-x-0 w-4 h-4 rounded-full bg-primary border-4 border-background"
            />

            <Card className="border-border/50 hover:border-primary/30 transition-all duration-300 bg-card/50 backdrop-blur-sm h-full mt-4 md:mt-8">
              <CardContent className="p-6">
                <Badge variant="outline" className="font-mono text-xs mb-3">
                  {item.timeline}
                </Badge>
                <h3 className="text-base font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {item.description}
                </p>
                <Badge variant="secondary" className="text-xs">
                  {item.status}
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
