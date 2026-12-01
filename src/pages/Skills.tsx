import { motion } from 'framer-motion';
import { TerminalHeader } from '../components/TerminalHeader';
import {
  Cloud,
  Container,
  Activity,
  Code2,
  Radio,
  Award,
  CheckCircle2,
  ShieldCheck,
  Terminal,
  Layers,
  BookOpen,
  Compass,
  GitBranch,
  Cpu,
  type LucideIcon,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  CORE_SKILL_DOMAINS,
  LEARNING_SKILL_DOMAINS,
  INTEREST_SKILL_DOMAINS,
  type SkillDomain,
  type SkillStage,
} from '../data/portfolio';

const DOMAIN_ICONS: Record<string, LucideIcon> = {
  'cloud-aws': Cloud,
  'linux-iac-git': Terminal,
  'dev-data': Code2,
  'learning-containers': Container,
  'learning-iac': Cpu,
  'learning-cicd': GitBranch,
  'learning-obs-methods': Activity,
  'interests-iot': Radio,
};

interface StageConfig {
  badgeLabel: string;
  footerLabel: string;
  iconWrapperClass: string;
  tagClass: string;
  skillBadgeHoverClass: string;
  statusDotClass: string;
  statusTextClass: string;
  cardBorderHoverClass: string;
}

const STAGE_STYLES: Record<SkillStage, StageConfig> = {
  core: {
    badgeLabel: 'Base & Labs',
    footerLabel: 'Estudos, certificações e labs',
    iconWrapperClass:
      'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:border-emerald-500/40',
    tagClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    skillBadgeHoverClass: 'hover:border-emerald-500/50 hover:text-emerald-300',
    statusDotClass: 'bg-emerald-400',
    statusTextClass: 'text-emerald-400/90',
    cardBorderHoverClass: 'hover:border-emerald-500/40',
  },
  learning: {
    badgeLabel: 'Próximo Passo',
    footerLabel: 'Conceitual / Roadmap de prática',
    iconWrapperClass:
      'bg-amber-500/10 text-amber-400 border border-amber-500/20 group-hover:border-amber-500/40',
    tagClass: 'text-amber-300 bg-amber-500/10 border-amber-500/30',
    skillBadgeHoverClass: 'hover:border-amber-500/50 hover:text-amber-300',
    statusDotClass: 'bg-amber-400 animate-pulse',
    statusTextClass: 'text-amber-400/90',
    cardBorderHoverClass: 'hover:border-amber-500/40',
  },
  interest: {
    badgeLabel: 'Exploração & Pesquisa',
    footerLabel: 'Interesse & Guará Space',
    iconWrapperClass:
      'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:border-cyan-500/40',
    tagClass: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/30',
    skillBadgeHoverClass: 'hover:border-cyan-500/50 hover:text-cyan-300',
    statusDotClass: 'bg-cyan-400',
    statusTextClass: 'text-cyan-400/90',
    cardBorderHoverClass: 'hover:border-cyan-500/40',
  },
};

const DomainCard = ({ domain, index }: { domain: SkillDomain; index: number }) => {
  const IconComponent = DOMAIN_ICONS[domain.id] ?? Terminal;
  const style = STAGE_STYLES[domain.stage];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      viewport={{ once: true }}
      className={`bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 ${style.cardBorderHoverClass} transition-all duration-300 shadow-card flex flex-col justify-between backdrop-blur-md group`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className={`px-2.5 py-0.5 rounded text-[11px] font-mono border ${style.tagClass}`}
          >
            {domain.sectionTag}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
            <span className={`w-1.5 h-1.5 rounded-full ${style.statusDotClass}`} />
            <span className={style.statusTextClass}>{style.badgeLabel}</span>
          </span>
        </div>

        <div className="flex items-start space-x-3.5 mb-4">
          <div className={`p-2.5 rounded-lg shrink-0 transition-colors ${style.iconWrapperClass}`}>
            <IconComponent size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-slate-100 group-hover:text-white transition-colors leading-tight">
              {domain.title}
            </h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed font-sans">
              {domain.description}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800/70">
          <div className="flex flex-wrap gap-2">
            {domain.skills.map((skill) => (
              <span
                key={skill}
                className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-mono bg-slate-950/90 border border-slate-800 text-slate-200 ${style.skillBadgeHoverClass} hover:bg-slate-900 transition-all cursor-default select-none shadow-sm`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-3 border-t border-slate-800/50 flex items-center justify-between text-[11px] font-mono text-slate-500">
        <span>{domain.skills.length} tecnologias</span>
        <span className={style.statusTextClass}>{style.footerLabel}</span>
      </div>
    </motion.div>
  );
};

export const Skills = () => {
  const verifiedCertifications = [
    ...CERTIFICATIONS,
    {
      title: 'Google Cloud Computing Foundations: Cloud Computing Fundamentals',
      issuer: 'Google Cloud',
      code: 'GCP-FOUNDATIONS',
      year: '2024',
      featured: true,
      description:
        'Conceitos fundamentais de computação em nuvem, modelos de serviço, infraestrutura global e segurança no GCP.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <TerminalHeader
        command="cat ~/.config/stack.conf"
        description="Mapeamento transparente baseado no meu GitHub README: base consolidada vs. tecnologias em estudo ativo e áreas de interesse"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
        {/* ========================================================
            1. SEÇÃO DE CERTIFICAÇÕES VERIFICADAS
           ======================================================== */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800/80 pb-6"
          >
            <div>
              <div className="inline-flex items-center space-x-2 text-emerald-400 font-mono text-xs uppercase tracking-wider mb-2">
                <ShieldCheck size={16} />
                <span>Credenciais Oficiais Auditadas</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-sans text-white">
                Certificações Verificadas
              </h2>
              <p className="text-slate-400 text-sm mt-1 max-w-2xl font-sans">
                Credenciais reconhecidas pelo mercado que atestam conhecimentos em design arquitetural, desenvolvimento em nuvem e fundamentos de Cloud Computing.
              </p>
            </div>

            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 justify-center sm:justify-start">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{verifiedCertifications.length} Certificações Ativas</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {verifiedCertifications.map((cert, index) => (
              <motion.div
                key={cert.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 hover:border-emerald-500/40 transition-all duration-300 shadow-card flex flex-col justify-between group backdrop-blur-md relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500/40 via-cyan-500/40 to-transparent group-hover:from-emerald-400 group-hover:via-cyan-400 transition-all" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded bg-slate-950 font-mono text-xs font-bold text-emerald-400 border border-emerald-500/30">
                      {cert.code}
                    </span>
                    <span className="font-mono text-xs text-slate-400 font-semibold">{cert.year}</span>
                  </div>

                  <h3 className="font-semibold text-base text-slate-100 mb-1.5 group-hover:text-emerald-300 transition-colors leading-snug">
                    {cert.title}
                  </h3>

                  <div className="text-xs font-mono text-cyan-400 mb-3 flex items-center gap-1.5">
                    <Award size={13} />
                    <span>{cert.issuer}</span>
                  </div>

                  {cert.description && (
                    <p className="text-slate-400 text-xs leading-relaxed font-sans mb-4">
                      {cert.description}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 size={13} />
                    <span>Credencial Válida</span>
                  </span>
                  <span className="text-slate-500">Oficial</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ========================================================
            2. BASE TÉCNICA & CERTIFICAÇÕES (STACK PRINCIPAL)
           ======================================================== */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800/80 pb-6"
          >
            <div>
              <div className="inline-flex items-center space-x-2 text-emerald-400 font-mono text-xs uppercase tracking-wider mb-2">
                <CheckCircle2 size={16} />
                <span>Base Consolidada • [aws] [linux] [vagrant] [git] [dev]</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-sans text-white">
                Base Técnica & Certificações
              </h2>
              <p className="text-slate-400 text-sm mt-1 max-w-2xl font-sans">
                Tecnologias com prática comprovada em repositórios, laboratórios da Escola da Nuvem, artigos no Medium e 3 certificações AWS.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-300 self-center sm:self-auto">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Fundamentos & Laboratórios</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_SKILL_DOMAINS.map((domain, index) => (
              <DomainCard key={domain.id} domain={domain} index={index} />
            ))}
          </div>
        </section>

        {/* ========================================================
            3. PRÓXIMOS PASSOS (ROADMAP) ([estudando] / [interesses])
           ======================================================== */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800/80 pb-6"
          >
            <div>
              <div className="inline-flex items-center space-x-2 text-amber-400 font-mono text-xs uppercase tracking-wider mb-2">
                <BookOpen size={16} />
                <span>Evolução Contínua • [roadmap] & [interesses]</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-sans text-white">
                Próximos Passos (Roadmap)
              </h2>
              <p className="text-slate-400 text-sm mt-1 max-w-2xl font-sans">
                Stacks mencionadas no currículo e plano de estudos que ainda estão em nível conceitual — foco dos meus próximos laboratórios práticos.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300 self-center sm:self-auto">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>Em estudo / Roadmap</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEARNING_SKILL_DOMAINS.map((domain, index) => (
              <DomainCard key={domain.id} domain={domain} index={index} />
            ))}
          </div>

          {/* Bloco dedicado de [interesses] */}
          <div className="mt-8">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-4">
              <Compass size={15} />
              <span>Fronteiras de Interesse & Pesquisa Aplicada</span>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {INTEREST_SKILL_DOMAINS.map((domain, index) => (
                <DomainCard key={domain.id} domain={domain} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            4. NOTA DE TRANSPARÊNCIA TÉCNICA (FOOTNOTE)
           ======================================================== */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="p-6 rounded-xl bg-slate-900/40 border border-slate-800/80 text-center max-w-3xl mx-auto backdrop-blur-md"
        >
          <div className="flex items-center justify-center space-x-2 text-emerald-400 font-mono text-xs mb-2">
            <Terminal size={14} />
            <span>Sempre aprendendo. Sempre construindo.</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
            Esta página reflete com transparência o meu momento atual: separo a base praticada em projetos e laboratórios (AWS, Linux, Vagrant, Git e Python) das tecnologias mencionadas no currículo e no{' '}
            <code className="text-cyan-300 font-mono">stack.conf</code> que ainda fazem parte dos meus próximos passos práticos (Docker, Kubernetes, Terraform, CI/CD e Observabilidade).
          </p>
        </motion.div>
      </div>
    </div>
  );
};
