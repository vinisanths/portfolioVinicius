import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TerminalHeader } from '../components/TerminalHeader';
import { ExternalLink, Github, Layers, Server, BarChart3, ArrowUpRight } from 'lucide-react';
import { PROJECTS, PROFILE } from '../data/portfolio';

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<'Todos' | 'AWS & Serverless' | 'DevOps & IaC' | 'Python & BI'>('Todos');

  const filters = [
    { id: 'Todos' as const, label: 'Todos os Projetos', count: PROJECTS.length, icon: Layers },
    { id: 'AWS & Serverless' as const, label: 'AWS & Serverless', count: PROJECTS.filter(p => p.category === 'AWS & Serverless').length, icon: Server },
    { id: 'DevOps & IaC' as const, label: 'DevOps & IaC', count: PROJECTS.filter(p => p.category === 'DevOps & IaC').length, icon: Server },
    { id: 'Python & BI' as const, label: 'Python & BI', count: PROJECTS.filter(p => p.category === 'Python & BI').length, icon: BarChart3 },
  ];

  const filteredProjects = activeFilter === 'Todos'
    ? PROJECTS
    : PROJECTS.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Terminal Header */}
      <TerminalHeader
        command="kubectl get deployments --all-namespaces"
        description="Vitrine de engenharia: arquiteturas serverless na AWS, automação de infraestrutura e laboratórios DevOps"
      />

      {/* Filter Tabs */}
      <section className="py-10 bg-slate-900/40 border-b border-slate-800/80 sticky top-16 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {filters.map((filter) => {
              const IconComp = filter.icon;
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex items-center space-x-2.5 px-4 sm:px-5 py-2.5 rounded-lg font-mono text-xs sm:text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-emerald-500 text-slate-950 shadow-glow font-semibold'
                      : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-emerald-500/40 hover:text-white'
                  }`}
                >
                  <IconComp size={15} className={isActive ? 'text-slate-950' : 'text-slate-400'} />
                  <span>{filter.label}</span>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-mono ${
                    isActive ? 'bg-slate-950/20 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-slate-900/60 border border-slate-800/80 rounded-xl overflow-hidden group hover:border-emerald-500/40 transition-all duration-300 shadow-card flex flex-col justify-between backdrop-blur-md"
                >
                  <div>
                    {/* Project Image */}
                    <div className="relative aspect-video overflow-hidden border-b border-slate-800/80">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
                      />
                      <div className="absolute top-3 right-3">
                        <span className="px-2.5 py-1 rounded bg-slate-950/80 backdrop-blur-md font-mono text-[11px] text-emerald-400 border border-slate-800">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="font-semibold text-lg text-slate-100 mb-2.5 group-hover:text-emerald-300 transition-colors leading-snug">
                        {project.title}
                      </h3>
                      
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                        {project.description}
                      </p>

                      {/* Tech Stack Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/70">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-slate-300 group-hover:border-slate-700 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-6 pt-0 flex flex-col sm:flex-row gap-2.5">
                    {project.websiteLink && (
                      <a
                        href={project.websiteLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-xs font-mono text-emerald-300 hover:text-emerald-200 hover:bg-emerald-500/20 hover:border-emerald-400/60 transition-all shadow-sm"
                      >
                        <ExternalLink size={14} />
                        <span>Demo Online</span>
                      </a>
                    )}
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs font-mono text-slate-200 hover:text-white hover:border-emerald-500/50 hover:bg-slate-900 transition-all shadow-sm"
                    >
                      <Github size={15} />
                      <span>{project.websiteLink ? 'GitHub' : 'Ver Repositório no GitHub'}</span>
                      <ArrowUpRight size={14} className="text-slate-500 group-hover:text-emerald-400" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-slate-800/80 bg-slate-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-slate-900/60 border border-emerald-500/20 p-10 sm:p-12 rounded-2xl shadow-glow backdrop-blur-md">
            <h2 className="font-mono text-2xl sm:text-3xl font-bold text-white mb-3">
              Quer analisar estes projetos em profundidade?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
              Explore os estudos de caso arquiteturais detalhados com desafios, desenhos de solução e pilares do Well-Architected Framework.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/case-studies"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-lg font-mono text-sm transition-all shadow-glow"
              >
                <span>Ver Estudos de Arquitetura</span>
                <ExternalLink size={16} className="ml-2" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 border border-slate-700 bg-slate-900/80 hover:bg-slate-900 text-slate-200 hover:text-white font-semibold rounded-lg font-mono text-sm transition-all"
              >
                <Github className="mr-2 h-4 w-4" />
                GitHub Completo
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
