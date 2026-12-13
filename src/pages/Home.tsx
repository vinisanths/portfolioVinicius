import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ExternalLink, 
  Github, 
  Linkedin, 
  Mail, 
  ArrowRight, 
  Terminal, 
  ShieldCheck, 
  Cpu, 
  Layers, 
  Radio, 
  Award,
  Sparkles,
  GitBranch
} from 'lucide-react';
import { Grid3DBackground } from '../components/Grid3D';
import { Typewriter } from '../components/Typewriter';
import { PROFILE, CERTIFICATIONS, PROJECTS } from '../data/portfolio';

export const Home = () => {
  // Faixa de credenciais e métricas logo abaixo do hero
  const metrics = [
    {
      title: '3x AWS Certified',
      subtitle: 'SAA-C03 • DVA-C02 • CLF-C02',
      badge: 'Soluções & Dev',
      icon: Award,
      accent: 'emerald',
    },
    {
      title: 'Cloud & Serverless',
      subtitle: 'Arquiteturas Event-Driven na AWS',
      badge: 'Escalabilidade',
      icon: Layers,
      accent: 'cyan',
    },
    {
      title: 'Linux & IaC Local',
      subtitle: 'Shell Script, Vagrant, CloudFormation',
      badge: 'Automação Base',
      icon: Cpu,
      accent: 'emerald',
    },
    {
      title: 'Telemetria & Sistemas',
      subtitle: 'Guará Space — EJ UFMA',
      badge: 'Tempo Real & Órbita',
      icon: Radio,
      accent: 'cyan',
    },
  ];

  // 3 principais projetos em destaque
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 relative overflow-hidden">
      {/* Background sutil blueprint */}
      <Grid3DBackground />

      {/* ========================================================
          1. HERO SECTION EM DUAS COLUNAS (Assimetria Profissional)
         ======================================================== */}
      <section className="relative z-10 pt-12 pb-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* COLUNA ESQUERDA: Proposta de Valor */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-7 min-w-0"
          >
            {/* Badge superior discreto */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-xs font-mono text-slate-300 shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-emerald-400 font-medium">AWS Certified</span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-300">Solutions Architect & Developer</span>
            </div>

            {/* Título Principal (H1) Limpo e Direto */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-sans">
                {PROFILE.name}
              </h1>
              <p className="text-lg sm:text-xl font-mono text-emerald-400 font-medium">
                Cloud & DevOps Engineer Júnior
              </p>
            </div>

            {/* Parágrafo de Posicionamento Técnico */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-sans">
              Base técnica em arquitetura AWS (Serverless, VPC, IAM), Linux, Vagrant e Python com mentalidade de qualidade, evoluindo nos próximos passos para Docker, Kubernetes, Terraform e esteiras de CI/CD. Atuação em telemetria e sistemas na <strong>Guará Space (UFMA)</strong>.
            </p>

            {/* Botões de Ação (CTAs) e Links Iconográficos */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              {/* Botão Primário Sólido */}
              <Link
                to="/projects"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition-all shadow-glow hover:shadow-card-hover font-mono group"
              >
                <span>Explorar Projetos</span>
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* Botão Secundário com Borda */}
              <Link
                to="/case-studies"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-slate-900/80 hover:bg-slate-900 border border-slate-700/80 hover:border-cyan-500/50 text-slate-200 hover:text-cyan-300 font-semibold text-sm transition-all font-mono"
              >
                <Layers size={16} className="mr-2 text-cyan-400" />
                <span>Estudos de Arquitetura</span>
              </Link>

              {/* Links Iconográficos Sociais */}
              <div className="flex items-center justify-center space-x-2 pt-2 sm:pt-0 sm:pl-3 sm:border-l sm:border-slate-800">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub de Vinicius Santos"
                  className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                >
                  <Github size={18} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Vinicius Santos"
                  className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-slate-700 transition-colors"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="E-mail de Vinicius Santos"
                  className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-emerald-400 hover:border-slate-700 transition-colors"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* COLUNA DIREITA: Cartão de Terminal Realista (SSH Session) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="rounded-xl border border-slate-800 bg-slate-950/90 shadow-2xl backdrop-blur-xl overflow-hidden font-mono text-xs">
              
              {/* Barra superior de janela SSH */}
              <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800/80 flex items-center justify-between select-none">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <Terminal size={12} className="text-emerald-400" />
                  <span>vinisanths@aws-cloud:~</span>
                </div>
                <div className="w-8" />
              </div>

              {/* Corpo do Terminal SSH */}
              <div className="p-5 space-y-4 text-slate-300 leading-relaxed overflow-x-auto min-h-[340px]">
                {/* Linha 1: whoami */}
                <div>
                  <div className="text-slate-500 text-[11px] mb-1"># Sessão segura autenticada via SSH (sa-east-1)</div>
                  <div className="flex items-center space-x-2">
                    <span className="text-emerald-400 font-semibold">vinisanths@aws:~$</span>
                    <span className="text-slate-100">whoami --verbose</span>
                  </div>
                  <div className="mt-1 pl-4 text-slate-300 space-y-0.5 border-l-2 border-slate-800">
                    <div><span className="text-slate-500">name:</span> "{PROFILE.name}"</div>
                    <div><span className="text-slate-500">role:</span> "{PROFILE.role}"</div>
                    <div><span className="text-slate-500">location:</span> "{PROFILE.location}"</div>
                  </div>
                </div>

                {/* Linha 2: Certificações ativas */}
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-emerald-400 font-semibold">vinisanths@aws:~$</span>
                    <span className="text-slate-100">aws iam list-certifications</span>
                  </div>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-center">
                    {CERTIFICATIONS.map(cert => (
                      <div key={cert.code} className="bg-slate-900/90 border border-slate-800 p-1.5 rounded">
                        <div className="text-emerald-400 font-semibold text-[10px]">{cert.code}</div>
                        <div className="text-slate-500 text-[9px]">{cert.year}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Linha 3: Stack consolidada vs em estudo */}
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-emerald-400 font-semibold">vinisanths@aws:~$</span>
                    <span className="text-slate-100">cat stack.conf</span>
                  </div>
                  <div className="mt-1 pl-4 border-l-2 border-slate-800 text-[11px] space-y-1">
                    <div>
                      <span className="text-emerald-400">[core]</span>{' '}
                      <span className="text-cyan-300">AWS • Linux • Vagrant • CloudFormation • Python</span>
                    </div>
                    <div>
                      <span className="text-amber-400">[proximos_passos]</span>{' '}
                      <span className="text-slate-400">Docker • Kubernetes • Terraform • CI/CD</span>
                    </div>
                  </div>
                </div>

                {/* Linha 4: Status do ambiente com Typewriter sutil sem CLS */}
                <div className="pt-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-emerald-400 font-semibold">vinisanths@aws:~$</span>
                    <Typewriter 
                      text="systemctl is-active profile.service" 
                      delay={40} 
                      className="text-slate-200"
                    />
                  </div>
                  <div className="mt-1 flex items-center space-x-2 text-[11px] text-emerald-400 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>status: active (ready_to_deploy)</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================
          2. FAIXA DE CREDENCIAIS E MÉTRICAS TÉCNICAS
         ======================================================== */}
      <section className="relative z-10 border-y border-slate-800/80 bg-slate-900/40 backdrop-blur-md py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((m, idx) => {
              const IconComp = m.icon;
              return (
                <motion.div
                  key={m.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-colors shadow-sm"
                >
                  <div className={`p-3 rounded-lg shrink-0 ${
                    m.accent === 'emerald'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                  }`}>
                    <IconComp size={22} />
                  </div>
                  <div className="overflow-hidden">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-sm font-bold text-slate-100">{m.title}</span>
                    </div>
                    <div className="text-xs text-slate-400 font-sans truncate">{m.subtitle}</div>
                    <span className="inline-block mt-1 text-[10px] font-mono text-emerald-400/90 font-medium">
                      {m.badge}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          3. PRÉVIA DE PROJETOS EM DESTAQUE
         ======================================================== */}
      <section className="relative z-10 py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs uppercase tracking-wider mb-2">
              <GitBranch size={14} />
              <span>Implementações Técnicas</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-sans text-white">
              Projetos em Destaque
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Automação de infraestrutura na nuvem, arquiteturas serverless e laboratórios práticos na AWS e Linux.
            </p>
          </div>

          <Link
            to="/projects"
            className="mt-4 md:mt-0 inline-flex items-center text-sm font-mono text-emerald-400 hover:text-emerald-300 font-semibold group"
          >
            <span>Ver todos os projetos</span>
            <ArrowRight size={16} className="ml-1.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid de 3 Projetos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-slate-900/60 border border-slate-800/80 rounded-xl overflow-hidden hover:border-emerald-500/40 transition-all duration-300 shadow-card flex flex-col justify-between group backdrop-blur-md"
            >
              <div>
                {/* Imagem do Projeto */}
                <div className="relative aspect-video overflow-hidden border-b border-slate-800/80">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-[11px] font-mono text-emerald-400 border border-slate-800">
                      {project.category.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Conteúdo do Card */}
                <div className="p-6">
                  <h3 className="font-semibold text-lg text-slate-100 mb-2 group-hover:text-emerald-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Badges de Tecnologias */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map(tech => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-1.5 py-0.5 text-[10px] font-mono text-slate-500">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Rodapé do Card com Link */}
              <div className="p-6 pt-0 flex flex-col sm:flex-row gap-2.5">
                {project.websiteLink && (
                  <a
                    href={project.websiteLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-xs font-mono text-emerald-300 hover:text-emerald-200 hover:bg-emerald-500/20 hover:border-emerald-400/60 transition-all"
                  >
                    <ExternalLink size={14} />
                    <span>Demo Online</span>
                  </a>
                )}
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs font-mono text-slate-300 hover:text-white hover:border-emerald-500/50 hover:bg-slate-900 transition-all"
                >
                  <Github size={14} />
                  <span>{project.websiteLink ? 'GitHub' : 'Ver Repositório no GitHub'}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ========================================================
          4. CTA EXECUTIVO DE CONTATO
         ======================================================== */}
      <section className="relative z-10 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-slate-900/60 border border-emerald-500/20 p-10 sm:p-12 rounded-2xl shadow-glow backdrop-blur-md">
          <h2 className="font-mono text-2xl sm:text-3xl font-bold text-white mb-4">
            Pronto para impulsionar a confiabilidade da sua nuvem?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
            Disponível para posições e desafios em Cloud Computing, DevOps, SRE, automação com Terraform e sistemas de telemetria.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-7 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-lg font-mono text-sm transition-all shadow-glow hover:shadow-card-hover"
            >
              Iniciar Contato
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3.5 border border-slate-700 bg-slate-900/80 hover:bg-slate-900 text-slate-200 hover:text-white font-semibold rounded-lg font-mono text-sm transition-all"
            >
              <Github className="mr-2 h-4 w-4" />
              Explorar GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
