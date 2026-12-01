import { Github, Linkedin, MessageCircle, Mail, MapPin, Terminal, BookOpen } from 'lucide-react';
import { CONTACT, PROFILE } from '../data/portfolio';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'GitHub',
      url: CONTACT.social.github,
      icon: Github,
      detail: '@vinisanths',
    },
    {
      name: 'LinkedIn',
      url: CONTACT.social.linkedin,
      icon: Linkedin,
      detail: '/in/vinicius-santos-info',
    },
    {
      name: 'Medium',
      url: CONTACT.social.medium,
      icon: BookOpen,
      detail: '@vinisanths',
    },
    {
      name: 'WhatsApp',
      url: CONTACT.social.whatsapp,
      icon: MessageCircle,
      detail: '+55 (98) 98263-8829',
    },
    {
      name: 'E-mail',
      url: `mailto:${CONTACT.email}`,
      icon: Mail,
      detail: CONTACT.email,
    },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 mt-28 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Coluna 1: Perfil & Bio Executiva */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700/70 flex items-center justify-center text-emerald-400">
                <Terminal size={16} />
              </div>
              <span className="font-mono text-base font-semibold text-slate-100">
                {PROFILE.name}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {PROFILE.role}. {PROFILE.headline}.
            </p>
            <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono pt-1">
              <MapPin size={14} className="text-emerald-400 shrink-0" />
              <span>{PROFILE.location}</span>
            </div>
          </div>

          {/* Coluna 2: Credenciais Oficiais */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-semibold">
              Certificações Oficiais
            </h4>
            <div className="space-y-2 text-xs font-mono text-slate-300">
              <div className="p-2.5 rounded-md bg-slate-900/60 border border-slate-800/80">
                <div className="text-emerald-400 font-semibold mb-0.5">AWS SAA-C03</div>
                <div className="text-slate-400 text-[11px]">Solutions Architect – Associate (2025)</div>
              </div>
              <div className="p-2.5 rounded-md bg-slate-900/60 border border-slate-800/80">
                <div className="text-emerald-400 font-semibold mb-0.5">AWS DVA-C02</div>
                <div className="text-slate-400 text-[11px]">Developer – Associate (2025)</div>
              </div>
              <div className="p-2.5 rounded-md bg-slate-900/60 border border-slate-800/80">
                <div className="text-cyan-400 font-semibold mb-0.5">AWS CLF-C02</div>
                <div className="text-slate-400 text-[11px]">Cloud Practitioner (2024)</div>
              </div>
            </div>
          </div>

          {/* Coluna 3: Conexões Diretas */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-semibold">
              Canais Diretos & Publicações
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {socialLinks.map((link) => {
                const IconComponent = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 hover:border-emerald-500/40 hover:bg-slate-900 transition-all group flex items-center space-x-2.5 text-xs"
                  >
                    <IconComponent size={16} className="text-slate-400 group-hover:text-emerald-400 transition-colors shrink-0" />
                    <div className="overflow-hidden">
                      <div className="font-medium text-slate-200 group-hover:text-white transition-colors">{link.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono truncate">{link.detail}</div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Linha Inferior */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © {currentYear} <span className="text-slate-300">{PROFILE.name}</span>. Todos os direitos reservados.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px]">
            <span className="text-slate-600">Foco:</span>
            <span className="text-slate-400">AWS Cloud</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">Linux & Vagrant</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">Serverless</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-500/90 font-semibold">Guará Space</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
