'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { title: 'About', href: '#about' },
  { title: 'Projects', href: '#projects' },
  { title: 'Contact', href: '#contact' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false); // Close menu on link click
  };

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <header className="sticky top-0 z-50 py-4 px-6 flex justify-between items-center bg-background/80 backdrop-blur-sm border-b">
      <a href="#" onClick={(e) => handleLinkClick(e, '#hero')}>
        <h1 className="text-2xl font-bold text-primary">MyPortfolio</h1>
      </a>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex gap-4">
        {navLinks.map((link) => (
          <Button variant="ghost" asChild key={link.title}>
            <a href={link.href} onClick={(e) => handleLinkClick(e, link.href)}>
              {link.title}
            </a>
          </Button>
        ))}
      </nav>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <Button onClick={() => setIsOpen(!isOpen)} variant="ghost" size="icon">
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={menuVariants}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 w-full bg-background border-b"
          >
            <nav className="flex flex-col items-center p-4">
              {navLinks.map((link) => (
                <Button variant="ghost" asChild key={link.title} className="w-full my-1">
                  <a href={link.href} onClick={(e) => handleLinkClick(e, link.href)}>
                    {link.title}
                  </a>
                </Button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
