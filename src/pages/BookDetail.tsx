import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Calendar, ChevronRight, Download, FileText, Share2, Star, Tag, UserCheck, ShieldCheck } from 'lucide-react';
import { Book } from '../types';
import { mockBooks, authorInfo } from '../mockData';

interface BookDetailProps {
  bookId: string;
  onPageChange: (page: string) => void;
  onShowToast: (message: string) => void;
}

export default function BookDetail({ bookId, onPageChange, onShowToast }: BookDetailProps) {
  // Find current book
  const book = mockBooks.find((b) => b.id === bookId) || mockBooks[0];
  const [activeTab, setActiveTab] = useState<'desc' | 'chapters' | 'excerpt' | 'reviews'>('desc');
  const [userReview, setUserReview] = useState('');
  const [userRating, setUserRating] = useState(5);

  const [simulatedReviews, setSimulatedReviews] = useState(book.reviews);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      onShowToast("Ligação do livro copiada! Partilhe com amigos e comunidades cristãs.");
    } else {
      onShowToast(`A partilhar livro: ${book.title}`);
    }
  };

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userReview.trim()) return;

    const newRev = {
      id: `rev-${Date.now()}`,
      user: "Leitor Anónimo",
      rating: userRating,
      comment: userReview,
      date: "Hoje"
    };

    setSimulatedReviews([newRev, ...simulatedReviews]);
    setUserReview('');
    onShowToast("Obrigado pelo seu testemunho/crítica espiritual! Foi registada.");
  };

  const initiateDownload = () => {
    onShowToast(`Iniciando download gratuito de: "${book.title}" em alta resolução...`);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 space-y-12 dark:bg-slate-950 transition-colors duration-300 text-left">
      
      {/* Back Button */}
      <button
        onClick={() => onPageChange('books')}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-300 transition-colors cursor-pointer group"
        id="book-detail-back-btn"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Voltar à Biblioteca
      </button>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Huge 3D Cover Display & Action drawer */}
        <div className="lg:col-span-4 space-y-6">
          <div className="relative group overflow-hidden rounded-2xl bg-white p-4 shadow-xl border border-slate-100 dark:bg-slate-900 dark:border-slate-800">
            <span className="absolute top-6 right-6 z-10 rounded-full bg-emerald-600 px-3.5 py-1 text-[9px] font-bold tracking-widest text-white uppercase shadow-sm">
              {book.statusLabel}
            </span>
            <img
              src={book.coverImage}
              alt={book.title}
              referrerPolicy="no-referrer"
              className="w-full aspect-[3/4] object-cover rounded-xl"
            />
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
              <p className="text-xl font-bold text-blue-600 dark:text-sky-400">{book.pagesCount}</p>
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Páginas</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
              <p className="text-xl font-bold text-blue-600 dark:text-sky-400">⭐ {book.rating || '4.9'}</p>
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Avaliação</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
              <p className="text-xl font-bold text-blue-600 dark:text-sky-400">{book.downloadCount}</p>
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Downloads</p>
            </div>
          </div>

          {/* Action buttons list */}
          <div className="space-y-3 pt-2">
            <button
              onClick={initiateDownload}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-blue-600 py-3.5 text-xs font-bold tracking-widest text-white hover:bg-blue-700 shadow-md shadow-blue-500/10 transition-all cursor-pointer"
              id="detail-action-download"
            >
              <Download className="h-4.5 w-4.5" />
              DESCARREGAR EBOOK (PDF)
            </button>
            <button
              onClick={() => {
                setActiveTab('excerpt');
                onShowToast("Dica: Percorra a secção 'Trecho Literário' abaixo para ler uma amostra exclusiva!");
              }}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200/60 py-3.5 text-xs font-bold tracking-widest text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-800 transition-all cursor-pointer"
              id="detail-action-excerpt"
            >
              <FileText className="h-4.5 w-4.5" />
              LER TRECHO EXEMPLO
            </button>
            <button
              onClick={handleShare}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-slate-100 py-3 text-xs font-bold tracking-widest text-slate-600 hover:bg-slate-200 dark:bg-slate-900/40 dark:text-slate-400 transition-all cursor-pointer"
              id="detail-action-share"
            >
              <Share2 className="h-4 w-4" />
              PARTILHAR ESTE LIVRO
            </button>
          </div>
        </div>

        {/* Right Column: Title info, Tab Contents, and Meta summary */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Main Titles */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {book.categories.map((cat, i) => (
                <span key={i} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/20 px-2.5 py-1 text-[10px] font-extrabold tracking-widest text-blue-600 dark:text-sky-400 uppercase">
                  <Tag className="h-3 w-3" />
                  {cat}
                </span>
              ))}
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {book.title}
            </h1>
            <p className="text-base text-slate-500 dark:text-slate-400 italic">
              {book.subtitle}
            </p>
          </div>

          {/* Book Metadata chips line */}
          <div className="flex flex-wrap items-center gap-6 py-4.5 border-y border-slate-100 dark:border-slate-900 text-xs font-medium text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-blue-500" />
              <span>Lançamento: <strong>{book.pubDate}</strong></span>
            </div>
            <div>•</div>
            <div>Por: <strong>{authorInfo.name}</strong></div>
            <div>•</div>
            <div>Tempo médio de leitura: <strong>{book.readTime}</strong></div>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-slate-100 dark:border-slate-900 overflow-x-auto gap-2">
            {[
              { id: 'desc', label: 'Sinopse & Detalhe' },
              { id: 'chapters', label: `Sumário (${book.chapters.length} Caps)` },
              { id: 'excerpt', label: 'Trecho Literário' },
              { id: 'reviews', label: `Testemunhos (${simulatedReviews.length})` }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-3 px-4 text-sm font-bold tracking-wide border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600 dark:border-sky-400 dark:text-sky-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Display */}
          <div className="bg-white dark:bg-slate-900/20 rounded-2xl p-6 md:p-8 border border-slate-100/60 dark:border-slate-900 min-h-[220px]">
            
            {/* SINOPSE */}
            {activeTab === 'desc' && (
              <div className="space-y-4">
                <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">Descrição do Livro:</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed whitespace-pre-line">
                  {book.longDescription || book.description}
                </p>
                <div className="rounded-xl border border-dashed border-blue-100 bg-blue-50/10 p-4.5 text-xs text-slate-500 dark:border-blue-950 dark:text-slate-400 mt-6 flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-blue-500 shrink-0" />
                  <p>Este volume digital foi revisado e chancelado em conformidade com as diretrizes teológicas da sã doutrina evangélica e reforma protestante.</p>
                </div>
              </div>
            )}

            {/* SUMARIO */}
            {activeTab === 'chapters' && (
              <div className="space-y-4">
                <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">Capítulos Disponíveis:</h3>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {book.chapters.map((ch, idx) => (
                    <div key={idx} className="flex justify-between items-center py-4 text-xs sm:text-sm">
                      <div className="flex items-center gap-4">
                        <span className="font-mono font-bold text-blue-600 dark:text-sky-400 bg-blue-50 dark:bg-blue-950/40 h-8 w-8 rounded-lg flex items-center justify-center">
                          {ch.number}
                        </span>
                        <span className="font-medium text-slate-800 dark:text-slate-200">{ch.title}</span>
                      </div>
                      <span className="text-slate-400 font-mono text-xs">{ch.pages} Páginas</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TRECHO LITERARIO */}
            {activeTab === 'excerpt' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">Amostra do Primeiro Capítulo:</h3>
                  <span className="text-[10px] bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 px-2.5 py-1 rounded-full font-bold">EXCERTO</span>
                </div>
                
                <div className="relative rounded-xl bg-slate-50/60 dark:bg-slate-900 p-6 md:p-8 font-serif leading-relaxed text-slate-700 dark:text-slate-300 text-sm border-l-4 border-blue-600">
                  <p className="italic">
                    “{book.excerpt}”
                  </p>
                </div>
                
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  Para continuar a leitura fascinadora deste capítulo e desvendar os outros temas profundos, faça o download gratuito completo do livro clicando no botão acima.
                </p>
              </div>
            )}

            {/* TESTEMUNHOS DE LEITORES */}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">Opiniões de quem já leu:</h3>
                
                {/* Submit simulated Review form */}
                <form onSubmit={submitReview} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 space-y-3">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Deixe o seu testemunho espiritual sobre esta leitura:</p>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">A sua nota:</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          type="button"
                          key={s}
                          onClick={() => setUserRating(s)}
                          className="text-amber-500 hover:scale-110 cursor-pointer"
                        >
                          <Star className={`h-4 w-4 ${s <= userRating ? 'fill-amber-500' : ''}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Gostou do livro? Compartilhe como ele edificou o seu coração..."
                      value={userReview}
                      onChange={(e) => setUserReview(e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-blue-600 hover:bg-blue-700 px-5 text-white tracking-widest text-xs font-bold"
                    >
                      ENVIAR
                    </button>
                  </div>
                </form>

                {/* Reviews List */}
                <div className="space-y-4">
                  {simulatedReviews.length === 0 ? (
                    <p className="text-slate-500 text-xs text-center py-6">Nenhum testemunho registado ainda. Seja o primeiro a abençoar!</p>
                  ) : (
                    simulatedReviews.map((rev) => (
                      <div key={rev.id} className="p-4 rounded-xl border border-slate-50 dark:border-slate-850/30 text-xs space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 uppercase tracking-wider text-[10px]">
                            <UserCheck className="h-3.5 w-3.5 text-blue-500" />
                            {rev.user}
                          </span>
                          <span className="text-slate-400 font-mono text-[10px]">{rev.date}</span>
                        </div>
                        
                        <div className="flex gap-0.5 text-amber-500">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-amber-500" />
                          ))}
                        </div>

                        <p className="text-slate-600 dark:text-slate-300 italic">
                          “{rev.comment}”
                        </p>
                      </div>
                    ))
                  )}
                </div>

              </div>
            )}

          </div>

          {/* Quick Note about copyright */}
          <div className="text-xs text-slate-400 dark:text-slate-500 text-center py-4">
            Nota: Todos os livros digitais fornecidos no Altar de Letras possuem direitos autorais cedidos de forma gratuita para cópia pessoal e repasse ministerial sem fins de exploração comercial.
          </div>

        </div>

      </div>

    </div>
  );
}
