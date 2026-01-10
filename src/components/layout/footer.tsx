'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { socialLinks } from '@/data/site';
import { Github, Linkedin, Twitter, Mail, ExternalLink } from 'lucide-react';

const iconMap = {
  Github,
  Linkedin,
  Twitter,
  Mail,
};

export function Footer() {
  return (
    <footer className="border-t mt-auto">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm text-muted-foreground"
          >
            © {new Date().getFullYear()} Aaditya Jain. Built with{' '}
            <span className="text-primary">Next.js</span> &{' '}
            <span className="text-primary">Framer Motion</span>.
          </motion.div>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = iconMap[social.icon as keyof typeof iconMap];
              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.name}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
