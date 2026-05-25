import { useState } from 'react';
import { BookOpen, Menu, X, Sun, Moon, Sparkles, ShieldCheck } from 'lucide-react';
import { PageType } from '../types';

interface NavbarProps {
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Navbar({ currentPage, onPageChange, darkMode, onToggleDarkMode }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: PageType; icon?: any }[] = [
    { label: 'Início', page: 'home' },
    { label: 'Sobre Mim', page: 'about' },
    { label: 'Livros', page: 'books' },
    { label: 'Artigos', page: 'blog' },
    { label: 'Contacto', page: 'contact' },
    { label: 'Painel Admin', page: 'admin', icon: ShieldCheck }
  ];

  const handleNavigate = (page: PageType) => {
    onPageChange(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-blue-100/40 bg-white/80 backdrop-blur-md dark:border-blue-950/40 dark:bg-slate-950/80 transition-colors duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        
        {/* Logo and Branding */}
        <button 
          onClick={() => handleNavigate('home')}
          className="flex items-center gap-3 cursor-pointer text-left focus:outline-none group"
          id="nav-logo-btn"
        >
          <div className="rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 p-2.5 text-white shadow-md shadow-blue-500/10 dark:shadow-blue-500/5 group-hover:scale-105 transition-all duration-300">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold tracking-wider text-slate-900 dark:text-white transition-colors">
              ALTAR DE LETRAS
            </h1>
            <p className="text-[10px] font-medium tracking-widest text-blue-600 dark:text-sky-400">
              FERNANDO CUSSETUKULA
            </p>
          </div>
        </button>

        {/* Desktop Navigation Link Menu */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = currentPage === item.page || 
              (item.page === 'books' && currentPage === 'book-detail') ||
              (item.page === 'blog' && currentPage === 'article-detail');
            return (
              <button
                key={item.page}
                id={`nav-${item.page}`}
                onClick={() => handleNavigate(item.page)}
                className={`relative flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'text-blue-600 dark:text-sky-400 bg-blue-50/50 dark:bg-blue-950/30' 
                    : 'text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-sky-400 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                }`}
              >
                {item.icon && <item.icon className="h-4 w-4 text-blue-500 dark:text-sky-400" />}
                {item.label}
                {isActive && (
                  <span className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-blue-600 dark:bg-sky-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right side controls: Dark Mode & Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onToggleDarkMode}
            className="rounded-full p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900 cursor-pointer transition-colors"
            title={darkMode ? "Ativar Modo Claro" : "Ativar Modo Escuro"}
            id="desktop-dark-mode-btn"
          >
            {darkMode ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5 text-blue-600" />}
          </button>
          
          <button
            onClick={() => handleNavigate('books')}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold tracking-wider text-white shadow-lg shadow-blue-500/10 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 transition-all duration-300 hover:-translate-y-0.5"
            id="nav-quick-read"
          >
            <Sparkles className="h-3.5 w-3.5" />
            LER LIVRO GRÁTIS
          </button>
        </div>

        {/* Mobile menu toggle controls */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={onToggleDarkMode}
            className="rounded-full p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer"
            id="mobile-dark-mode-btn"
          >
            {darkMode ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5 text-blue-600" />}
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-xl bg-slate-100 p-2.5 text-slate-700 dark:bg-slate-900 dark:text-slate-300"
            id="mobile-menu-burger-btn"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full border-b border-blue-100 bg-white/95 px-6 py-6 shadow-xl dark:border-blue-950 dark:bg-slate-950/95 md:hidden animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.page || 
                (item.page === 'books' && currentPage === 'book-detail') ||
                (item.page === 'blog' && currentPage === 'article-detail');
              return (
                <button
                  key={item.page}
                  id={`mobile-nav-${item.page}`}
                  onClick={() => handleNavigate(item.page)}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900'
                  }`}
                >
                  {item.icon && <item.icon className="h-4 w-4" />}
                  {item.label}
                </button>
              );
            })}
            
            <button
              onClick={() => handleNavigate('books')}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-xs font-bold tracking-widest text-white shadow-lg"
              id="mobile-nav-free-book"
            >
              <Sparkles className="h-4 w-4" />
              LER LIVRO GRATUITAMENTE
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
