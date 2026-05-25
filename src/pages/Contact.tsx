import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, Share2, Sparkles } from 'lucide-react';

interface ContactProps {
  onShowToast: (message: string) => void;
}

export default function Contact({ onShowToast }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast("Por favor, preencha todos os campos obrigatórios do formulário.");
      return;
    }

    onShowToast(`Mensagem enviada com sucesso! Obrigado pelo seu contacto, ${formData.name}.`);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="space-y-12 pb-20 dark:bg-slate-950 transition-colors duration-300 text-left">
      
      {/* Title Header */}
      <section className="bg-slate-50 py-16 text-center dark:bg-slate-900/10">
        <div className="mx-auto max-w-3xl px-6 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
            COMUNHÃO & DIÁLOGO
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Envie Uma Mensagem
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            Deseja deixar testemunhos, solicitar palestras, parcerias literárias ou convites ministeriais para pregação da Palavra? Entre em contacto direto connosco!
          </p>
        </div>
      </section>

      {/* Main Grid content */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct contact specifications & custom fake map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">Diretórios de Contacto</h2>
              <p className="text-xs text-slate-400">Normalmente respondemos a todos os emails pastorais ou artísticos no prazo máximo de 48 horas úteis.</p>
            </div>

            {/* List links */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-105/60 text-blue-600 dark:bg-blue-950/40 dark:text-sky-450 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs text-slate-400 uppercase tracking-widest">Enviar Correio</h4>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100">contacto@altardeletras.com</p>
                  <p className="text-[11px] text-slate-500">Para críticas literárias, consultoria doutrinária ou apoio financeiro.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-105/60 text-blue-600 dark:bg-blue-950/40 dark:text-sky-450 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs text-slate-400 uppercase tracking-widest">Contacto Telefónico</h4>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100">+244 923 000 000</p>
                  <p className="text-[11px] text-slate-500">Atendimento telefónico em Luanda, Angola.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-105/60 text-blue-600 dark:bg-blue-950/40 dark:text-sky-450 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs text-slate-400 uppercase tracking-widest">Localização de Encontros</h4>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Luanda, Angola</p>
                  <p className="text-[11px] text-slate-500">Envio postal ou reuniões presenciais mediante marcação.</p>
                </div>
              </div>
            </div>

            {/* Fake Minimalist Map Schema styled beautifully */}
            <div className="space-y-3">
              <h4 className="font-semibold text-xs uppercase tracking-widest text-slate-400">Esquema Minimalista de Sede (Luanda)</h4>
              <div className="relative h-44 rounded-2xl border border-slate-100 bg-slate-100 dark:border-slate-900 dark:bg-slate-900/60 overflow-hidden flex items-center justify-center flex-col text-center p-6">
                
                {/* Visual grid representing map roads */}
                <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 gap-0 opacity-10 pointer-events-none">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="border border-slate-900 dark:border-white" />
                  ))}
                </div>
                
                {/* Target blue point */}
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-950/80">
                  <div className="h-4 w-4 rounded-full bg-blue-600 flex items-center justify-center animate-pulse">
                    <div className="h-1.5 w-1.5 rounded-full bg-white" />
                  </div>
                </div>

                <div className="relative z-10 mt-3">
                  <p className="text-[11px] font-bold text-slate-700 dark:text-slate-200">ALTAR DE LETRAS CO. LTD</p>
                  <p className="text-[9px] text-slate-400 mt-0.5">Av. Deolinda Rodrigues, Luanda, Angola</p>
                </div>

              </div>
            </div>

          </div>

          {/* Right Column: Visual Form simulation */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900/40 p-6 md:p-10 rounded-2xl border border-slate-105 dark:border-slate-900 text-left shadow-sm space-y-6">
            <div className="space-y-1.5">
              <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">Formulário de Contacto</h3>
              <p className="text-xs text-slate-400">Escreva o seu pedido ou testemunho e clique em enviar de forma totalmente segura.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" id="contact-view-form">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">O seu nome *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Mateus Ribeiro"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">O seu email *</label>
                  <input
                    type="email"
                    required
                    placeholder="Ex: mateus@exemplo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Assunto ou Motivo</label>
                <input
                  type="text"
                  placeholder="Ex: Convite para ministrar / Feedback livro"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Sua Mensagem *</label>
                <textarea
                  required
                  rows={6}
                  placeholder="Escreva detalhadamente a sua mensagem para Fernando..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 py-3 text-xs font-bold tracking-widest text-white transition-colors cursor-pointer shadow-lg shadow-blue-500/10"
                id="contact-form-submit-btn"
              >
                <Send className="h-4 w-4" />
                ENVIAR MENSAGEM
              </button>

            </form>
          </div>

        </div>
      </section>

    </div>
  );
}
