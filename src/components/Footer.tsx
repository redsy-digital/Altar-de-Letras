import { BookOpen, Instagram, Youtube, Facebook, Mail, ArrowUp } from 'lucide-react';
import { PageType } from '../types';

interface FooterProps {
  onPageChange: (page: PageType) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-50 dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-900 transition-colors duration-300">
      
      {/* Scroll to Top button */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <button
          onClick={scrollToTop}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all duration-300 hover:scale-110 cursor-pointer"
          title="Voltar ao início"
          id="scroll-top-btn"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          
          {/* Logo column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-600 p-2 text-white">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="font-serif text-lg font-bold tracking-wider text-slate-900 dark:text-white">
                ALTAR DE LETRAS
              </h2>
            </div>
            <p className="text-sm italic text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              “Escrevendo na terra as verdades eternas que habitam nos céus. Palavras que conectam almas e restauram corações aos pés da cruz.”
            </p>
            <div className="flex items-center gap-3.5 pt-2">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-white dark:bg-slate-900 text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 hover:shadow-sm border border-slate-200/50 dark:border-slate-800 transition-all">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-white dark:bg-slate-900 text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 hover:shadow-sm border border-slate-200/50 dark:border-slate-800 transition-all">
                <Youtube className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-white dark:bg-slate-900 text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 hover:shadow-sm border border-slate-200/50 dark:border-slate-800 transition-all">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-white dark:bg-slate-900 text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 hover:shadow-sm border border-slate-200/50 dark:border-slate-800 transition-all">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Menu */}
          <div>
            <h3 className="font-semibold text-xs tracking-wider uppercase text-slate-900 dark:text-white mb-5">
              Navegação
            </h3>
            <ul className="space-y-3.5 text-sm font-medium">
              {[
                { label: 'Início', page: 'home' },
                { label: 'Sobre o Autor', page: 'about' },
                { label: 'Biblioteca de Livros', page: 'books' },
                { label: 'Artigos & Devocionais', page: 'blog' },
                { label: 'Contacto Direto', page: 'contact' }
              ].map((item) => (
                <li key={item.page}>
                  <button
                    onClick={() => onPageChange(item.page as PageType)}
                    className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 text-left transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories / Intentions */}
          <div>
            <h3 className="font-semibold text-xs tracking-wider uppercase text-slate-900 dark:text-white mb-5">
              Categorias Literárias
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-500 dark:text-slate-400">
              <li>
                <button onClick={() => onPageChange('blog')} className="hover:text-blue-600 dark:hover:text-sky-400 text-left">
                  Devocionais Diários
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('blog')} className="hover:text-blue-600 dark:hover:text-sky-400 text-left">
                  Estudos Teológicos
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('blog')} className="hover:text-blue-600 dark:hover:text-sky-400 text-left">
                  Reflexões Cristãs
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('books')} className="hover:text-blue-600 dark:hover:text-sky-400 text-left">
                  Livros Digitais (Ebooks)
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Horizontal Divider */}
        <div className="h-px bg-slate-200/60 dark:bg-slate-900 my-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-slate-500">
          <p>© 2026 Altar de Letras. Escrito de forma independente por Fernando Cussetukula. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:underline hover:text-blue-600">Políticas de Privacidade</a>
            <a href="#" className="hover:underline hover:text-blue-600">Termos de Uso</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
