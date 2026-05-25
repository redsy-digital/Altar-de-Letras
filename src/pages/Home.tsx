import React from 'react';
import { ArrowRight, BookOpen, Download, Share2, Sparkles, Mail, ShieldAlert, Award, Globe, Heart, Quote } from 'lucide-react';
import { authorInfo, mockBooks, mockArticles, mockDevotional } from '../mockData';
import { Book, Article } from '../types';

interface HomeProps {
  onPageChange: (page: string) => void;
  onSelectBook: (bookId: string) => void;
  onSelectArticle: (articleId: string) => void;
  onShowToast: (message: string) => void;
}

export default function Home({ onPageChange, onSelectBook, onSelectArticle, onShowToast }: HomeProps) {
  // Let's get the main book
  const featuredBook = mockBooks.find(b => b.id === 'altar-de-letras-livro') || mockBooks[0];
  
  // Get latest 6 articles
  const latestArticles = mockArticles.slice(0, 6);

  const handleShareBook = (bookTitle: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin} - Livro: ${bookTitle}`);
      onShowToast("Ligação de partilha copiada para a área de transferência!");
    } else {
      onShowToast(`A partilhar livro: ${bookTitle}`);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email');
    if (email) {
      onShowToast(`Obrigado por se inscrever, ${email}! Receberá as reflexões brevemente.`);
      e.currentTarget.reset();
    }
  };

  return (
    <div className="space-y-24 pb-20 dark:bg-slate-950 transition-colors duration-300">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-white py-16 md:py-24 dark:from-slate-900/40 dark:via-slate-950 dark:to-slate-950 transition-colors">
        
        {/* Soft abstract blue glowing spheres */}
        <div className="absolute top-1/4 -left-36 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-500/5" />
        <div className="absolute bottom-1/4 -right-36 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl dark:bg-sky-500/5" />

        <div className="mx-auto max-w-7xl px-6 relative">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            
            {/* Left Column: Headline and calls to action */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-100/60 px-4 py-1.5 text-xs font-semibold tracking-wider text-blue-700 dark:bg-blue-900/30 dark:text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>PLATAFORMA CRISTÃ INDEPENDENTE</span>
              </div>
              
              <div className="space-y-4">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                  Palavras que aproximam <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-sky-300">almas de Deus</span>.
                </h1>
                <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-xl">
                  Seja bem-vindo ao <span className="font-semibold text-slate-900 dark:text-white">Altar de Letras</span>, o espaço literário do escritor Fernando Cussetukula. Encontre livros digitais sob a graça de Deus, estudos bíblicos estruturados e devocionais diários de edificação pessoal.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => {
                    onSelectBook(featuredBook.id);
                    onPageChange('book-detail');
                  }}
                  className="rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold tracking-wide text-white shadow-xl shadow-blue-500/20 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                  id="hero-primary-btn"
                >
                  Ler Livro Gratuitamente
                </button>
                <button
                  onClick={() => onPageChange('blog')}
                  className="rounded-xl border border-slate-200 bg-white/50 px-7 py-4 text-sm font-bold tracking-wide text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200 dark:hover:bg-slate-900 transition-all duration-300 cursor-pointer"
                  id="hero-secondary-btn"
                >
                  Explorar Artigos
                </button>
              </div>

              {/* Trust/Impact highlights */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-xs font-semibold">100% Conteúdo Aberto</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-xs font-semibold">+15 Mil Leitores Alcançados</span>
                </div>
              </div>
            </div>

            {/* Right Column: Featured Book Display Mockup */}
            <div className="lg:col-span-5 flex justify-center">
              <div 
                className="relative group cursor-pointer max-w-[320px] md:max-w-[340px]"
                onClick={() => {
                  onSelectBook(featuredBook.id);
                  onPageChange('book-detail');
                }}
                id="hero-book-mockup"
              >
                {/* Book background glow */}
                <div className="absolute -inset-4 rounded-3xl bg-blue-500/10 opacity-60 blur-2xl group-hover:bg-blue-500/20 transition-all" />
                
                {/* Realistic Book Cover 3D Card */}
                <div className="relative overflow-hidden rounded-2xl bg-white p-4 shadow-2xl border border-slate-100 dark:bg-slate-900 dark:border-slate-800 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-blue-500/10">
                  <span className="absolute top-6 right-6 z-10 rounded-full bg-blue-600 px-3 py-1 text-[10px] font-bold tracking-widest text-white uppercase shadow-sm">
                    {featuredBook.statusLabel}
                  </span>
                  
                  <img
                    src={featuredBook.coverImage}
                    alt={featuredBook.title}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[3/4] object-cover rounded-xl shadow-md"
                  />
                  
                  <div className="mt-4 text-center space-y-1">
                    <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                      {featuredBook.title}
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-mono">
                      {featuredBook.pubDate} • {featuredBook.pagesCount} Páginas
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. AUTOR SECTION (Fernando Cussetukula Info) */}
      <section className="mx-auto max-w-7xl px-6 relative">
        <div className="rounded-3xl border border-blue-50 bg-blue-50/20 p-8 md:p-14 dark:border-blue-950/20 dark:bg-blue-950/5/30 transition-colors">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            
            {/* Image Column */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative">
                {/* Decorative border frames */}
                <div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2 border-dashed border-blue-200 dark:border-blue-900" />
                <div className="relative overflow-hidden rounded-2xl shadow-xl max-w-[310px] aspect-[4/5] bg-slate-100 dark:bg-slate-800">
                  <img
                    src={authorInfo.portraitUrl}
                    alt={authorInfo.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                  CONHEÇA O AUTOR
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                  {authorInfo.name}
                </h2>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 font-serif italic">
                  {authorInfo.role}
                </p>
              </div>

              <div className="relative pl-6 border-l-2 border-blue-600/60">
                <Quote className="absolute top-0 left-2 h-8 w-8 -translate-x-full text-blue-100 dark:text-blue-950/60 -z-10" />
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm md:text-base italic">
                  “{authorInfo.tagline}”
                </p>
              </div>

              <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
                {authorInfo.bio}
              </p>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-slate-200/50 dark:border-slate-800/50">
                {authorInfo.stats.map((stat, i) => (
                  <div key={i} className="text-center sm:text-left">
                    <p className="font-serif text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-sky-300">
                      {stat.value}
                    </p>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex justify-start">
                <button
                  onClick={() => onPageChange('about')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800 dark:text-sky-400 dark:hover:text-sky-300 transition-colors group cursor-pointer"
                  id="home-about-link-btn"
                >
                  <span>Minha Trajetória Completa</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. FEATURING BOOK SHOWCASE */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
            BIBLIOTECA EM DESTAQUE
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            Nosso Maior Lançamento
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Disponível inteiramente sob formato PDF livre para abençoar a sua vida intelectual e espiritual.
          </p>
        </div>

        {/* Detailed Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white dark:bg-slate-900/60 p-6 md:p-12 rounded-3xl border border-slate-100 dark:border-slate-900 shadow-sm">
          
          {/* Mockup 3D */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center">
            <div className="relative group max-w-[280px]">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-300 opacity-20 blur-lg" />
              <img
                src={featuredBook.coverImage}
                alt={featuredBook.title}
                referrerPolicy="no-referrer"
                className="relative rounded-2xl shadow-xl object-cover w-full aspect-[3/4]"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-emerald-600 px-3 py-1 text-[10px] font-extrabold tracking-widest text-white uppercase shadow-md">
                PRESENTE GRATUITO
              </span>
            </div>
            
            <div className="mt-6 flex gap-4 text-xs font-semibold text-slate-400 dark:text-slate-500 font-mono">
              <span>⭐ {featuredBook.rating} (3 Comentários)</span>
              <span>•</span>
              <span>📥 {featuredBook.downloadCount} Downloads</span>
            </div>
          </div>

          {/* Detailed content info */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                {featuredBook.title}
              </h3>
              <p className="text-sm md:text-base text-blue-600 dark:text-sky-400 font-medium mt-1">
                {featuredBook.subtitle}
              </p>
            </div>

            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              {featuredBook.longDescription}
            </p>

            {/* Chapters preview */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Sumário e Capítulos Em Destaque:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {featuredBook.chapters.slice(0, 4).map((ch, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-3.5">
                    <span className="font-mono text-xs font-bold text-blue-600 dark:text-sky-400 bg-blue-50 dark:bg-blue-950/40 h-7 w-7 flex items-center justify-center rounded-lg">
                      {ch.number}
                    </span>
                    <div className="text-left">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">{ch.title}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{ch.pages} Páginas</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <a
                href={featuredBook.pdfUrl}
                onClick={(e) => {
                  e.preventDefault();
                  onShowToast("O download do PDF foi iniciado! Obrigado por ler.");
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-xs font-bold tracking-widest text-white hover:bg-blue-700 dark:bg-blue-600 shadow-md hover:-translate-y-0.5 transition-all"
                id="feat-download-pdf-btn"
              >
                <Download className="h-4 w-4" />
                DESCARREGAR PDF
              </a>
              <button
                onClick={() => {
                  onSelectBook(featuredBook.id);
                  onPageChange('book-detail');
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 px-6 py-3.5 text-xs font-bold tracking-widest text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 transition-all"
                id="feat-read-online-btn"
              >
                <BookOpen className="h-4 w-4" />
                LER ONLINE
              </button>
              <button
                onClick={(e) => handleShareBook(featuredBook.title, e)}
                className="inline-flex items-center justify-center p-3 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-blue-600 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                title="Partilhar com irmãos"
                id="feat-share-btn"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ÚLTIMOS ARTIGOS GRID */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row items-baseline justify-between gap-4 mb-12">
          <div className="text-left space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              ALIMENTANDO A ALMA
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
              Últimas Publicações & Reflexões
            </h2>
          </div>
          <button
            onClick={() => onPageChange('blog')}
            className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 dark:text-sky-400 hover:underline cursor-pointer"
            id="explore-all-articles-link"
          >
            <span>Ver todos os artigos</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* 6 Articles Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {latestArticles.map((article) => (
            <article 
              key={article.id}
              onClick={() => {
                onSelectArticle(article.id);
                onPageChange('article-detail');
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all duration-300 dark:border-slate-900 dark:bg-slate-900/40 cursor-pointer text-left"
              id={`latest-art-card-${article.id}`}
            >
              {/* Thumbnail header */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={article.thumbnail}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-lg bg-blue-600 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase shadow-sm">
                  {article.category}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6 space-y-3 justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono font-bold tracking-wider uppercase">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime} Leitura</span>
                  </div>
                  
                  <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100 leading-snug group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed font-normal">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-50 dark:border-slate-800/60 flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-500 font-mono">Por {article.author}</span>
                  <span className="text-blue-600 dark:text-sky-400 group-hover:translate-x-1.5 transition-transform flex items-center gap-1 font-bold">
                    Ler reflexão <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. DEVOCIONAL DO DIA CRISTÃO */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-8 md:p-14 text-white shadow-xl">
          
          {/* Subtle blue gradient overlay */}
          <div className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-blue-700/20 to-transparent pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 border border-blue-500/20 px-3.5 py-1 text-xs font-bold tracking-widest text-blue-400">
                <Sparkles className="h-3.5 w-3.5" />
                <span>DEVOCIONAL DO DIA</span>
              </div>

              <div className="space-y-4">
                <span className="font-mono text-xs font-bold tracking-widest text-sky-400 uppercase">
                  Versículo do Dia: {mockDevotional.verseReference}
                </span>
                <blockquote className="font-serif text-xl md:text-2xl font-semibold italic text-sky-50 leading-relaxed max-w-4xl border-l-4 border-blue-500 pl-5">
                  “{mockDevotional.verseText}”
                </blockquote>
              </div>

              <p className="text-slate-300 text-sm md:text-base leading-relaxed font-light font-sans max-w-3xl">
                {mockDevotional.reflection}
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <button
                onClick={() => {
                  onSelectArticle('art-3'); // O Altar Restaurado: Edificando Hábitos de Adoração
                  onPageChange('article-detail');
                }}
                className="inline-flex items-center gap-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 px-6 py-4 text-xs font-bold tracking-widest text-white shadow-lg shadow-blue-500/30 transition-all hover:scale-[1.02] cursor-pointer"
                id="devotional-read-more-btn"
              >
                <span>LER MAIS REFLEXÕES</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. NEWSLETTER SUBSCRIPTION */}
      <section className="mx-auto max-w-md md:max-w-2xl px-6">
        <div className="rounded-3xl border border-slate-100 bg-slate-50/50 p-8 md:p-12 text-center dark:border-slate-900 dark:bg-slate-900/20 space-y-6">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-sky-400">
            <Mail className="h-6 w-6" />
          </div>
          
          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
              Cresça Connosco Na Fé
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              Junte-se à nossa newsletter. Receba reflexões cristãs profundas e avisos exclusivos de novos livros diretamente no seu correio eletrónico.
            </p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3.5 max-w-md mx-auto" id="newsletter-form">
            <input
              type="email"
              name="email"
              placeholder="Digite o seu melhor email..."
              required
              className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 transition-colors"
            />
            <button
              type="submit"
              className="rounded-xl bg-blue-600 hover:bg-blue-700 px-6 py-3 text-xs font-bold tracking-widest text-white transition-colors cursor-pointer"
              id="newsletter-submit-btn"
            >
              INSCREVER-ME
            </button>
          </form>

          <p className="text-[10px] text-slate-400 dark:text-slate-500">
            Respeitamos a sua privacidade. Pode cancelar a sua inscrição a qualquer momento.
          </p>
        </div>
      </section>

    </div>
  );
}
