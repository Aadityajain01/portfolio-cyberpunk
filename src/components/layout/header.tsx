'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader, SheetDescription } from '@/components/ui/sheet';
import { siteConfig } from '@/data/site';
import { Moon, Sun, Menu, Cpu, Terminal } from 'lucide-react';
import { useTheme } from 'next-themes';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'; // Ensure accessibility if needed, or just hide title

const navLinks = siteConfig.nav;

export function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container flex h-16 items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="p-1 rounded bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
             <Terminal className="w-5 h-5 text-primary" />
          </div>
          <motion.span
            className="text-lg font-bold font-mono tracking-tight"
          >
            {siteConfig.name}
          </motion.span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <motion.div
                className="relative text-sm font-medium font-mono transition-colors hover:text-primary tracking-wide"
              >
                {link.title}
                {pathname === link.href && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-primary shadow-[0_0_10px_var(--primary)]"
                  />
                )}
              </motion.div>
            </Link>
          ))}
          {mounted && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-md hover:bg-primary/10 text-primary transition-colors border border-transparent hover:border-primary/20"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </motion.button>
          )}
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 hover:text-primary">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85vw] sm:w-[400px] border-l border-primary/20 bg-background/95 backdrop-blur-xl p-0">
             {/* Accessibility Title (Required by some Sheet implementations) */}
             <SheetHeader className="sr-only">
               <SheetTitle>Mobile Navigation Menu</SheetTitle>
               <SheetDescription>Navigate through site pages</SheetDescription>
             </SheetHeader>

            <div className="flex flex-col h-full">
              {/* Mobile Header */}
              <div className="p-6 border-b border-primary/10 flex items-center justify-between">
                 <div className="flex items-center gap-2 text-primary">
                    <Cpu className="w-5 h-5 animate-pulse" />
                    <span className="font-mono font-bold tracking-widest">SYSTEM_NAV</span>
                 </div>
                 {/* Theme Toggle Mobile */}
                 {mounted && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    className="h-9 w-9 border border-white/10"
                  >
                    {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </Button>
                )}
              </div>

              {/* Mobile Links */}
              <nav className="flex flex-col p-6 space-y-2">
                {navLinks.map((link, index) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                  >
                    <motion.div
                       initial={{ opacity: 0, x: 20 }}
                       animate={{ opacity: 1, x: 0 }}
                       transition={{ delay: index * 0.1 }}
                       className={`group flex items-center p-4 rounded-lg border transition-all duration-300 ${
                         pathname === link.href 
                           ? 'bg-primary/10 border-primary/50 text-primary' 
                           : 'bg-transparent border-transparent hover:bg-white/5 hover:border-white/10'
                       }`}
                    >
                      <span className={`font-mono text-sm mr-4 ${pathname === link.href ? 'text-primary' : 'text-muted-foreground'}`}>
                        0{index + 1}
                      </span>
                      <span className="text-lg font-bold tracking-wide">{link.title}</span>
                      {pathname === link.href && (
                        <div className="ml-auto w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
                      )}
                    </motion.div>
                  </Link>
                ))}
              </nav>

              {/* Mobile Footer Decor */}
              <div className="mt-auto p-6 border-t border-primary/10">
                 <div className="text-xs font-mono text-muted-foreground text-center opacity-50">
                    SYS.VER.2.0.4 // ONLINE
                 </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
}