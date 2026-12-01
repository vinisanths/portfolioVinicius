import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, BookOpen, FileText, Github, Linkedin, Terminal, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Início' },
    { path: '/about', label: 'Sobre' },
    { path: '/skills', label: 'Competências' },
    { path: '/projects', label: 'Projetos' },
    { path: '/case-studies', label: 'Arquiteturas', icon: FileText },
    { path: '/blog', label: 'Artigos', icon: BookOpen },
    { path: '/contact', label: 'Contato' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/75 backdrop-blur-md border-b border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand Logo & Terminal Tag */}
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700/70 flex items-center justify-center text-emerald-400 group-hover:border-emerald-500/50 group-hover:bg-slate-800/80 transition-all shadow-sm">
                <Terminal size={16} className="group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-sm font-semibold text-slate-100 group-hover:text-emerald-400 transition-colors tracking-tight">
                  vinicius<span className="text-emerald-400">.cloud</span>
                </span>
                <span className="text-[10px] text-slate-400 font-mono hidden sm:inline-block">
                  AWS Certified
                </span>
              </div>
            </Link>

            {/* Disponibilidade Status Badge (Executive Style) */}
            <div className="hidden xl:flex items-center space-x-2 px-2.5 py-1 rounded-full bg-slate-900/80 border border-emerald-500/30 text-[11px] text-slate-300 font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-slate-200">Disponível para oportunidades</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-3 py-1.5 text-xs lg:text-sm font-medium transition-all duration-200 rounded-md flex items-center gap-1.5 ${
                    active
                      ? 'text-emerald-400 bg-slate-900/90 shadow-sm border border-slate-800'
                      : 'text-slate-300 hover:text-slate-100 hover:bg-slate-900/50'
                  }`}
                >
                  {IconComponent && (
                    <IconComponent 
                      size={14} 
                      className={active ? 'text-emerald-400' : 'text-slate-400'}
                    />
                  )}
                  <span>{item.label}</span>
                  {active && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute -bottom-[17px] left-2 right-2 h-0.5 bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-500 rounded-full"
                      initial={false}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Quick External Links (GitHub & LinkedIn) */}
          <div className="hidden lg:flex items-center space-x-2 pl-2 border-l border-slate-800/80">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de Vinicius Santos"
              className="p-2 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-900 transition-colors border border-transparent hover:border-slate-800"
            >
              <Github size={17} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Vinicius Santos"
              className="p-2 rounded-md text-slate-400 hover:text-cyan-400 hover:bg-slate-900 transition-colors border border-transparent hover:border-slate-800"
            >
              <Linkedin size={17} />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center space-x-2">
            <div className="flex items-center px-2 py-0.5 rounded-full bg-slate-900 border border-emerald-500/30 text-[10px] text-slate-300 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse" />
              <span>Disponível</span>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors"
              aria-label="Abrir menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-slate-950/95 border-b border-slate-800/90 backdrop-blur-xl px-4 py-3 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <div className="space-y-1">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      active
                        ? 'text-emerald-400 bg-slate-900 border border-emerald-500/30 font-semibold'
                        : 'text-slate-300 hover:text-emerald-300 hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {IconComponent ? (
                        <IconComponent 
                          size={16} 
                          className={active ? 'text-emerald-400' : 'text-slate-400'}
                        />
                      ) : (
                        <span className="text-xs font-mono text-slate-500">&gt;</span>
                      )}
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight
                      size={14}
                      className={active ? 'text-emerald-400' : 'text-slate-600'}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Quick social in mobile */}
            <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between px-2 text-xs text-slate-400">
              <span className="font-mono">Links profissionais</span>
              <div className="flex items-center space-x-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-md hover:text-emerald-400 hover:bg-slate-900 transition-colors"
                >
                  <Github size={16} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-md hover:text-cyan-400 hover:bg-slate-900 transition-colors"
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
