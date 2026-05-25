import React, { useState } from 'react';
import { BookOpen, Download, Search, Sparkles, Star, Tag } from 'lucide-react';
import { mockBooks } from '../mockData';
import { Book } from '../types';

interface BooksProps {
  onSelectBook: (bookId: string) => void;
  onPageChange: (page: string) => void;
  onShowToast: (message: string) => void;
}

export default function Books({ onSelectBook, onPageChange, onShowToast }: BooksProps) {
  const [filter, setFilter] = useState<'todos' | 'gratuito' | 'novo' | 'brevemente'>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtering books
  const filteredBooks = mockBooks.filter((book) => {
    // Math status
    const matchesFilter = filter === 'todos' || book.status === filter;
    // Match search
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          book.subtitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          book.categories.some(cat => cat.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesFilter && matchesSearch;
  });

  const handleBookClick = (bookId: string) => {
    onSelectBook(bookId);
    onPageChange('book-detail');
  };

  const handleDownload = (bookTitle: string, status: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (status === 'brevemente') {
      onShowToast("Este livro ainda está em fase de redação e oração. Receberá o aviso assim que estiver disponível!");
    } else {
      onShowToast(`A descarregar o PDF do livro "${bookTitle}" gratuitamente...`);
    }
  };

  return (
    <div className="space-y-12 pb-20 dark:bg-slate-950 transition-colors duration-300">
      
      {/* Page Title Header */}
      <section className="bg-slate-50 py-16 text-center dark:bg-slate-900/10">
        <div className="mx-auto max-w-3xl px-6 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
            BIBLIOTECA SANTA DE LETRAS
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Livros Cristãos & Ensaio Teológicos
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            Disponibilizamos obras independentes de Fernando Cussetukula prontas para leitura digital, download gratuito ou reserva de novos lançamentos em breve.
          </p>
        </div>
      </section>

      {/* Library tools and Filters */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center bg-white dark:bg-slate-900/40 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
          
          {/* Filters chips */}
          <div className="flex flex-wrap gap-2.5">
            {[
              { id: 'todos', label: 'Todos os Livros' },
              { id: 'gratuito', label: 'Gratuitos' },
              { id: 'novo', label: 'Novos' },
              { id: 'brevemente', label: 'Futuros Lançamentos' }
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id as any)}
                className={`px-4.5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
                  filter === btn.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Quick Search inside books */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Pesquisar por título ou categoria..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-xs outline-none focus:bg-white focus:border-blue-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-950 transition-colors"
            />
          </div>

        </div>
      </section>

      {/* Library Grid books */}
      <section className="mx-auto max-w-7xl px-6">
        {filteredBooks.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/20 rounded-2xl">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Não foi encontrado nenhum livro correspondente à pesquisa.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredBooks.map((book) => {
              const isComingSoon = book.status === 'brevemente';
              return (
                <div
                  key={book.id}
                  onClick={() => handleBookClick(book.id)}
                  className="group relative flex flex-col bg-white overflow-hidden rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 dark:border-slate-900 dark:bg-slate-900/30 cursor-pointer text-left"
                  id={`books-grid-card-${book.id}`}
                >
                  
                  {/* Status Badge */}
                  <span className={`absolute top-4 right-4 z-10 rounded-full px-31 py-1 text-[10px] font-bold tracking-widest text-white uppercase shadow-sm ${
                    book.status === 'brevemente' 
                      ? 'bg-amber-600' 
                      : book.status === 'novo' 
                      ? 'bg-blue-600' 
                      : 'bg-emerald-600'
                  }`}>
                    {book.statusLabel}
                  </span>

                  {/* Thumbnail Cover inside card container */}
                  <div className="relative bg-slate-50 overflow-hidden aspect-[4/5] dark:bg-slate-900">
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-102"
                    />
                    
                    {/* Hover detail overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6">
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-sky-400">
                          {book.categories.join(' • ')}
                        </span>
                        <h4 className="font-serif text-lg font-bold text-white leading-tight">
                          {book.title}
                        </h4>
                        <p className="text-slate-300 text-xs line-clamp-2">
                          {book.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Text details in the body */}
                  <div className="p-6 space-y-4 flex flex-1 flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1 text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                        <Tag className="h-3.5 w-3.5 text-blue-500" />
                        <span>{book.categories.slice(0, 2).join(', ')}</span>
                      </div>
                      
                      <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors leading-snug line-clamp-1">
                        {book.title}
                      </h3>
                      
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {book.description}
                      </p>
                    </div>

                    {/* Stats feedback inside card */}
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 dark:text-slate-500 pt-3 border-t border-slate-50 dark:border-slate-850">
                      <span>{book.pagesCount} Páginas</span>
                      {!isComingSoon && (
                        <div className="flex items-center gap-2">
                          <span className="text-amber-500">⭐ {book.rating || '4.9'}</span>
                          <span>•</span>
                          <span>📥 {book.downloadCount}</span>
                        </div>
                      )}
                    </div>

                    {/* Buttons overlay */}
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => handleBookClick(book.id)}
                        className="w-full text-center rounded-xl bg-slate-100 hover:bg-slate-200 py-3 text-xs font-bold tracking-wider text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 transition-colors"
                        id={`books-view-btn-${book.id}`}
                      >
                        LER ONLINE
                      </button>
                      
                      <button
                        onClick={(e) => handleDownload(book.title, book.status, e)}
                        className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl py-3 text-xs font-bold tracking-wider text-white transition-colors ${
                          isComingSoon 
                            ? 'bg-amber-600 hover:bg-amber-700' 
                            : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                        id={`books-download-btn-${book.id}`}
                      >
                        <Download className="h-3.5 w-3.5" />
                        {isComingSoon ? "RESERVAR" : "BAIXAR"}
                      </button>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Inspirational Bottom Banner */}
      <section className="mx-auto max-w-4xl px-6">
        <div className="rounded-3xl bg-blue-50/40 p-10 text-center dark:bg-blue-950/10 space-y-4">
          <BookOpen className="h-8 w-8 text-blue-600 mx-auto" />
          <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-white">Deseja disponibilizar as nossas obras físicas na sua livraria cristã?</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
            Todas as nossas obras literárias digitais são gratuitas. Caso deseje encomendar lotes impressos ou agendar conferências exclusivas de distribuição literária, envie uma nota de contacto à nossa equipa comercial.
          </p>
          <button 
            onClick={() => onPageChange('contact')}
            className="rounded-xl bg-blue-600 text-white px-6 py-2.5 text-xs font-bold tracking-wider hover:bg-blue-700 transition"
            id="books-footer-contact"
          >
            FALAR COM FERNANDO
          </button>
        </div>
      </section>

    </div>
  );
}
