import curriculoPdf from '../assets/curriculo-vinicius-2026.pdf';

export const CURRICULO_PDF = curriculoPdf;

export interface Profile {
  name: string;
  fullName: string;
  role: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  github: string;
  linkedin: string;
  medium: string;
  summary: string;
}

export interface Certification {
  title: string;
  issuer: string;
  code: string;
  year: string;
  featured: boolean;
  description?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  description?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  status: 'Cursando' | 'Concluído';
  description?: string;
}

export type SkillStage = 'core' | 'learning' | 'interest';

export interface Skill {
  name: string;
  icon: string;
  category: 'cloud' | 'containers' | 'infrastructure' | 'devops' | 'development' | 'database';
  level: number;
  stage?: SkillStage;
}

export interface SkillDomain {
  id: string;
  sectionTag: string;
  title: string;
  stage: SkillStage;
  description: string;
  skills: string[];
}

export interface Project {
  title: string;
  image: string;
  description: string;
  technologies: string[];
  category: 'AWS & Serverless' | 'DevOps & IaC' | 'Python & BI';
  githubLink: string;
  websiteLink?: string;
}

export interface ContactInfo {
  name: string;
  title: string;
  bio: string;
  address: string;
  phoneNo: string;
  email: string;
  social: {
    github: string;
    linkedin: string;
    medium: string;
    whatsapp: string;
  };
}

// ==========================================
// 1. PERFIL (Single Source of Truth)
// ==========================================
export const profile: Profile = {
  name: "Vinicius Santos",
  fullName: "Vinicius Pereira dos Santos",
  role: "Cloud & DevOps Engineer Júnior | AWS Certified",
  headline: "Arquitetura Cloud, Automação de Infraestrutura, Containers e Sistemas de Telemetria",
  location: "São Luís, Maranhão — Brasil",
  email: "vinipsantos0@gmail.com",
  phone: "+55 (98) 98263-8829",
  whatsappUrl: "https://wa.me/5598982638829",
  github: "https://github.com/vinisanths",
  linkedin: "https://www.linkedin.com/in/vinicius-santos-info",
  medium: "https://medium.com/@vinisanths",
  summary: "Profissional em início de carreira com três certificações AWS (Solutions Architect Associate, Developer Associate e Cloud Practitioner), formação técnica em Informática pelo IFMA e graduando em Análise e Desenvolvimento de Sistemas no CEUMA. Integrante do Setor Técnico de Telemetria e Sistemas da Guará Space (Empresa Júnior da UFMA). Foco em arquiteturas serverless, infraestrutura como código, automação Linux, CI/CD e integração entre nuvem e sistemas embarcados."
};

// Aliases para compatibilidade total com os componentes existentes
export const PROFILE = profile;
export const HERO_CONTENT = profile.headline;
export const ABOUT_TEXT = profile.summary;

// ==========================================
// 2. CERTIFICAÇÕES
// ==========================================
export const certifications: Certification[] = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    code: "SAA-C03",
    year: "2025",
    featured: true,
    description: "Design de arquiteturas resilientes, de alta performance, seguras e com otimização de custos na AWS."
  },
  {
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    code: "DVA-C02",
    year: "2025",
    featured: true,
    description: "Desenvolvimento, deployment e otimização de aplicações nativas em nuvem utilizando serviços essenciais da AWS."
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    code: "CLF-C02",
    year: "2024",
    featured: true,
    description: "Fundamentos sólidos de nuvem AWS, segurança, conformidade e gestão de custos."
  }
];

export const CERTIFICATIONS = certifications;

// ==========================================
// 3. EXPERIÊNCIA PROFISSIONAL
// ==========================================
export const experiences: Experience[] = [
  {
    role: "Analista Técnico — Setor de Ensino, Telemetria e Sistemas",
    company: "Guará Space (Empresa Júnior da UFMA)",
    period: "Jun 2026 – Atual",
    location: "São Luís, MA",
    highlights: [
      "Atuação na frente de Telemetria e Sistemas em projetos ligados a estação terrestre, análise orbital e de trajetória de satélites.",
      "Desenvolvimento, integração, validação e testes de sistemas envolvendo programação, eletrônica e interpretação de dados operacionais.",
      "Apoio em capacitações técnicas e documentação estruturada de processos de engenharia."
    ],
    description: "Atuação na frente de Telemetria e Sistemas em projetos ligados a estação terrestre, análise orbital, programação, integração e testes de sistemas espaciais."
  },
  {
    role: "Estagiário de T.I. / Auxiliar Administrativo e de T.I.",
    company: "Instituto Luzeiros & Colégio Militar (CMCB)",
    period: "Abr 2023 – Out 2024",
    location: "Itapecuru-Mirim, MA",
    highlights: [
      "Gerenciamento e inventário completo de ativos de TI, garantindo rastreabilidade e continuidade operacional.",
      "Suporte técnico a usuários, diagnóstico de incidentes, manutenção preventiva de hardware e configuração de ambientes/softwares.",
      "Apoio em segurança da informação, testes de sistemas e padronização de documentação técnica."
    ],
    description: "Gerenciamento e inventário de ativos de TI, suporte técnico a usuários, manutenção de hardware/redes e padronização de documentação técnica de processos."
  }
];

export const EXPERIENCES = experiences;

// ==========================================
// 4. FORMAÇÃO ACADÊMICA E ESPECIALIZAÇÕES
// ==========================================
export const education: Education[] = [
  {
    degree: "Tecnólogo em Análise e Desenvolvimento de Sistemas (ADS)",
    institution: "Universidade CEUMA",
    period: "2026 – 2028",
    status: "Cursando",
    description: "Formação superior com ênfase em engenharia de software, modelagem de sistemas, arquitetura e desenvolvimento ágil."
  },
  {
    degree: "Formação Arquiteto de Soluções AWS (DPCN) & Trilha AWS Developer",
    institution: "Escola da Nuvem",
    period: "2025",
    status: "Concluído",
    description: "Especialização intensiva voltada para arquitetura de soluções, computação serverless, microsserviços e automação na nuvem AWS."
  },
  {
    degree: "Formação AWS re/Start",
    institution: "Escola da Nuvem",
    period: "2024",
    status: "Concluído",
    description: "Programa intensivo de capacitação em fundamentos de Cloud Computing, redes, segurança, Linux e infraestrutura AWS."
  },
  {
    degree: "Técnico em Informática",
    institution: "Instituto Federal do Maranhão (IFMA)",
    period: "2023 – 2025",
    status: "Concluído",
    description: "Formação técnica em redes de computadores, sistemas operacionais, lógica de programação e banco de dados."
  },
  {
    degree: "Tecnólogo em Gestão da Qualidade",
    institution: "Universidade Estadual do Maranhão (UEMA)",
    period: "2022 – 2024",
    status: "Concluído",
    description: "Graduação superior com foco em padronização de processos, melhoria contínua, governança e conformidade operacional."
  }
];

export const EDUCATION = education;

// ==========================================
// 5. COMPETÊNCIAS / SKILLS
// ==========================================
export const SKILLS: Skill[] = [
  // Cloud
  {
    name: "AWS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    category: "cloud",
    level: 90,
  },
  {
    name: "Google Cloud",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
    category: "cloud",
    level: 80,
  },

  // Containers
  {
    name: "Docker",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    category: "containers",
    level: 85,
  },
  {
    name: "Kubernetes",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
    category: "containers",
    level: 80,
  },

  // Infrastructure
  {
    name: "Terraform",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg",
    category: "infrastructure",
    level: 85,
  },
  {
    name: "Ansible",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ansible/ansible-original-wordmark.svg",
    category: "infrastructure",
    level: 75,
  },
  {
    name: "AWS CloudFormation",
    icon: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/awscloudformation.svg",
    category: "infrastructure",
    level: 80,
  },

  // DevOps / SRE
  {
    name: "Linux",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-plain.svg",
    category: "devops",
    level: 90,
  },
  {
    name: "GitHub Actions",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    category: "devops",
    level: 85,
  },
  {
    name: "GitLab CI",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg",
    category: "devops",
    level: 80,
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    category: "devops",
    level: 90,
  },
  {
    name: "Prometheus",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg",
    category: "devops",
    level: 80,
  },
  {
    name: "Grafana",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg",
    category: "devops",
    level: 80,
  },
  {
    name: "Bash Scripting",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg",
    category: "devops",
    level: 85,
  },

  // Development
  {
    name: "Python",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    category: "development",
    level: 85,
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg",
    category: "development",
    level: 80,
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    category: "development",
    level: 80,
  },
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg",
    category: "development",
    level: 80,
  },

  // Databases
  {
    name: "MySQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    category: "database",
    level: 80,
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    category: "database",
    level: 80,
  },
];

// ==========================================
// 6. PROJETOS
// ==========================================
export const PROJECTS: Project[] = [
  {
    title: 'BI Pizza Hut — Plataforma Executiva Multiunidade',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    description: 'Plataforma de Business Intelligence multiunidade com arquitetura modular em Python e Streamlit, auditoria de planilhas e validação cruzada de PDV, isolamento estrito por loja (RBAC com SHA-256), exportação gerencial em PDF e 184 testes automatizados (unitários e E2E com AppTest).',
    technologies: ['Python', 'Streamlit', 'Pandas', 'Plotly', 'fpdf2', 'RBAC', 'Unittest / AppTest'],
    category: 'Python & BI',
    githubLink: 'https://github.com/vinisanths/DashboardPizzaHut',
    websiteLink: 'https://dashboardpizzahut.streamlit.app/',
  },
  {
    title: 'Processamento de Pedidos Orientado a Eventos (AWS)',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    description: 'Arquitetura serverless event-driven para ingestão síncrona em tempo real (API Gateway) e processamento assíncrono em lote (S3), utilizando filas SQS para desacoplamento, funções Lambda para validação e DynamoDB para persistência de baixa latência.',
    technologies: ['API Gateway', 'S3', 'Lambda', 'SQS', 'DynamoDB', 'IAM', 'Python'],
    category: 'AWS & Serverless',
    githubLink: 'https://github.com/vinisanths/ProjetoEDN_SemanaDevAWS',
    websiteLink: '',
  },
  {
    title: 'Arquiteturas Resilientes e Seguras na AWS (DPCN)',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    description: 'Laboratórios práticos baseados no AWS Well-Architected Framework, contemplando isolamento de redes (sub-redes públicas/privadas, NAT Gateway, Security Groups), políticas de menor privilégio no IAM e monitoramento ativo com CloudWatch.',
    technologies: ['VPC', 'EC2', 'RDS', 'S3', 'IAM', 'CloudWatch', 'CloudFormation'],
    category: 'AWS & Serverless',
    githubLink: 'https://github.com/vinisanths/EscolaDaNuvem-DPCN-Labs',
    websiteLink: '',
  },
  {
    title: 'Microsserviços e APIs Serverless na AWS',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    description: 'Desenvolvimento de microsserviços desacoplados na AWS com foco em observabilidade estruturada via CloudWatch Logs/Metrics, tratamento de falhas e automação de implantação contínua.',
    technologies: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'S3', 'CloudWatch', 'CI/CD'],
    category: 'AWS & Serverless',
    githubLink: 'https://github.com/vinisanths/EscolaDaNuvem-Labs-Developer',
    websiteLink: '',
  },
  {
    title: 'Laboratórios de IaC Local e Automação Linux (Labs_DevOps)',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    description: 'Diário prático de laboratórios DevOps com provisionamento reprodutível de máquinas virtuais via Vagrant e VirtualBox (CentOS Stream 9 e Ubuntu), configuração de servidores web Apache, scripts em Python e arquivos declarativos JSON/YAML.',
    technologies: ['Linux', 'Vagrant', 'VirtualBox', 'Shell Script', 'Apache', 'Python', 'YAML', 'JSON'],
    category: 'DevOps & IaC',
    githubLink: 'https://github.com/vinisanths/Labs_DevOps',
    websiteLink: '',
  },
];

// ==========================================
// 7. CONTATO
// ==========================================
export const CONTACT: ContactInfo = {
  name: profile.name,
  title: profile.role,
  bio: profile.summary,
  address: profile.location,
  phoneNo: profile.phone,
  email: profile.email,
  social: {
    github: profile.github,
    linkedin: profile.linkedin,
    medium: profile.medium,
    whatsapp: profile.whatsappUrl,
  }
};

export const SKILLS_BY_CATEGORY = {
  cloud: SKILLS.filter(skill => skill.category === 'cloud'),
  containers: SKILLS.filter(skill => skill.category === 'containers'),
  infrastructure: SKILLS.filter(skill => skill.category === 'infrastructure'),
  devops: SKILLS.filter(skill => skill.category === 'devops'),
  development: SKILLS.filter(skill => skill.category === 'development'),
  database: SKILLS.filter(skill => skill.category === 'database'),
};

// ==========================================
// 5.1 DOMÍNIOS TÉCNICOS (CURRICULO + GITHUB + LABS REAIS)
// ==========================================
export const SKILL_DOMAINS: SkillDomain[] = [
  // --- BASE TÉCNICA (ESTUDOS, CERTIFICAÇÕES & LABS PRATICADOS) ---
  {
    id: 'cloud-aws',
    sectionTag: '[aws]',
    title: 'Cloud & Arquitetura AWS',
    stage: 'core',
    description:
      'Base teórica e prática construída com 3 certificações AWS, labs da Escola da Nuvem e artigos técnicos no Medium.',
    skills: [
      'EC2',
      'S3',
      'RDS',
      'DynamoDB',
      'Lambda',
      'API Gateway',
      'SQS',
      'SNS',
      'EventBridge',
      'IAM',
      'STS',
      'VPC',
      'CloudWatch',
      'CloudTrail',
      'CloudFormation',
      'Elastic Beanstalk',
    ],
  },
  {
    id: 'linux-iac-git',
    sectionTag: '[linux] & [iac-local]',
    title: 'Sistemas Linux, Vagrant & Versionamento',
    stage: 'core',
    description:
      'Administração Linux (IFMA e Escola da Nuvem), provisionamento local de VMs com Vagrant/VirtualBox e versionamento com Git/GitHub.',
    skills: ['Linux', 'Shell Script', 'Vagrant', 'VirtualBox', 'Git', 'GitHub'],
  },
  {
    id: 'dev-data',
    sectionTag: '[dev]',
    title: 'Programação & Formatos de Dados',
    stage: 'core',
    description:
      'Scripts e funções serverless em Python (Boto3), base acadêmica em Java, consultas SQL e estruturação em JSON/YAML.',
    skills: ['Python', 'Java', 'SQL', 'JSON', 'YAML'],
  },

  // --- PRÓXIMOS PASSOS (CITADOS NO CURRÍCULO/README — SEM APLICAÇÃO REAL AINDA) ---
  {
    id: 'learning-containers',
    sectionTag: '[próximos passos]',
    title: 'Containers & Orquestração',
    stage: 'learning',
    description:
      'Tecnologias presentes no currículo e plano de estudos, ainda em fase conceitual e preparação de laboratórios práticos.',
    skills: ['Docker', 'Docker Compose', 'Kubernetes', 'Helm'],
  },
  {
    id: 'learning-iac',
    sectionTag: '[próximos passos]',
    title: 'IaC Multi-cloud & Automação',
    stage: 'learning',
    description:
      'Ferramentas listadas no roadmap e currículo para evoluir do Vagrant/CloudFormation para provisionamento declarativo em nuvem.',
    skills: ['Terraform', 'Ansible', 'GitOps'],
  },
  {
    id: 'learning-cicd',
    sectionTag: '[próximos passos]',
    title: 'CI/CD & Esteiras de Entrega',
    stage: 'learning',
    description:
      'Serviços e ferramentas estudados em teoria (AWS Developer e roadmap DevOps), pendentes de projetos práticos próprios.',
    skills: [
      'AWS CodePipeline',
      'AWS CodeBuild',
      'AWS CodeDeploy',
      'GitHub Actions',
      'Jenkins',
      'GitLab CI/CD',
    ],
  },
  {
    id: 'learning-obs-methods',
    sectionTag: '[próximos passos]',
    title: 'Observabilidade Avançada & Práticas',
    stage: 'learning',
    description:
      'Stack de métricas e metodologias ágeis planejadas para aprofundamento prático além do CloudWatch/CloudTrail.',
    skills: ['Prometheus', 'Grafana', 'Scrum'],
  },

  // --- ÁREAS DE INTERESSE & APLICAÇÃO ---
  {
    id: 'interests-iot',
    sectionTag: '[interesses]',
    title: 'IoT, Edge & Telemetria Aplicada',
    stage: 'interest',
    description:
      'Convergência entre nuvem, dispositivos físicos e sistemas espaciais terrestres em atuação na Guará Space (UFMA).',
    skills: [
      'IoT',
      'Edge Computing',
      'Sistemas Embarcados',
      'Robótica Aplicada',
      'Telemetria Aeroespacial',
    ],
  },
];

export const CORE_SKILL_DOMAINS = SKILL_DOMAINS.filter(d => d.stage === 'core');
export const LEARNING_SKILL_DOMAINS = SKILL_DOMAINS.filter(d => d.stage === 'learning');
export const INTEREST_SKILL_DOMAINS = SKILL_DOMAINS.filter(d => d.stage === 'interest');

export const PROJECTS_BY_CATEGORY = {
  all: PROJECTS,
  aws: PROJECTS.filter(project => project.category === 'AWS & Serverless'),
  devops: PROJECTS.filter(project => project.category === 'DevOps & IaC'),
  bi: PROJECTS.filter(project => project.category === 'Python & BI'),
};
