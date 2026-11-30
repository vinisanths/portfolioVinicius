import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  TrendingUp, 
  Search, 
  Tag,
  ArrowRight,
  Users,
  Eye,
  Heart,
  MessageCircle,
  Star,
  Filter,
  Grid3X3,
  List,
  Zap,
  Target,
  Award,
  Code,
  Database,
  Cloud,
  Shield
} from 'lucide-react';
import { 
  AnimatedBackground, 
  TechBadge, 
  LoadingSkeleton, 
  StatsCard, 
  InteractiveButton, 
  CategoryFilter, 
  ViewToggle, 
  EngagementMetrics,
  categoryColors
} from '../visual/VisualComponents';

interface BlogPost {
  id: number;
  title: string;
  category: keyof typeof categoryColors;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  readTime: string;
  date: string;
  featured: boolean;
  views: string;
  likes: string;
  comments: string;
  excerpt: string;
  tags: string[];
  heroImage?: string;
  content: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Desacoplando cargas de trabalho na AWS com SQS, Lambda e DynamoDB",
    category: "Cloud Infrastructure",
    difficulty: "Intermediate",
    readTime: "7 min de leitura",
    date: "2025-02-10",
    featured: true,
    views: "1.4k",
    likes: "182",
    comments: "28",
    excerpt: "Como arquitetar pipelines orientados a eventos para absorver picos de tráfego, isolar falhas com Dead-Letter Queues (DLQ) e garantir persistência sub-segundo no DynamoDB.",
    tags: ["AWS", "Serverless", "Amazon SQS", "AWS Lambda", "DynamoDB", "Event-Driven"],
    content: `
# Desacoplando cargas de trabalho na AWS com SQS, Lambda e DynamoDB

Em sistemas distribuídos modernos, acoplamento síncrono é um dos principais causadores de falhas em cascata e degradação de performance. Quando um serviço upstream depende diretamente da resposta imediata de um banco de dados ou worker para responder ao usuário, qualquer oscilação de latência pode comprometer toda a aplicação.

## O Desafio da Conexão Direta

Imagine uma API de pedidos recebendo picos súbitos durante campanhas de tráfego. Se cada requisição abrir uma conexão direta com o banco ou executar validações demoradas síncronas:
1. O banco atinge seu limite de conexões ativas (*connection exhaustion*);
2. Requisições sofrem *timeout* no cliente;
3. Mensagens com falha são perdidas para sempre.

## Padrão Event-Driven com Amazon SQS e Lambda

A solução mais resiliente e com melhor custo-benefício na nuvem AWS combina:
- **Amazon API Gateway / S3 Events:** Camada de ingestão rápida que apenas valida o payload básico e publica o evento.
- **Amazon SQS (Simple Queue Service):** Buffer elástico e distribuído que retém mensagens com durabilidade de 99.999999999%.
- **AWS Lambda com Event Source Mapping:** O Lambda efetua o *polling* do lote de mensagens sob demanda, escalando horizontalmente de forma automática.
- **Dead-Letter Queue (DLQ):** Mensagens que falham após *maxReceiveCount* tentativas são direcionadas a uma fila de quarentena, permitindo investigação e reprocessamento sem perda de dados.
- **Amazon DynamoDB:** Persistência NoSQL com *single-digit millisecond latency*, perfeitamente adaptada a chaves de partição bem distribuídas.

\`\`\`python
# Exemplo de processamento idempotente em Python (AWS Lambda)
import json
import boto3

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('Orders')

def lambda_handler(event, context):
    for record in event['Records']:
        body = json.loads(record['body'])
        order_id = body['orderId']
        
        # Escrita condicional para garantir idempotência
        table.put_item(
            Item={
                'orderId': order_id,
                'status': 'PROCESSED',
                'amount': body['amount'],
                'timestamp': body['timestamp']
            },
            ConditionExpression='attribute_not_exists(orderId)'
        )
    return {'statusCode': 200, 'body': 'Batch processed successfully'}
\`\`\`

## Conclusão

Adotar mensageria assíncrona não apenas blinda a camada de armazenamento contra picos, mas também reduz o custo computacional, já que as funções Lambda operam estritamente durante o processamento útil do lote.
    `
  },
  {
    id: 2,
    title: "Checklist essencial de segurança com IAM e VPC para ambientes AWS",
    category: "Cloud Infrastructure",
    difficulty: "Advanced",
    readTime: "9 min de leitura",
    date: "2025-01-28",
    featured: true,
    views: "2.1k",
    likes: "215",
    comments: "34",
    excerpt: "Guia prático de hardening de nuvem: subnets públicas vs privadas, NAT Gateways, Security Groups mínimos e controle de acesso baseado em menor privilégio (PoLP) no IAM.",
    tags: ["AWS", "Segurança", "IAM", "VPC", "Well-Architected", "Cloud Security"],
    content: `
# Checklist essencial de segurança com IAM e VPC para ambientes AWS

A segurança na nuvem é de responsabilidade compartilhada (*AWS Shared Responsibility Model*). Enquanto a AWS protege a infraestrutura física e os hipervisores, a configuração de rede, permissões de identidade e proteção de dados cabe inteiramente à equipe de engenharia.

## 1. Fundação de Rede Segura (Amazon VPC)

- **Segregação de Sub-redes:** Nunca exponha bancos de dados (RDS, OpenSearch) ou instâncias de processamento em subnets públicas. Mantenha-os em sub-redes privadas com rotas exclusivas para NAT Gateway apenas quando saída para internet for estritamente necessária.
- **Security Groups vs Network ACLs:** Trate Security Groups como o firewall de host com estado (*stateful*), liberando apenas portas específicas (ex.: 443 liberado somente a partir do Security Group do Application Load Balancer).
- **VPC Endpoints (AWS PrivateLink):** Acesse serviços como Amazon S3 e DynamoDB através de Gateway Endpoints internos, impedindo que o tráfego saia da rede privada da AWS para a internet pública.

## 2. Governança de Identidade (AWS IAM)

- **Princípio do Menor Privilégio (*PoLP*):** Evite políticas com \`Action: "*"\` e \`Resource: "*"\`. Cada função Lambda ou instância EC2 deve ter uma IAM Role com permissões estritamente delimitadas aos recursos com os quais interage.
- **Eliminação de Credenciais Estáticas:** Nunca incorpore chaves \`AWS_ACCESS_KEY_ID\` em código ou variáveis de ambiente de containers. Utilize IAM Roles para EC2 (Instance Profiles) ou IAM Roles for Service Accounts (IRSA) no Kubernetes.
- **Auditoria Contínua com AWS CloudTrail:** Habilite o CloudTrail em todas as regiões com validação de integridade de logs e envio para bucket S3 com bloqueio de acesso público e política de retenção (*Object Lock*).

\`\`\`json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowDynamoDBPutSpecificTable",
      "Effect": "Allow",
      "Action": [
        "dynamodb:PutItem",
        "dynamodb:GetItem"
      ],
      "Resource": "arn:aws:dynamodb:sa-east-1:123456789012:table/Orders"
    }
  ]
}
\`\`\`

## Conclusão

Ambientes em nuvem resilientes começam pela arquitetura de rede fechada por padrão e pelo controle estrito de identidade. Investir nessas bases evita violações de conformidade e incidentes dispendiosos em produção.
    `
  },
  {
    id: 3,
    title: "Por que a base em Gestão da Qualidade potencializa práticas de SRE e DevOps",
    category: "DevOps",
    difficulty: "Beginner",
    readTime: "6 min de leitura",
    date: "2025-01-15",
    featured: false,
    views: "1.7k",
    likes: "164",
    comments: "19",
    excerpt: "Como metodologias consagradas de melhoria contínua (PDCA, DMAIC, 5 Porquês e Análise de Causa Raiz) aceleram post-mortems eficazes e a confiabilidade de software.",
    tags: ["DevOps", "SRE", "Qualidade", "Melhoria Contínua", "Processos", "Post-Mortem"],
    content: `
# Por que a base em Gestão da Qualidade potencializa práticas de SRE e DevOps

Quando profissionais de tecnologia pensam em Site Reliability Engineering (SRE) e DevOps, as primeiras palavras que costumam vir à mente são Kubernetes, Terraform, Prometheus e pipelines de CI/CD. No entanto, ferramentas são apenas o meio; o motor que sustenta a alta confiabilidade é a disciplina de processos e a busca contínua por qualidade.

## A Intersecção entre Qualidade e Engenharia de Confiabilidade

Minha formação superior em Gestão da Qualidade (UEMA) trouxe uma visão estratégica que converge diretamente com os princípios de SRE concebidos no Google:

1. **Ciclo PDCA (Plan-Do-Check-Act) em Pipelines:**
   - **Plan:** Infraestrutura como Código declarativa e planejamento de mudanças.
   - **Do:** Deploy automatizado e releases canários/blue-green.
   - **Check:** Observabilidade com SLOs (Service Level Objectives) e SLAs orientados a métricas reais de usuários.
   - **Act:** Ajustes automáticos de escala e refinamento de limites operacionais.

2. **Cultura Post-Mortem Blameless e Análise de Causa Raiz:**
   - Na gestão da qualidade clássica, a ferramenta dos *5 Porquês* e o Diagrama de Ishikawa (Espinha de Peixe) são usados para identificar a falha no processo, nunca para apontar culpados individuais.
   - Em incidentes de produção, essa mentalidade evita o jogo da culpa (*blame game*) e foca em blindar o sistema contra reincidência, criando alertas preditivos e automações de autorreparo.

3. **Padronização e Redução da Variabilidade:**
   - Um dos princípios fundamentais da qualidade é que a variabilidade é a raiz dos defeitos. Em DevOps, eliminamos a variabilidade através da conteinerização (Docker) e da infraestrutura imutável (Terraform), garantindo que desenvolvimento, homologação e produção operem sobre o mesmo estado.

## Conclusão

Aliar técnicas modernas de automação em nuvem com a base metodológica da Gestão da Qualidade resulta em plataformas não apenas rápidas para entregar features, mas sustentáveis, auditáveis e resilientes sob pressão operacional.
    `
  }
];

const categories = ['All', 'DevOps', 'Cloud Infrastructure', 'Full-Stack'];

const EnhancedBlog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'date' | 'views' | 'likes'>('date');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [blogViews, setBlogViews] = useState<{[key: number]: number}>({});

  const filteredPosts = useMemo(() => {
    let filtered = blogPosts;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'views':
          return parseInt(b.views.replace('k', '000')) - parseInt(a.views.replace('k', '000'));
        case 'likes':
          return parseInt(b.likes) - parseInt(a.likes);
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });

    return filtered;
  }, [selectedCategory, searchTerm, sortBy]);

  const featuredPosts = blogPosts.filter(post => post.featured);

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post);
    // Simulate real-time view increment
    setBlogViews(prev => ({
      ...prev,
      [post.id]: (prev[post.id] || parseInt(post.views.replace('k', '000'))) + 1
    }));
  };

  const getPostViews = (post: BlogPost) => {
    const views = blogViews[post.id] || parseInt(post.views.replace('k', '000'));
    return views > 1000 ? `${(views / 1000).toFixed(1)}k` : views.toString();
  };

  const getTotalViews = () => {
    return blogPosts.reduce((total, post) => {
      return total + (blogViews[post.id] || parseInt(post.views.replace('k', '000')));
    }, 0);
  };

  const totalViews = getTotalViews();
  const totalViewsFormatted = totalViews > 1000 ? `${(totalViews / 1000).toFixed(1)}k` : totalViews.toString();

  return (
    <AnimatedBackground>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent">
            TECH_BLOG.EXE
          </h1>
          <p className="text-green-200 text-lg max-w-2xl mx-auto">
            Insights, tutorials, and best practices from the world of DevOps, Cloud Infrastructure, and Full-Stack Development
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          <StatsCard
            title="Total Articles"
            value="4"
            icon={<BookOpen className="w-6 h-6" />}
            color="completed"
          />
          <StatsCard
            title="Total Views"
            value={totalViewsFormatted}
            change="Real-time tracking"
            icon={<Eye className="w-6 h-6" />}
            color="completed"
            trend="up"
          />
          <StatsCard
            title="Engagement Rate"
            value="72%"
            change="Active readership"
            icon={<Heart className="w-6 h-6" />}
            color="completed"
            trend="up"
          />
          <StatsCard
            title="Avg. Read Time"
            value="8 min"
            change="Industry average: 7 min"
            icon={<Clock className="w-6 h-6" />}
            color="completed"
            trend="up"
          />
        </motion.div>

        {/* Featured Posts */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 text-green-400 flex items-center gap-2">
            <Star className="w-6 h-6" />
            Featured Articles
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {featuredPosts.map((post) => (
              <motion.article
                key={post.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => handlePostClick(post)}
                className="bg-gray-900/50 border border-gray-700 rounded-lg overflow-hidden cursor-pointer group"
              >
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <TechBadge name={post.category} category={post.category} size="sm" />
                    <span className="text-xs text-yellow-400 font-medium">⭐ Featured</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <EngagementMetrics
                      views={getPostViews(post)}
                      likes={post.likes}
                      comments={post.comments}
                      featured={post.featured}
                    />
                    
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>{post.readTime}</span>
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-gray-800 text-green-400 text-xs rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-400"
            />
          </div>
          
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          
          <ViewToggle view={view} onViewChange={setView} />
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'date' | 'views' | 'likes')}
            className="px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-400"
          >
            <option value="date">Latest</option>
            <option value="views">Most Viewed</option>
            <option value="likes">Most Liked</option>
          </select>
        </motion.div>

        {/* Blog Posts Grid/List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}-${searchTerm}-${view}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={view === 'grid' 
              ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-6'
            }
          >
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => handlePostClick(post)}
                className="bg-gray-900/50 border border-gray-700 rounded-lg overflow-hidden cursor-pointer group hover:border-green-400 transition-all duration-300"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <TechBadge name={post.category} category={post.category} size="sm" />
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 text-xs rounded ${
                        post.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                        post.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {post.difficulty}
                      </span>
                      {post.featured && (
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      )}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-green-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <EngagementMetrics
                    views={getPostViews(post)}
                    likes={post.likes}
                    comments={post.comments}
                    featured={post.featured}
                  />
                  
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-gray-800 text-green-400 text-xs rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span>{post.readTime}</span>
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No articles found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}

        {/* Newsletter Signup */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-green-500/10 to-green-600/10 border border-green-400/30 rounded-lg p-8 text-center"
        >
          <h2 className="text-2xl font-bold text-green-400 mb-4">
            STAY_UPDATED.EXE
          </h2>
          <p className="text-green-200 mb-6 max-w-2xl mx-auto">
            Subscribe to get the latest DevOps insights, tutorials, and best practices delivered to your inbox.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-400"
            />
            <InteractiveButton variant="primary">
              Subscribe
            </InteractiveButton>
          </div>
          
          <p className="text-xs text-gray-400 mt-3">
            No spam, unsubscribe at any time.
          </p>
        </motion.section>

        {/* Blog Post Modal */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedPost(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-gray-900 border border-gray-700 rounded-lg max-w-4xl max-h-[90vh] overflow-hidden"
              >
                <div className="p-6 border-b border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <TechBadge name={selectedPost.category} category={selectedPost.category} size="sm" />
                      <span className={`px-2 py-1 text-xs rounded ${
                        selectedPost.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                        selectedPost.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {selectedPost.difficulty}
                      </span>
                      {selectedPost.featured && (
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      )}
                    </div>
                    <button
                      onClick={() => setSelectedPost(null)}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    {selectedPost.title}
                  </h1>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(selectedPost.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{selectedPost.readTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{getPostViews(selectedPost)} views</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                  <div className="prose prose-invert prose-green max-w-none">
                    {selectedPost.content.split('\n').map((paragraph, index) => {
                      if (paragraph.startsWith('# ')) {
                        return <h1 key={index} className="text-3xl font-bold text-green-400 mb-4">{paragraph.substring(2)}</h1>;
                      } else if (paragraph.startsWith('## ')) {
                        return <h2 key={index} className="text-2xl font-bold text-green-400 mb-3 mt-6">{paragraph.substring(3)}</h2>;
                      } else if (paragraph.startsWith('### ')) {
                        return <h3 key={index} className="text-xl font-bold text-green-400 mb-2 mt-4">{paragraph.substring(4)}</h3>;
                      } else if (paragraph.startsWith('```')) {
                        const isClosing = paragraph === '```';
                        if (isClosing) {
                          return <div key={index}></div>;
                        }
                        const nextParagraph = selectedPost.content.split('\n')[index + 1];
                        return (
                          <pre key={index} className="bg-gray-800 p-4 rounded-lg mb-4 overflow-x-auto">
                            <code className="text-green-400">{nextParagraph}</code>
                          </pre>
                        );
                      } else if (paragraph.trim()) {
                        return <p key={index} className="text-gray-300 leading-relaxed mb-4">{paragraph}</p>;
                      }
                      return <br key={index} />;
                    })}
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-gray-700">
                    <div className="flex flex-wrap gap-2">
                      {selectedPost.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-gray-800 text-green-400 text-sm rounded-full">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AnimatedBackground>
  );
};

export default EnhancedBlog;