import { motion } from 'framer-motion';
import { TerminalHeader } from '../components/TerminalHeader';
import { Typewriter } from '../components/Typewriter';
import { Calendar, Code, Zap, Award, GraduationCap, Briefcase, CheckCircle2, ChevronRight, Check, ArrowRight, Download } from 'lucide-react';
import { PROFILE, EXPERIENCES, EDUCATION, CERTIFICATIONS, CURRICULO_PDF } from '../data/portfolio';

export const About = () => {
  const philosophyPoints = [
    {
      icon: Zap,
      title: 'Automação em Primeiro Lugar',
      description: 'Processos manuais devem ser automatizados e repetíveis. Menos atrito operacional, maior confiabilidade.',
    },
    {
      icon: Code,
      title: 'Infrastructure as Code (IaC)',
      description: 'Tratar a infraestrutura com as mesmas boas práticas de código de software: versionada, testada e modular.',
    },
    {
      icon: CheckCircle2,
      title: 'Observabilidade & Confiabilidade (SRE)',
      description: 'Métricas, logs e rastreamento proativos para garantir alta disponibilidade, resiliência e tomada de decisão orientada a dados.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Terminal Header */}
      <TerminalHeader
        command="cat about.txt"
        description="Trajetória profissional, formações técnicas e filosofia de engenharia"
      />

      {/* Bio Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Bio Text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-8 shadow-card backdrop-blur-md">
                <div className="font-mono text-sm mb-6 flex items-center space-x-2 text-slate-400">
                  <span className="text-emerald-400">$</span>
                  <span className="text-slate-200">cat</span>
                  <span className="text-slate-400">trajectory_profile.txt</span>
                </div>
                
                <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
                  <Typewriter
                    text={`Olá, sou ${PROFILE.name} (${PROFILE.fullName}).`}
                    delay={30}
                    className="text-emerald-400 font-mono font-semibold block mb-4 text-lg"
                  />
                  <p>
                    Minha jornada técnica começou com a sólida base em redes, hardware, lógica e sistemas operacionais pelo <strong>Técnico em Informática no Instituto Federal do Maranhão (IFMA)</strong>. Essa formação me deu a disciplina fundamental sobre como computadores, protocolos de comunicação e ambientes Linux realmente funcionam sob o capô.
                  </p>
                  <p>
                    Com esse alicerce, avancei para o ecossistema de nuvem através de formações intensivas de alta imersão na <strong>Escola da Nuvem</strong> (Arquiteto de Soluções AWS, Trilha Developer e AWS re/Start), conquistando 3 certificações oficiais: <strong>AWS Certified Solutions Architect – Associate (SAA-C03)</strong>, <strong>AWS Certified Developer – Associate (DVA-C02)</strong> e <strong>AWS Certified Cloud Practitioner (CLF-C02)</strong>.
                  </p>
                  <p>
                    Atualmente, expando meu conhecimento em engenharia de software cursando <strong>Análise e Desenvolvimento de Sistemas (ADS) na Universidade CEUMA</strong>, enquanto aplico na prática padrões de engenharia crítica como integrante do setor técnico de <strong>Telemetria e Sistemas da Guará Space (Empresa Júnior da UFMA)</strong> — atuando em recepção de dados orbitais, testes de sistemas embarcados e automação.
                  </p>
                  <p className="text-emerald-400 font-mono text-sm pt-2 border-t border-slate-800/80">
                    &gt; Foco atual: Consolidar projetos práticos em AWS Serverless e Linux/Vagrant, avançando para Docker, Kubernetes, Terraform e esteiras CI/CD.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 shadow-card backdrop-blur-md">
                <h3 className="font-mono text-slate-200 font-semibold mb-4 text-base flex items-center gap-2">
                  <span className="text-emerald-400">&gt;</span> Resumo Executivo
                </h3>
                <div className="space-y-3.5 text-sm">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Certificações AWS</span>
                    <span className="text-emerald-400 font-mono font-semibold">SAA, DVA, CCP (3x)</span>
                  </div>
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Atuação Técnica</span>
                    <span className="text-slate-200 font-mono text-xs">Guará Space (UFMA)</span>
                  </div>
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Graduação Atual</span>
                    <span className="text-slate-200 font-mono text-xs">ADS — CEUMA</span>
                  </div>
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Formação Técnica</span>
                    <span className="text-slate-200 font-mono text-xs">Informática — IFMA</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Localização</span>
                    <span className="text-cyan-400 font-mono text-xs">{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 shadow-card backdrop-blur-md">
                <h3 className="font-mono text-slate-200 font-semibold mb-3 text-base flex items-center gap-2">
                  <span className="text-emerald-400">&gt;</span> Principais Pilares
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'AWS Serverless & CloudFormation',
                    'Linux, Shell Script & Vagrant',
                    'Git, GitHub & Python',
                    'Telemetria & IoT (Guará Space)',
                    'Próx. Passos: Docker, K8s & Terraform',
                    'Próx. Passos: CI/CD & Observabilidade',
                    'Qualidade & Documentação',
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-slate-950/80 text-slate-300 text-xs rounded border border-slate-800 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Download CV */}
              <div className="mt-4">
                <a
                  href={CURRICULO_PDF}
                  download="Curriculo-Vinicius-Santos-2026.pdf"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 font-mono text-sm hover:bg-emerald-500/20 hover:border-emerald-400/70 transition-all duration-200"
                >
                  <Download size={15} />
                  Baixar Currículo PDF
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================
          LINHA DO TEMPO VERTICAL LIMPA: EXPERIÊNCIA & FORMAÇÃO
         ======================================================== */}
      <section className="py-20 border-t border-slate-800/80 bg-slate-900/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header da Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 text-emerald-400 font-mono text-xs uppercase tracking-wider mb-2">
              <Calendar size={15} />
              <span>Linha do Tempo de Engenharia</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-sans text-white">
              Experiência Profissional & Formação
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl mx-auto">
              A convergência prática entre administração de sistemas, telemetria aeroespacial, computação em nuvem e desenvolvimento.
            </p>
          </motion.div>

          {/* Timeline Vertical Unificada */}
          <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
            
            {/* Bloco 1: Guará Space (Atual) */}
            <div className="relative group">
              {/* Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-emerald-400 shadow-glow" />
              
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 hover:border-emerald-500/40 transition-colors shadow-card backdrop-blur-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <span className="font-mono text-xs text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 w-fit">
                    Jun 2026 – Atual • Experiência
                  </span>
                  <span className="text-xs font-mono text-slate-400">São Luís, MA</span>
                </div>
                <h3 className="text-lg font-bold text-white mt-2">
                  Analista Técnico — Setor de Ensino, Telemetria e Sistemas
                </h3>
                <div className="text-cyan-400 text-sm font-medium mb-4">
                  Guará Space (Empresa Júnior da UFMA)
                </div>
                
                <div className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">▸</span>
                    <span>Atuação na frente de Telemetria e Sistemas em projetos ligados a estação terrestre, análise orbital e de trajetória de satélites.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">▸</span>
                    <span>Desenvolvimento, integração, validação e testes de sistemas envolvendo programação, eletrônica e interpretação de dados operacionais.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">▸</span>
                    <span>Apoio em capacitações técnicas e documentação estruturada de processos de engenharia.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bloco 2: ADS CEUMA */}
            <div className="relative group">
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-cyan-400" />
              
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 hover:border-cyan-500/40 transition-colors shadow-card backdrop-blur-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <span className="font-mono text-xs text-cyan-400 font-semibold px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 w-fit">
                    2026 – 2028 (Cursando) • Graduação
                  </span>
                  <span className="text-xs font-mono text-slate-400">Universidade CEUMA</span>
                </div>
                <h3 className="text-lg font-bold text-white mt-2">
                  Tecnólogo em Análise e Desenvolvimento de Sistemas (ADS)
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                  Formação de nível superior com ênfase em engenharia de software, arquitetura de sistemas distribuídos, banco de dados e métodos ágeis de desenvolvimento.
                </p>
              </div>
            </div>

            {/* Bloco 3: Especializações Escola da Nuvem */}
            <div className="relative group">
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-emerald-400" />
              
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 hover:border-emerald-500/40 transition-colors shadow-card backdrop-blur-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <span className="font-mono text-xs text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 w-fit">
                    2024 – 2025 • Especializações Cloud
                  </span>
                  <span className="text-xs font-mono text-slate-400">Escola da Nuvem & AWS</span>
                </div>
                <h3 className="text-lg font-bold text-white mt-2">
                  Formação Arquiteto de Soluções AWS (DPCN), Trilha Developer & AWS re/Start
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  Trilhas intensivas de capacitação prática baseadas no AWS Well-Architected Framework: infraestrutura de redes (VPC), computação serverless (Lambda/API Gateway), automação com CloudFormation e preparação para as certificações SAA-C03, DVA-C02 e CLF-C02.
                </p>
              </div>
            </div>

            {/* Bloco 4: Instituto Luzeiros & CMCB */}
            <div className="relative group">
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-slate-600" />
              
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 hover:border-slate-700 transition-colors shadow-card backdrop-blur-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <span className="font-mono text-xs text-slate-300 font-semibold px-2 py-0.5 rounded bg-slate-800 border border-slate-700 w-fit">
                    Abr 2023 – Out 2024 • Experiência
                  </span>
                  <span className="text-xs font-mono text-slate-400">Itapecuru-Mirim, MA</span>
                </div>
                <h3 className="text-lg font-bold text-white mt-2">
                  Estagiário de T.I. / Auxiliar Administrativo e de T.I.
                </h3>
                <div className="text-slate-400 text-sm font-medium mb-3">
                  Instituto Luzeiros & Colégio Militar (CMCB)
                </div>
                
                <div className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">▸</span>
                    <span>Gerenciamento e inventário completo de ativos de TI, garantindo rastreabilidade e continuidade operacional.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">▸</span>
                    <span>Suporte técnico a usuários, diagnóstico de incidentes, manutenção preventiva de hardware e configuração de ambientes/softwares.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">▸</span>
                    <span>Apoio em segurança da informação, testes de sistemas e padronização de documentação técnica.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bloco 5: Técnico em Informática IFMA */}
            <div className="relative group">
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-emerald-400" />
              
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 hover:border-emerald-500/40 transition-colors shadow-card backdrop-blur-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <span className="font-mono text-xs text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 w-fit">
                    2023 – 2025 • Formação Técnica
                  </span>
                  <span className="text-xs font-mono text-slate-400">Instituto Federal do Maranhão (IFMA)</span>
                </div>
                <h3 className="text-lg font-bold text-white mt-2">
                  Técnico em Informática
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                  Fundação em arquitetura de computadores, redes TCP/IP, administração de sistemas operacionais Linux/Windows, estruturas de dados e programação.
                </p>
              </div>
            </div>

            {/* Bloco 6: Superior em Gestão da Qualidade UEMA */}
            <div className="relative group">
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-slate-600" />
              
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 hover:border-slate-700 transition-colors shadow-card backdrop-blur-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <span className="font-mono text-xs text-slate-300 font-semibold px-2 py-0.5 rounded bg-slate-800 border border-slate-700 w-fit">
                    2022 – 2024 • Graduação Concluída
                  </span>
                  <span className="text-xs font-mono text-slate-400">Universidade Estadual do Maranhão (UEMA)</span>
                </div>
                <h3 className="text-lg font-bold text-white mt-2">
                  Tecnólogo em Gestão da Qualidade
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                  Metodologias de melhoria contínua (PDCA, DMAIC, 5 Porquês, Diagrama de Ishikawa), padronização de processos e gestão de riscos — aplicados diretamente à confiabilidade operacional em SRE.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Filosofia de Engenharia */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-mono text-2xl sm:text-3xl font-bold text-white mb-2">
              Filosofia Técnica
            </h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              Princípios que orientam minha prática de engenharia em Cloud e DevOps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {philosophyPoints.map((point, index) => {
              const IconComponent = point.icon;
              return (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-8 text-center hover:border-emerald-500/40 transition-all duration-300 group backdrop-blur-md"
                >
                  <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-500/20 transition-colors">
                    <IconComponent size={26} className="text-emerald-400" />
                  </div>
                  <h3 className="font-semibold text-lg text-slate-100 mb-3">{point.title}</h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{point.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
