import { useState } from 'react';
import { ArrowLeft, BookOpen, Calendar, Clock, Heart, MessageSquare, Share2, Sparkles, Tag, ThumbsUp } from 'lucide-react';
import { Article } from '../types';
import { mockArticles, authorInfo } from '../mockData';

interface ArticleDetailProps {
  articleId: string;
  onPageChange: (page: string) => void;
  onSelectArticle: (articleId: string) => void;
  onShowToast: (message: string) => void;
}

export default function ArticleDetail({ articleId, onPageChange, onSelectArticle, onShowToast }: ArticleDetailProps) {
  // Find current active article
  const article = mockArticles.find((a) => a.id === articleId) || mockArticles[0];

  // Likes and visual reactions
  const [likes, setLikes] = useState(42);
  const [hasLiked, setHasLiked] = useState(false);

  // Get related articles
  const relatedArticles = mockArticles.filter((a) => a.id !== article.id).slice(0, 3);

  const handleLike = () => {
    if (hasLiked) {
      setLikes(likes - 1);
      setHasLiked(false);
    } else {
      setLikes(likes + 1);
      setHasLiked(true);
      onShowToast("Obrigado pelo seu incentivo! Este artigo foi marcado como útil.");
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      onShowToast("Ligação do artigo copiada para partilha!");
    } else {
      onShowToast(`A partilhar artigo: ${article.title}`);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 space-y-10 dark:bg-slate-950 transition-colors duration-300 text-left">
      
      {/* Back Button */}
      <button
        onClick={() => onPageChange('blog')}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-300 transition-colors cursor-pointer group"
        id="article-detail-back-btn"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Voltar aos Artigos
      </button>

      {/* Article Header block */}
      <header className="space-y-4">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/30 px-3 py-1 text-xs font-bold tracking-widest text-blue-600 dark:text-sky-300 uppercase">
          {article.category}
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
          {article.title}
        </h1>
        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-sans italic">
          {article.subtitle}
        </p>
      </header>

      {/* Meta bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-4.5 border-y border-slate-100 dark:border-slate-900 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-blue-500" />
            <span>{article.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-blue-500" />
            <span>Tempo de leitura: {article.readTime}</span>
          </div>
        </div>
        <div className="text-slate-400 dark:text-slate-500">
          Escrito por: <strong>{article.author}</strong>
        </div>
      </div>

      {/* Massive featured cover image */}
      <div className="relative overflow-hidden rounded-3xl aspect-[16/9] shadow-md border border-slate-100 dark:border-slate-900">
        <img
          src={article.thumbnail}
          alt={article.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Article Body Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Lefthand side panel: Social feedback & reactions */}
        <div className="lg:col-span-1 lg:sticky lg:top-28 flex lg:flex-col items-center justify-center gap-4.5 py-4 border-b lg:border-none border-slate-100 text-slate-400">
          <button
            onClick={handleLike}
            className={`flex flex-col items-center gap-1 h-12 w-12 rounded-full border justify-center transition-all cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/40 ${
              hasLiked ? 'text-red-500 border-red-100 bg-red-50/50' : 'border-slate-200/80'
            }`}
            title="Achei edificante"
            id="article-like-btn"
          >
            <Heart className={`h-5 w-5 ${hasLiked ? 'fill-red-500 text-red-500' : ''}`} />
            <span className="text-[10px] font-mono font-bold leading-none">{likes}</span>
          </button>

          <button
            onClick={handleShare}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200/80 text-slate-400 hover:text-blue-600 dark:hover:bg-slate-900 transition-colors cursor-pointer"
            title="Partilhar com o próximo"
            id="article-share-btn"
          >
            <Share2 className="h-5 w-5" />
          </button>
        </div>

        {/* Core content body columns */}
        <div className="lg:col-span-11 space-y-8">
          
          {/* Main paragraphs */}
          <div className="font-serif leading-8 text-slate-800 text-base md:text-lg dark:text-slate-200 space-y-6">
            {article.content.map((para, idx) => (
              <p key={idx} className="indent-4 leading-relaxed tracking-wide">
                {para}
              </p>
            ))}
          </div>

          {/* Featured theological Verse card */}
          {article.featuredVerse && (
            <div className="rounded-2xl border border-blue-50 bg-blue-50/20 p-6 md:p-8 dark:border-blue-950/40 dark:bg-blue-950/10 space-y-3">
              <span className="font-mono text-[10px] uppercase font-bold text-blue-600 dark:text-sky-400 tracking-widest block">
                VERSÍCULO EM DESTAQUE — {article.featuredVerse.reference}
              </span>
              <p className="font-serif italic text-base md:text-lg text-slate-800 dark:text-sky-100 leading-relaxed font-semibold">
                “{article.featuredVerse.text}”
              </p>
            </div>
          )}

          {/* Tags Footer Section */}
          <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-slate-100 dark:border-slate-905">
            <span className="text-xs text-slate-400 mr-2">Assuntos relacionados:</span>
            {article.tags.map((tag, idx) => (
              <span key={idx} className="text-xs bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 px-3 py-1 rounded-lg">
                #{tag}
              </span>
            ))}
          </div>

        </div>

      </div>

      {/* Related articles carousel/grid down bottom */}
      <section className="pt-16 border-t border-slate-100 dark:border-slate-900 space-y-8">
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Leia Também Outros Artigos Relacionados
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedArticles.map((rel) => (
            <div
              key={rel.id}
              onClick={() => {
                onSelectArticle(rel.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group cursor-pointer space-y-3 bg-white border border-slate-50 dark:border-slate-900 dark:bg-slate-900/10 rounded-2xl p-4 hover:shadow-sm transition-all"
              id={`rel-article-card-${rel.id}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                <img
                  src={rel.thumbnail}
                  alt={rel.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover group-hover:scale-103 transition-transform"
                />
              </div>
              <div className="space-y-1.5 text-left">
                <span className="text-[10px] text-blue-600 dark:text-sky-400 font-bold uppercase tracking-widest leading-none block">
                  {rel.category}
                </span>
                <h4 className="font-serif text-sm font-bold text-slate-800 dark:text-slate-200 line-clamp-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                  {rel.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
