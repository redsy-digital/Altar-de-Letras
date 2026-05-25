import { useState, useEffect } from 'react';
import { Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Books from './pages/Books';
import BookDetail from './pages/BookDetail';
import Articles from './pages/Articles';
import ArticleDetail from './pages/ArticleDetail';
import Contact from './pages/Contact';
import AdminPanel from './components/AdminPanel';
import { PageType } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedBookId, setSelectedBookId] = useState<string>('altar-de-letras-livro');
  const [selectedArticleId, setSelectedArticleId] = useState<string>('art-1');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  
  // Custom non-invasive Action feedback toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Simulated premium route transition loader state
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  // Synced document level dark class styling
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle auto-scrolling to top on navigating
  const handlePageChange = (page: string) => {
    setIsTransitioning(true);
    
    // Simulate premium visual loading state for 350ms to yield clean startup page transitions
    setTimeout(() => {
      setCurrentPage(page as PageType);
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 350);
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
  };

  // Close toast automatically
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const renderActivePage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            onPageChange={handlePageChange} 
            onSelectBook={setSelectedBookId}
            onSelectArticle={setSelectedArticleId}
            onShowToast={triggerToast}
          />
        );
      case 'about':
        return <About />;
      case 'books':
        return (
          <Books 
            onSelectBook={setSelectedBookId} 
            onPageChange={handlePageChange}
            onShowToast={triggerToast}
          />
        );
      case 'book-detail':
        return (
          <BookDetail 
            bookId={selectedBookId} 
            onPageChange={handlePageChange} 
            onShowToast={triggerToast}
          />
        );
      case 'blog':
        return (
          <Articles 
            onSelectArticle={setSelectedArticleId} 
            onPageChange={handlePageChange}
          />
        );
      case 'article-detail':
        return (
          <ArticleDetail 
            articleId={selectedArticleId} 
            onPageChange={handlePageChange}
            onSelectArticle={setSelectedArticleId}
            onShowToast={triggerToast}
          />
        );
      case 'contact':
        return <Contact onShowToast={triggerToast} />;
      case 'admin':
        return <AdminPanel onShowToast={triggerToast} />;
      default:
        return (
          <Home 
            onPageChange={handlePageChange} 
            onSelectBook={setSelectedBookId}
            onSelectArticle={setSelectedArticleId}
            onShowToast={triggerToast}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      
      {/* Top thin simulated loading bar */}
      {isTransitioning && (
        <div className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-500 z-50 animate-pulse" />
      )}

      {/* Header and menu Navigation */}
      <Navbar 
        currentPage={currentPage} 
        onPageChange={handlePageChange} 
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />

      {/* Main dynamic view viewport */}
      <main className="flex-1 relative min-h-[500px]">
        {isTransitioning ? (
          <div className="absolute inset-0 bg-white/60 dark:bg-slate-950/60 backdrop-blur-sm flex items-center justify-center z-40">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-10 w-10 animate-spin text-blue-600 dark:text-sky-400" />
              <p className="text-xs font-bold tracking-widest text-slate-500 uppercase">A alimentar o Altar...</p>
            </div>
          </div>
        ) : null}
        
        {renderActivePage()}
      </main>

      {/* Footer across all pages except direct full screen views */}
      <Footer onPageChange={handlePageChange} />

      {/* Modern sliding Bottom-Right Toast Notifications block */}
      {toastMessage && (
        <div 
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-5 py-4 rounded-xl shadow-2xl border border-slate-800 dark:border-slate-100 animate-in slide-in-from-bottom-5 fade-in duration-300 max-w-sm text-left align-middle"
          id="global-feedback-toast"
        >
          <div className="rounded-lg bg-blue-500/10 dark:bg-blue-600/10 p-1.5 shrink-0">
            <CheckCircle2 className="h-5 w-5 text-blue-500 dark:text-blue-600" />
          </div>
          <p className="text-xs font-bold tracking-wide leading-relaxed">
            {toastMessage}
          </p>
        </div>
      )}

    </div>
  );
}
