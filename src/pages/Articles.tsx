import { useState } from 'react';
import { ArrowRight, BookOpen, Search, Sparkles, Tag } from 'lucide-react';
import { mockArticles } from '../mockData';
import { Article } from '../types';

interface ArticlesProps {
  onSelectArticle: (articleId: string) => void;
  onPageChange: (page: string) => void;
}

export default function Articles({ onSelectArticle, onPageChange }: ArticlesProps) {
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'todos', label: 'Todos os Artigos' },
    { id: 'Devocional', label: 'Devocionais' },
    { id: 'Estudo Bíblico', label: 'Estudos Bíblicos' },
    { id: 'Reflexão', label: 'Reflexões' },
    { id: 'Fé & Prática', label: 'Fé & Prática' },
    { id: 'Vida Cristã', label: 'Vida Cristã' }
  ];

  // Filtering articles based on category and search query
  const filteredArticles = mockArticles.filter((art) => {
    const matchesCategory = activeCategory === 'todos' || art.category === activeCategory;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          art.subtitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          art.content.some(p => p.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const handleArticleClick = (articleId: string) => {
    onSelectArticle(articleId);
    onPageChange('article-detail');
  };

  return (
    <div className="space-y-12 pb-20 dark:bg-slate-950 transition-colors duration-300">
      
      {/* Page header banner block */}
      <section className="bg-slate-50 py-16 text-center dark:bg-slate-900/10">
        <div className="mx-auto max-w-3xl px-6 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
            PASTAGEM ESPIRITUAL SEMANAL
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Artigos, Estudos & Meditações
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            Nutre a tua mente com a sã doutrina cristã e acenda o coração no fogo da oração. Novas reflexões teológicas todas as semanas.
          </p>
        </div>
      </section>

      {/* Toolbar switcher */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center bg-white dark:bg-slate-900/30 p-5 rounded-2xl border border-slate-100 dark:border-slate-900">
          
          {/* Categories Tab Lists */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-105 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Inline search box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Pesquisar artigos por texto ou tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-xs outline-none focus:bg-white focus:border-blue-500 dark:border-slate-850 dark:bg-slate-900 dark:text-slate-100 transition-colors"
            />
          </div>

        </div>
      </section>

      {/* Main articles listing grid */}
      <section className="mx-auto max-w-7xl px-6">
        {filteredArticles.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/10 rounded-2xl">
            <p className="text-slate-500 text-sm font-medium">Nenhum artigo espiritual corresponde aos termos de pesquisa.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => handleArticleClick(article.id)}
                className="group flex flex-col bg-white overflow-hidden rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 dark:border-slate-900 dark:bg-slate-900/20 cursor-pointer text-left"
                id={`article-card-${article.id}`}
              >
                
                {/* Thumbnail image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={article.thumbnail}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                  <span className="absolute top-4 left-4 rounded-lg bg-blue-600 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase shadow-sm">
                    {article.category}
                  </span>
                </div>

                {/* Body details text */}
                <div className="flex flex-1 flex-col p-6 space-y-4 justify-between">
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500 font-mono font-bold uppercase">
                      <span>{article.date}</span>
                      <span>•</span>
                      <span>{article.readTime} Leitura</span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  {/* Footer tags and link indicators */}
                  <div className="space-y-3.5">
                    
                    {/* Tags preview */}
                    <div className="flex flex-wrap gap-1">
                      {article.tags.slice(0, 3).map((tag, idx) => (
                        <span key={idx} className="text-[9px] bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-500 px-2 py-0.5 rounded font-medium">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-400 dark:text-slate-500 font-mono">Por {article.author}</span>
                      <span className="text-blue-600 dark:text-sky-400 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                        Ler artigo <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>

                  </div>

                </div>

              </article>
            ))}
          </div>
        )}
      </section>

      {/* Visual Pagination mock block */}
      <section className="mx-auto max-w-7xl px-6 py-6 flex justify-center">
        <div className="flex gap-1.5 items-center bg-slate-50 dark:bg-slate-900/30 p-1.5 rounded-xl border border-slate-100 dark:border-slate-900">
          <button className="h-9 w-9 text-slate-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40" disabled>«</button>
          <button className="h-9 w-9 bg-blue-600 text-white rounded-lg text-xs font-bold">1</button>
          <button className="h-9 w-9 text-slate-600 dark:text-slate-300 rounded-lg text-xs hover:bg-slate-200 dark:hover:bg-slate-800 font-bold">2</button>
          <button className="h-9 w-9 text-slate-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">»</button>
        </div>
      </section>

    </div>
  );
}
