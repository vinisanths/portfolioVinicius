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
  Cpu, 
  Terminal, 
  Layers, 
  ExternalLink 
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';

export const Skills = () => {
  // Lista com todas as certificações verificadas incluindo Google Cloud Foundations
  const verifiedCertifications = [
    ...CERTIFICATIONS,
    {
      title: "Google Cloud Computing Foundations: Cloud Computing Fundamentals",
      issuer: "Google Cloud",
      code: "GCP-FOUNDATIONS",
      year: "2024",
      featured: true,
      description: "Conceitos fundamentais de computação em nuvem, modelos de serviço, infraestrutura global e segurança no GCP."
    }
  ];

  // 5 Categorias Estruturadas por Domínio Técnico
  const skillCategories = [
    {
      id: 'cloud-aws',
      title: 'Cloud & Arquitetura AWS',
      icon: Cloud,
      accent: 'emerald',
      description: 'Design de soluções resilientes, computação serverless, bancos de dados gerenciados e arquitetura segura na nuvem.',
      skills: [
        'EC2', 'S3', 'Lambda', 'API Gateway', 'DynamoDB', 'RDS', 'SQS', 'IAM', 'VPC', 'CloudWatch', 'CloudFormation'
      ]
    },
    {
      id: 'devops-iac',
      title: 'DevOps, Containers & IaC',
      icon: Container,
      accent: 'cyan',
      description: 'Provisionamento automatizado de infraestrutura declarativa, conteinerização de microsserviços e governança de código.',
      skills: [
        'Linux', 'Shell Script', 'Docker', 'Docker Compose', 'Terraform', 'Ansible', 'Kubernetes', 'Git', 'GitHub'
      ]
    },
    {
      id: 'cicd-observability',
      title: 'CI/CD & Observabilidade',
      icon: Activity,
      accent: 'emerald',
      description: 'Pipelines automatizados de integração e entrega contínua, telemetria de produção, métricas e alertas em tempo real.',
      skills: [
        'GitHub Actions', 'AWS CodePipeline', 'AWS CodeBuild', 'AWS CodeDeploy', 'Jenkins', 'Prometheus', 'Grafana'
      ]
    },
    {
      id: 'dev-data',
      title: 'Desenvolvimento & Dados',
      icon: Code2,
      accent: 'cyan',
      description: 'Linguagens de script e backend, padrões de serialização e estruturação para arquiteturas orientadas a eventos.',
      skills: [
        'Python', 'Java', 'SQL', 'JSON', 'YAML', 'React', 'TypeScript'
      ]
    },
    {
      id: 'telemetry-quality',
      title: 'Telemetria, IoT & Qualidade',
      icon: Radio,
      accent: 'emerald',
      description: 'Engenharia aplicada a estações espaciais terrestres, sistemas embarcados, garantia da qualidade e documentação rigorosa.',
      skills: [
        'Telemetria Aeroespacial', 'IoT', 'Edge Computing', 'Sistemas Embarcados', 'Gestão da Qualidade', 'Documentação Técnica'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Terminal Header */}
      <TerminalHeader
        command="aws ec2 describe-technical-capabilities --output yaml"
        description="Mapeamento de competências por domínio técnico, arquitetura de sistemas e certificações verificadas"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">

        {/* ========================================================
            1. SEÇÃO DE CERTIFICAÇÕES VERIFICADAS (TOPO COM SELO VISUAL)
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
                Atestações reconhecidas globalmente pelo mercado que comprovam domínio em design arquitetural, desenvolvimento em nuvem e computação distribuída.
              </p>
            </div>

            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 justify-center sm:justify-start">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>4 Certificações Ativas</span>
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
                {/* Linha decorativa no topo do card */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500/40 via-cyan-500/40 to-transparent group-hover:from-emerald-400 group-hover:via-cyan-400 transition-all" />

                <div>
                  {/* Cabeçalho do Card */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded bg-slate-950 font-mono text-xs font-bold text-emerald-400 border border-emerald-500/30">
                      {cert.code}
                    </span>
                    <span className="font-mono text-xs text-slate-400 font-semibold">{cert.year}</span>
                  </div>

                  {/* Título */}
                  <h3 className="font-semibold text-base text-slate-100 mb-1.5 group-hover:text-emerald-300 transition-colors leading-snug">
                    {cert.title}
                  </h3>

                  {/* Emissor */}
                  <div className="text-xs font-mono text-cyan-400 mb-3 flex items-center gap-1.5">
                    <Award size={13} />
                    <span>{cert.issuer}</span>
                  </div>

                  {/* Descrição */}
                  {cert.description && (
                    <p className="text-slate-400 text-xs leading-relaxed font-sans mb-4">
                      {cert.description}
                    </p>
                  )}
                </div>

                {/* Selo de Verificação */}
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
            2. GRID DE CATEGORIAS POR DOMÍNIO TÉCNICO (SEM PORCENTAGENS)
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
              <div className="inline-flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-2">
                <Layers size={16} />
                <span>Ecossistemas & Ferramentas</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-sans text-white">
                Competências por Domínio de Engenharia
              </h2>
              <p className="text-slate-400 text-sm mt-1 max-w-2xl font-sans">
                Apresentação técnica por ecossistema de trabalho e ferramentas de produção, sem métricas subjetivas ou escalas arbitrárias de porcentagem.
              </p>
            </div>

            <div className="text-xs font-mono text-slate-400">
              <span>Stack de Produção & Automação</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 hover:border-slate-700 transition-all duration-300 shadow-card flex flex-col justify-between backdrop-blur-md group"
                >
                  <div>
                    {/* Cabeçalho da Categoria */}
                    <div className="flex items-start space-x-3.5 mb-4">
                      <div className={`p-2.5 rounded-lg shrink-0 ${
                        category.accent === 'emerald'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:border-emerald-500/40'
                          : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:border-cyan-500/40'
                      } transition-colors`}>
                        <IconComponent size={22} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-slate-100 group-hover:text-white transition-colors leading-tight">
                          {category.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed font-sans">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    {/* Lista de Badges Limpos em font-mono */}
                    <div className="pt-4 border-t border-slate-800/70">
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1.5 rounded-md text-xs sm:text-sm font-mono bg-slate-950/90 border border-slate-800 text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300 hover:bg-slate-900 transition-all cursor-default select-none shadow-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Rodapé do Card com Contador */}
                  <div className="mt-6 pt-3 border-t border-slate-800/50 flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>{category.skills.length} ferramentas & serviços</span>
                    <span className="text-emerald-500/70 font-semibold">Ready</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ========================================================
            3. NOTA DE PADRÃO DE ENGENHARIA (FOOTNOTE)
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
            <span>Abordagem de Engenharia</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
            As tecnologias acima refletem a prática direta em projetos de arquitetura na AWS, pipelines automatizados de CI/CD, ambientes conteinerizados em Linux e telemetria de estações terrestres na Guará Space.
          </p>
        </motion.div>

      </div>
    </div>
  );
};
