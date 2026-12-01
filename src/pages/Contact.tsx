import { useState } from 'react';
import { motion } from 'framer-motion';
import { TerminalHeader } from '../components/TerminalHeader';
import { 
  Mail, 
  MapPin, 
  Phone, 
  Send, 
  Github, 
  Linkedin, 
  MessageCircle, 
  Copy, 
  Check, 
  ExternalLink, 
  BookOpen,
  Sparkles,
  Terminal,
  Download
} from 'lucide-react';
import { CONTACT, PROFILE, CURRICULO_PDF } from '../data/portfolio';

export const Contact = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(CONTACT.phoneNo);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Por favor, insira um e-mail válido';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Assunto é obrigatório';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Mensagem é obrigatória';
    } else if (formData.message.trim().length < 5) {
      newErrors.message = 'A mensagem deve conter no mínimo 5 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Dispara mailto pré-preenchido para envio 100% estático sem backend
    const mailtoSubject = encodeURIComponent(`[Contato Portfólio] ${formData.subject}`);
    const mailtoBody = encodeURIComponent(
      `Nome: ${formData.name}\nE-mail: ${formData.email}\n\nMensagem:\n${formData.message}`
    );

    window.location.href = `mailto:${CONTACT.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Terminal Header */}
      <TerminalHeader
        command="ping -c 3 contact.vinicius.cloud"
        description="Canais de comunicação direta, redes profissionais e formulário para contato rápido"
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* CARDS DE CONTATO DIRETO COM BOTÃO COPIAR */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mb-16">
            
            {/* E-mail Card com Copiar */}
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 shadow-card backdrop-blur-md flex flex-col justify-between group hover:border-emerald-500/40 transition-all">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Mail size={18} />
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center space-x-1 px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={12} className="text-emerald-400" />
                        <span className="text-emerald-400">Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="text-xs text-slate-400 font-mono">E-mail Principal</div>
                <div className="text-sm font-semibold text-slate-100 font-mono truncate mt-0.5">
                  {CONTACT.email}
                </div>
              </div>
              <a
                href={`mailto:${CONTACT.email}`}
                className="mt-4 inline-flex items-center text-xs font-mono text-emerald-400 hover:text-emerald-300 group-hover:translate-x-0.5 transition-all"
              >
                <span>Abrir no cliente de e-mail</span>
                <ExternalLink size={12} className="ml-1" />
              </a>
            </div>

            {/* WhatsApp Card com Copiar */}
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 shadow-card backdrop-blur-md flex flex-col justify-between group hover:border-emerald-500/40 transition-all">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <MessageCircle size={18} />
                  </div>
                  <button
                    onClick={handleCopyPhone}
                    className="flex items-center space-x-1 px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                  >
                    {copiedPhone ? (
                      <>
                        <Check size={12} className="text-emerald-400" />
                        <span className="text-emerald-400">Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="text-xs text-slate-400 font-mono">WhatsApp / Telefone</div>
                <div className="text-sm font-semibold text-slate-100 font-mono truncate mt-0.5">
                  {CONTACT.phoneNo}
                </div>
              </div>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center text-xs font-mono text-emerald-400 hover:text-emerald-300 group-hover:translate-x-0.5 transition-all"
              >
                <span>Iniciar conversa no WhatsApp</span>
                <ExternalLink size={12} className="ml-1" />
              </a>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 shadow-card backdrop-blur-md flex flex-col justify-between group hover:border-cyan-500/40 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    <Linkedin size={18} />
                  </div>
                  <ExternalLink size={14} className="text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                <div className="text-xs text-slate-400 font-mono">Rede Profissional</div>
                <div className="text-sm font-semibold text-slate-100 font-mono truncate mt-0.5">
                  /in/vinicius-santos-info
                </div>
              </div>
              <span className="mt-4 text-xs font-mono text-cyan-400 flex items-center">
                <span>Conectar no LinkedIn</span>
                <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </a>

            {/* GitHub Card */}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 shadow-card backdrop-blur-md flex flex-col justify-between group hover:border-slate-700 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700">
                    <Github size={18} />
                  </div>
                  <ExternalLink size={14} className="text-slate-500 group-hover:text-white transition-colors" />
                </div>
                <div className="text-xs text-slate-400 font-mono">Código & Repositórios</div>
                <div className="text-sm font-semibold text-slate-100 font-mono truncate mt-0.5">
                  @vinisanths
                </div>
              </div>
              <span className="mt-4 text-xs font-mono text-slate-300 flex items-center">
                <span>Ver projetos no GitHub</span>
                <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </a>

            {/* Download CV Card */}
            <a
              href={CURRICULO_PDF}
              download="Curriculo-Vinicius-Santos-2026.pdf"
              className="bg-slate-900/60 border border-emerald-500/30 rounded-xl p-5 shadow-card backdrop-blur-md flex flex-col justify-between group hover:border-emerald-500/60 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    <Download size={18} />
                  </div>
                  <span className="text-xs font-mono text-emerald-400/70 group-hover:text-emerald-400 transition-colors">PDF</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">Currículo & Portfolio</div>
                <div className="text-sm font-semibold text-slate-100 font-mono mt-0.5">
                  Vinicius Santos — 2026
                </div>
              </div>
              <span className="mt-4 text-xs font-mono text-emerald-300 flex items-center">
                <span>Baixar Currículo PDF</span>
                <span className="ml-1 group-hover:translate-y-0.5 transition-transform">↓</span>
              </span>
            </a>

          </div>

          {/* GRID COM FORMULÁRIO ESTÁTICO (MAILTO) E DETALHES DE DISPONIBILIDADE */}
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            
            {/* Formulário de Contato Direto */}
            <div className="lg:col-span-7 bg-slate-900/60 border border-slate-800/80 rounded-xl p-8 shadow-card backdrop-blur-md">
              <div className="mb-6">
                <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs uppercase tracking-wider mb-1">
                  <Terminal size={14} />
                  <span>Mensagem Direta</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold font-sans text-white">
                  Enviar Mensagem via E-mail
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  O formulário prepara o envio diretamente para seu cliente de e-mail padrão (<span className="text-slate-300 font-mono">vinipsantos0@gmail.com</span>), funcionando perfeitamente em hospedagem estática.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Nome */}
                  <div>
                    <label className="block font-mono text-xs text-slate-300 mb-1.5">
                      <span className="text-emerald-400 mr-1">&gt;</span> seu nome:
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ex: Carlos Silva"
                      className={`w-full bg-slate-950 border ${
                        errors.name ? 'border-rose-500' : 'border-slate-800'
                      } rounded-lg px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors font-mono`}
                    />
                    {errors.name && <p className="text-rose-400 text-xs mt-1 font-mono">{errors.name}</p>}
                  </div>

                  {/* E-mail */}
                  <div>
                    <label className="block font-mono text-xs text-slate-300 mb-1.5">
                      <span className="text-emerald-400 mr-1">&gt;</span> seu e-mail:
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu.email@empresa.com"
                      className={`w-full bg-slate-950 border ${
                        errors.email ? 'border-rose-500' : 'border-slate-800'
                      } rounded-lg px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors font-mono`}
                    />
                    {errors.email && <p className="text-rose-400 text-xs mt-1 font-mono">{errors.email}</p>}
                  </div>
                </div>

                {/* Assunto */}
                <div>
                  <label className="block font-mono text-xs text-slate-300 mb-1.5">
                    <span className="text-emerald-400 mr-1">&gt;</span> assunto:
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Ex: Oportunidade Cloud DevOps / Proposta de Projeto"
                    className={`w-full bg-slate-950 border ${
                      errors.subject ? 'border-rose-500' : 'border-slate-800'
                    } rounded-lg px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors font-mono`}
                  />
                  {errors.subject && <p className="text-rose-400 text-xs mt-1 font-mono">{errors.subject}</p>}
                </div>

                {/* Mensagem */}
                <div>
                  <label className="block font-mono text-xs text-slate-300 mb-1.5">
                    <span className="text-emerald-400 mr-1">&gt;</span> mensagem:
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Detalhes sobre a oportunidade, escopo ou dúvida técnica..."
                    className={`w-full bg-slate-950 border ${
                      errors.message ? 'border-rose-500' : 'border-slate-800'
                    } rounded-lg px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors font-mono resize-none`}
                  />
                  {errors.message && <p className="text-rose-400 text-xs mt-1 font-mono">{errors.message}</p>}
                </div>

                {/* Botão de Enviar */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center space-x-2 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm font-mono transition-all shadow-glow hover:shadow-card-hover"
                >
                  <Send size={16} />
                  <span>[ ABRIR E-MAIL PRÉ-PREENCHIDO ]</span>
                </button>
              </form>
            </div>

            {/* Painel Lateral: Status & Informações Operacionais */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Status de Disponibilidade */}
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 shadow-card backdrop-blur-md">
                <h3 className="font-mono text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Status Operacional</span>
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800/60">
                    <span className="text-slate-400">Disponibilidade:</span>
                    <span className="text-emerald-400 font-mono font-medium">Imediata / Projetos</span>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800/60">
                    <span className="text-slate-400">Tempo de Resposta:</span>
                    <span className="text-slate-200 font-mono">&lt; 24 horas</span>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800/60">
                    <span className="text-slate-400">Fuso Horário:</span>
                    <span className="text-slate-200 font-mono">BRT (UTC-3)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Localização:</span>
                    <span className="text-cyan-400 font-mono">{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              {/* Publicações Técnicas */}
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 shadow-card backdrop-blur-md">
                <h3 className="font-mono text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <BookOpen size={16} className="text-emerald-400" />
                  <span>Publicações & Artigos</span>
                </h3>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed font-sans">
                  Artigos técnicos e notas de arquitetura sobre computação serverless na AWS, observabilidade e cultura de confiabilidade.
                </p>
                <a
                  href={PROFILE.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 hover:text-white hover:border-emerald-500/40 transition-colors"
                >
                  <span>Acessar Medium @vinisanths</span>
                  <ExternalLink size={13} />
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>
    </div>
  );
};
