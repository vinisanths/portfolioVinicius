import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  Clock,
  Search,
  ExternalLink,
  Star,
  Layers,
  Cloud,
  Shield,
  Container,
  BarChart3,
  X,
  FileText,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';
import { TerminalHeader } from '../TerminalHeader';
import { PROFILE } from '../../data/portfolio';
import {
  MEDIUM_ARTICLES,
  type MediumArticle,
  type ArticleCategory,
} from '../../data/mediumArticles';

type FilterCategory = 'Todos' | ArticleCategory;

const CATEGORY_META: Record<
  ArticleCategory,
  { badgeClass: string; icon: LucideIcon }
> = {
  'AWS & Serverless': {
    badgeClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    icon: Cloud,
  },
  'DevOps & IaC': {
    badgeClass: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    icon: Container,
  },
  'Segurança & Observabilidade': {
    badgeClass: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
    icon: Shield,
  },
  'Python & BI': {
    badgeClass: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
    icon: BarChart3,
  },
};

const formatDatePtBr = (isoDate: string): string => {
  const [year, month, day] = isoDate.split('-');
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
};

const renderArticleContent = (content: string) => {
  const blocks = content.split('\n\n');
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={idx} className="text-xl sm:text-2xl font-bold text-white mt-6 mb-2 font-sans">
          {trimmed.slice(3)}
        </h2>
      );
    }

    if (trimmed.startsWith('### ')) {
      return (
        <h3 key={idx} className="text-lg font-semibold text-emerald-400 mt-5 mb-2 font-sans">
          {trimmed.slice(4)}
        </h3>
      );
    }

    if (trimmed.startsWith('```') && trimmed.endsWith('```')) {
      const code = trimmed.replace(/^```\n?/, '').replace(/\n?```$/, '');
      return (
        <pre
          key={idx}
          className="bg-slate-950 border border-slate-800 rounded-lg p-4 overflow-x-auto my-3 text-xs font-mono text-cyan-300"
        >
          <code>{code}</code>
        </pre>
      );
    }

    if (trimmed.startsWith('> ')) {
      return (
        <blockquote
          key={idx}
          className="border-l-2 border-emerald-400 pl-4 py-1 my-3 text-slate-200 italic text-sm sm:text-base bg-slate-950/50 rounded-r-lg"
        >
          {trimmed.slice(2)}
        </blockquote>
      );
    }

    if (trimmed.startsWith('- ')) {
      return (
        <div key={idx} className="flex items-start gap-2.5 text-slate-300 text-sm leading-relaxed pl-2">
          <span className="text-emerald-400 font-mono mt-0.5">•</span>
          <span>{trimmed.slice(2)}</span>
        </div>
      );
    }

    const numberedMatch = trimmed.match(/^(\d+\.)\s+(.*)$/);
    if (numberedMatch) {
      return (
        <div key={idx} className="flex items-start gap-2.5 text-slate-300 text-sm leading-relaxed pl-2">
          <span className="text-cyan-400 font-mono font-semibold shrink-0">{numberedMatch[1]}</span>
          <span>{numberedMatch[2]}</span>
        </div>
      );
    }

    return (
      <p key={idx} className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
        {trimmed}
      </p>
    );
  });
};

const ArticleCard = ({
  post,
  index,
  onSelect,
}: {
  post: MediumArticle;
  index: number;
  onSelect: (article: MediumArticle) => void;
}) => {
  const catMeta = CATEGORY_META[post.category];
  const CatIcon = catMeta.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.05, 0.3), duration: 0.4 }}
      viewport={{ once: true }}
      className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 hover:border-emerald-500/40 transition-all duration-300 shadow-card flex flex-col justify-between group backdrop-blur-md"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono border ${catMeta.badgeClass}`}
          >
            <CatIcon size={12} />
            <span>{post.category}</span>
          </span>

          {post.featured && (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-300">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              <span>Destaque</span>
            </span>
          )}
        </div>

        <h3
          onClick={() => onSelect(post)}
          className="font-semibold text-lg text-slate-100 mb-2.5 group-hover:text-emerald-300 transition-colors leading-snug cursor-pointer"
        >
          {post.title}
        </h3>

        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3 font-sans">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {post.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded bg-slate-950/90 border border-slate-800 text-[11px] font-mono text-slate-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-800/70 space-y-3">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={12} className="text-cyan-400" />
            <span>{formatDatePtBr(post.date)}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={12} className="text-emerald-400" />
            <span>{post.readTime}</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelect(post)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-950/90 border border-slate-800 text-xs font-mono text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors"
          >
            <FileText size={13} />
            <span>Ler aqui</span>
          </button>

          <a
            href={post.mediumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-400/60 transition-colors"
          >
            <span>Medium</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </motion.article>
  );
};

const EnhancedBlog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPost, setSelectedPost] = useState<MediumArticle | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPost(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const categories: { id: FilterCategory; label: string; count: number }[] = [
    { id: 'Todos', label: 'Todos', count: MEDIUM_ARTICLES.length },
    {
      id: 'AWS & Serverless',
      label: 'AWS & Serverless',
      count: MEDIUM_ARTICLES.filter((a) => a.category === 'AWS & Serverless').length,
    },
    {
      id: 'DevOps & IaC',
      label: 'DevOps & IaC',
      count: MEDIUM_ARTICLES.filter((a) => a.category === 'DevOps & IaC').length,
    },
    {
      id: 'Segurança & Observabilidade',
      label: 'Segurança & Observabilidade',
      count: MEDIUM_ARTICLES.filter((a) => a.category === 'Segurança & Observabilidade').length,
    },
    {
      id: 'Python & BI',
      label: 'Python & BI',
      count: MEDIUM_ARTICLES.filter((a) => a.category === 'Python & BI').length,
    },
  ];

  const filteredPosts = useMemo(() => {
    return MEDIUM_ARTICLES.filter((post) => {
      const matchesCategory =
        selectedCategory === 'Todos' || post.category === selectedCategory;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <TerminalHeader
        command="curl -s https://medium.com/feed/@vinisanths | parse --articles"
        description="Artigos técnicos reais publicados no meu Medium sobre Cloud AWS, arquiteturas serverless, segurança IAM/STS e laboratórios de IaC"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {/* Resumo real do Medium */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 backdrop-blur-md">
            <div className="text-xs font-mono text-slate-400 mb-1">Publicados</div>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              {MEDIUM_ARTICLES.length} Artigos
            </div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 backdrop-blur-md">
            <div className="text-xs font-mono text-slate-400 mb-1">Série Destaque</div>
            <div className="text-lg sm:text-xl font-bold font-mono text-cyan-400 truncate">
              Jornada Serverless
            </div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 backdrop-blur-md">
            <div className="text-xs font-mono text-slate-400 mb-1">Plataforma</div>
            <a
              href={PROFILE.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg sm:text-xl font-bold font-mono text-slate-100 hover:text-emerald-400 inline-flex items-center gap-1.5 transition-colors"
            >
              <span>@vinisanths</span>
              <ExternalLink size={14} className="text-emerald-400" />
            </a>
          </div>
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 backdrop-blur-md">
            <div className="text-xs font-mono text-slate-400 mb-1">Foco Editorial</div>
            <div className="text-lg sm:text-xl font-bold font-mono text-slate-100">
              Labs & Arquitetura
            </div>
          </div>
        </section>

        {/* Barra de Busca e Filtros */}
        <section className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-4 sm:p-5 backdrop-blur-md space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar artigos por título, AWS, Vagrant, STS, SQS..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950/90 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-500 font-sans focus:outline-none focus:border-emerald-500/60 transition-colors"
              />
            </div>

            <a
              href={PROFILE.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-semibold text-xs sm:text-sm transition-colors shrink-0"
            >
              <BookOpen size={15} />
              <span>Perfil no Medium</span>
              <ExternalLink size={13} />
            </a>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono transition-all ${
                    active
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 font-semibold'
                      : 'bg-slate-950/80 text-slate-400 border border-slate-800 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  <Layers size={12} />
                  <span>{cat.label}</span>
                  <span className="px-1.5 py-0.5 rounded bg-slate-900 text-[10px] text-slate-400">
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Grade de Artigos */}
        <section>
          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post, index) => (
                <ArticleCard
                  key={post.id}
                  post={post}
                  index={index}
                  onSelect={setSelectedPost}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-slate-900/40 border border-slate-800/80 rounded-xl">
              <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-slate-300 mb-1">
                Nenhum artigo encontrado
              </h3>
              <p className="text-sm text-slate-500">
                Tente limpar a busca ou selecionar outra categoria.
              </p>
            </div>
          )}
        </section>
      </div>

      {/* Modal de Leitura do Artigo */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-slate-800 rounded-xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
            >
              {/* Cabeçalho do Modal */}
              <div className="p-6 border-b border-slate-800 shrink-0">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border ${
                        CATEGORY_META[selectedPost.category].badgeClass
                      }`}
                    >
                      {selectedPost.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Calendar size={12} />
                      {formatDatePtBr(selectedPost.date)}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Clock size={12} />
                      {selectedPost.readTime}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    aria-label="Fechar artigo"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug font-sans">
                  {selectedPost.title}
                </h2>
              </div>

              {/* Corpo do Artigo */}
              <div className="p-6 overflow-y-auto space-y-4">
                {renderArticleContent(selectedPost.content)}

                <div className="pt-6 border-t border-slate-800 flex flex-wrap gap-2">
                  {selectedPost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Rodapé do Modal */}
              <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between gap-4 shrink-0">
                <span className="text-xs font-mono text-slate-400">
                  Publicado originalmente no Medium (@vinisanths)
                </span>
                <a
                  href={selectedPost.mediumUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-semibold text-xs transition-colors"
                >
                  <span>Abrir no Medium</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EnhancedBlog;
