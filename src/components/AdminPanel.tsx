import React, { useState } from 'react';
import { 
  BarChart3, BookOpen, ChevronRight, Download, Edit, 
  FileText, Globe, LayoutDashboard, MessageSquare, Plus, Save, Settings, 
  Trash2, UploadCloud, Users, Mail, Sparkles, AlertCircle, Bell 
} from 'lucide-react';
import { AdminSectionType, Book, Article } from '../types';
import { mockBooks, mockArticles } from '../mockData';

interface AdminPanelProps {
  onShowToast: (message: string) => void;
}

export default function AdminPanel({ onShowToast }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<AdminSectionType>('dashboard');
  
  // Custom states to handle mock item lists so edits can be interactive
  const [booksList, setBooksList] = useState<Book[]>(mockBooks);
  const [articlesList, setArticlesList] = useState<Article[]>(mockArticles);
  
  // Modal controllers for additions
  const [isAddingBook, setIsAddingBook] = useState(false);
  const [isAddingArticle, setIsAddingArticle] = useState(false);

  // Form Fields
  const [newBook, setNewBook] = useState({
    title: '',
    subtitle: '',
    status: 'gratuito' as 'gratuito' | 'brevemente' | 'novo',
    categories: '',
    description: '',
    pagesCount: 120
  });

  const [newArticle, setNewArticle] = useState({
    title: '',
    category: 'Reflexão' as any,
    tags: '',
    excerpt: '',
    content: ''
  });

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'books', label: 'Gerir Livros', icon: BookOpen },
    { id: 'articles', label: 'Gerir Artigos', icon: FileText },
    { id: 'uploads', label: 'Uploads', icon: UploadCloud },
    { id: 'stats', label: 'Estatísticas', icon: BarChart3 },
    { id: 'comments', label: 'Comentários', icon: MessageSquare },
    { id: 'newsletter', label: 'Newsletter', icon: Mail },
    { id: 'settings', label: 'Configurações', icon: Settings }
  ];

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBook.title) return;

    const added: Book = {
      id: `book-${Date.now()}`,
      title: newBook.title,
      subtitle: newBook.subtitle,
      description: newBook.description,
      longDescription: newBook.description,
      coverImage: "https://picsum.photos/seed/addedbook/400/600",
      status: newBook.status,
      statusLabel: newBook.status === 'gratuito' ? 'Livro Gratuito' : newBook.status === 'novo' ? 'Lançamento' : 'Em breve',
      categories: newBook.categories.split(',').map(c => c.trim()),
      chapters: [{ number: 1, title: 'Introdução Teológica', pages: 12 }],
      excerpt: 'Trecho inicial do novo livro salvaguardado no painel...',
      pubDate: 'Maio de 2026',
      readTime: '1h 30m',
      pdfUrl: '#',
      downloadCount: 0,
      rating: 5,
      reviews: [],
      pagesCount: Number(newBook.pagesCount)
    };

    setBooksList([added, ...booksList]);
    setIsAddingBook(false);
    setNewBook({ title: '', subtitle: '', status: 'gratuito', categories: '', description: '', pagesCount: 120 });
    onShowToast(`Sucesso! O livro "${added.title}" foi registado visualmente na biblioteca.`);
  };

  const handleDeleteBook = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBooksList(booksList.filter(b => b.id !== id));
    onShowToast("Livro excluído com sucesso (simulado).");
  };

  const handleAddArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArticle.title) return;

    const added: Article = {
      id: `art-${Date.now()}`,
      title: newArticle.title,
      subtitle: newArticle.excerpt,
      excerpt: newArticle.excerpt,
      content: [newArticle.content || "Parágrafo do post criado no painel administrativo de teste."],
      category: newArticle.category,
      date: 'Maio, 2026',
      readTime: '5 min',
      author: 'Fernando Cussetukula',
      thumbnail: 'https://picsum.photos/seed/blognew/800/500',
      tags: newArticle.tags.split(',').map(t => t.trim())
    };

    setArticlesList([added, ...articlesList]);
    setIsAddingArticle(false);
    setNewArticle({ title: '', category: 'Reflexão', tags: '', excerpt: '', content: '' });
    onShowToast(`Sucesso! O artigo "${added.title}" foi publicado visualmente.`);
  };

  const handleDeleteArticle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setArticlesList(articlesList.filter(a => a.id !== id));
    onShowToast("Artigo removido com sucesso (simulado).");
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 transition-colors duration-300 dark:bg-slate-950">
      
      {/* Simulation Banner header */}
      <div className="rounded-2xl bg-amber-50 border border-amber-200/60 p-4.5 text-xs text-amber-800 dark:bg-amber-950/20 dark:border-amber-900/40 dark:text-amber-300 flex items-start gap-3.5 mb-8 text-left">
        <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 animate-pulse" />
        <div>
          <span className="font-extrabold">EMULAÇÃO VISUAL DE ADMINISTRAÇÃO: </span>
          Este painel representa visualmente a interface de edição privada de Fernando Cussetukula. Qualquer livro ou artigo criado, ou alteração realizada nas configurações, será guardada de forma temporária nesta sessão e nenhum dado real de base de dados externa é afetado, seguindo as diretrizes de ausência de backend do projeto.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Admin Menu Sidebar */}
        <aside className="lg:col-span-3 bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden text-left">
          <div className="p-5 border-b border-slate-50 dark:border-slate-850">
            <h3 className="font-serif font-extrabold text-sm text-slate-800 dark:text-white uppercase tracking-widest">Painel de Controlo</h3>
            <p className="text-[10px] text-slate-400 font-medium">Gestão Administrativa do Site</p>
          </div>
          <nav className="p-2.5 space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as any);
                    setIsAddingBook(false);
                    setIsAddingArticle(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold tracking-wide rounded-xl transition-all cursor-pointer ${
                    activeTab === item.id
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50 dark:text-slate-350 dark:hover:text-sky-300 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Side Main details panels */}
        <main className="lg:col-span-9 bg-white border border-slate-100 dark:border-slate-900 dark:bg-slate-900/20 p-6 md:p-8 rounded-2xl min-h-[460px] text-left">
          
          {/* ==================== 1. DASHBOARD OVERVIEW ==================== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="flex justify-between items-baseline border-b border-slate-50 dark:border-slate-850 pb-4">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Resumo Teológico Analítico</h2>
                  <p className="text-xs text-slate-400">Dados demográficos de leitura e progresso de downloads da plataforma.</p>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest font-mono text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded">
                  🟢 Sistema Online
                </span>
              </div>

              {/* Grid performance cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Leitores Mensais', val: '15.245', pct: '+14%', col: 'text-emerald-500' },
                  { label: 'Total Downloads', val: '5.566', pct: '+28%', col: 'text-blue-500' },
                  { label: 'Novos Assinantes', val: '439', pct: '+8%', col: 'text-sky-500' },
                  { label: 'Fidelização Diária', val: '58.4%', pct: '+2%', col: 'text-purple-500' }
                ].map((stat, i) => (
                  <div key={i} className="bg-slate-50 dark:bg-slate-900/60 p-4.5 rounded-xl border border-slate-100 dark:border-slate-850">
                    <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">{stat.label}</p>
                    <div className="flex items-baseline justify-between mt-2.5">
                      <p className="font-serif text-xl md:text-2xl font-extrabold text-slate-900 dark:text-slate-100">{stat.val}</p>
                      <span className={`text-[10px] font-bold font-mono ${stat.col}`}>{stat.pct}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Graphic metrics simulation */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Fluxo de Leitura Trimestral (Simulação)</h3>
                
                {/* Simulated CSS bars chart */}
                <div className="space-y-3.5 bg-slate-50 dark:bg-slate-900/40 p-5 rounded-2xl border border-slate-100 dark:border-slate-850/60 font-mono text-xs">
                  {[
                    { month: 'Março', count: '4.500 leitores', fill: 'w-[45%]' },
                    { month: 'Abril', count: '8.400 leitores', fill: 'w-[84%]' },
                    { month: 'Maio (Corrente)', count: '15.245 leitores', fill: 'w-full' }
                  ].map((row, i) => (
                    <div key={i} className="space-y-1.5 text-left">
                      <div className="flex justify-between items-center font-bold text-slate-600 dark:text-slate-350 text-[10px]">
                        <span>{row.month}</span>
                        <span>{row.count}</span>
                      </div>
                      <div className="h-3 w-full rounded-full bg-slate-205 dark:bg-slate-800 overflow-hidden">
                        <div className={`h-full bg-gradient-to-r from-blue-600 to-sky-400 rounded-full ${row.fill} transition-all duration-1000`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity table logs */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Histórico de Atividades do Site</h3>
                <div className="overflow-hidden rounded-xl border border-slate-100 dark:border-slate-850">
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs text-left">
                    {[
                      { user: 'Cláudia Mendonça', act: 'Feito download de ebook "Altar de Letras"', date: 'Há 5 min' },
                      { user: 'mateus.silva@outlook.com', act: 'Subscreveu a newsletter devocional', date: 'Há 22 min' },
                      { user: 'António Lucas', act: 'Enviou uma nota de contacto privado', date: 'Há 1h' },
                      { user: 'Juliana S.', act: 'Escreveu um testemunho em "Sussurros do Getsêmani"', date: 'Ontem' }
                    ].map((row, idx) => (
                      <div key={idx} className="flex justify-between items-center p-4 hover:bg-slate-50 dark:hover:bg-slate-900">
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-800 dark:text-slate-200">{row.user}</p>
                          <p className="text-slate-500">{row.act}</p>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">{row.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ==================== 2. MANAGE BOOKS (Gerir Livros) ==================== */}
          {activeTab === 'books' && !isAddingBook && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-50 dark:border-slate-850">
                <div>
                  <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">Gerenciar Biblioteca de Livros</h2>
                  <p className="text-xs text-slate-400">Publique novos arquivos PDF de apoio teológico e monitorize estatísticas.</p>
                </div>
                <button
                  onClick={() => setIsAddingBook(true)}
                  className="rounded-xl inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 text-xs font-bold tracking-wide transition-all cursor-pointer"
                  id="admin-add-book-trigger"
                >
                  <Plus className="h-4 w-4" />
                  Registar Novo Livro
                </button>
              </div>

              {/* Books list layout */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-650 font-medium">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 font-bold uppercase text-[10px] tracking-wider text-slate-400">
                      <th className="p-4 rounded-l-lg">Título do Livro</th>
                      <th className="p-4">Status / Categoria</th>
                      <th className="p-4">Total Downloads</th>
                      <th className="p-4 text-center rounded-r-lg">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {booksList.map((book) => (
                      <tr key={book.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900">
                        <td className="p-4 font-bold flex items-center gap-3">
                          <img
                            src={book.coverImage}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="h-10 w-7 rounded object-cover shadow-sm shrink-0"
                          />
                          <p className="text-slate-850 dark:text-slate-150 line-clamp-1">{book.title}</p>
                        </td>
                        <td className="p-4">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                            book.status === 'brevemente' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          }`}>
                            {book.statusLabel}
                          </span>
                        </td>
                        <td className="p-4 font-mono font-bold text-slate-500 dark:text-slate-400">
                          📥 {book.downloadCount}
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => {
                                onShowToast("Recurso de edição bloqueado nesta versão demonstrativa.");
                              }}
                              className="p-1 text-slate-405 hover:text-blue-650"
                              title="Editar"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={(e) => handleDeleteBook(book.id, e)}
                              className="p-1 text-slate-405 hover:text-red-650"
                              title="Excluir"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Form screen for Add Books */}
          {activeTab === 'books' && isAddingBook && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex justify-between items-center pb-4 border-b border-slate-50 dark:border-slate-850">
                <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white">Adicionar Novo Livro Cristão</h2>
                <button onClick={() => setIsAddingBook(false)} className="text-xs text-slate-400 hover:underline">Fechar Formulário</button>
              </div>

              <form onSubmit={handleAddBook} className="space-y-4 text-xs font-semibold">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400">Título Principal *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Teologia Prática da Gratidão"
                      value={newBook.title}
                      onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400">Subtítulo do livro</label>
                    <input
                      type="text"
                      placeholder="Ex: Como viver sob constante gratidão divina"
                      value={newBook.subtitle}
                      onChange={(e) => setNewBook({ ...newBook, subtitle: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400">Status Literário</label>
                    <select
                      value={newBook.status}
                      onChange={(e) => setNewBook({ ...newBook, status: e.target.value as any })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    >
                      <option value="gratuito">Presente / Gratuito</option>
                      <option value="novo">Novo Lançamento</option>
                      <option value="brevemente">Em Breve / Futuro</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400">Nº de Páginas Estimadas</label>
                    <input
                      type="number"
                      value={newBook.pagesCount}
                      onChange={(e) => setNewBook({ ...newBook, pagesCount: Number(e.target.value) })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-900"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400">Categorias (separadas por vírgula)</label>
                    <input
                      type="text"
                      placeholder="Ex: Vida Cristã, Doutrina"
                      value={newBook.categories}
                      onChange={(e) => setNewBook({ ...newBook, categories: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-900"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400">Sinopse da Obra</label>
                  <textarea
                    rows={4}
                    placeholder="Escreva um breve resumo contendo as reflexões e capítulos gerais da obra..."
                    value={newBook.description}
                    onChange={(e) => setNewBook({ ...newBook, description: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-900 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 py-3 text-xs font-bold tracking-widest text-white transition-colors cursor-pointer flex items-center justify-center gap-2"
                  id="admin-book-save-btn"
                >
                  <Save className="h-4 w-4" />
                  GRAVAR E LANÇAR EBOOK (SIMULADO)
                </button>
              </form>
            </div>
          )}

          {/* ==================== 3. MANAGE ARTICLES (Gerir Artigos) ==================== */}
          {activeTab === 'articles' && !isAddingArticle && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-50 dark:border-slate-850">
                <div>
                  <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">Gerenciar Artigos do Blog</h2>
                  <p className="text-xs text-slate-400">Escreva ensaios bíblicos profundos, edite rascunhos e controle datas.</p>
                </div>
                <button
                  onClick={() => setIsAddingArticle(true)}
                  className="rounded-xl inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 text-xs font-bold tracking-wide transition-all cursor-pointer"
                  id="admin-add-article-trigger"
                >
                  <Plus className="h-4 w-4" />
                  Escrever Novo Artigo
                </button>
              </div>

              {/* List articles */}
              <div className="divide-y divide-slate-150/60 dark:divide-slate-800">
                {articlesList.map((art) => (
                  <div key={art.id} className="flex justify-between items-center py-4 flex-wrap gap-4 text-xs">
                    <div className="text-left space-y-1">
                      <p className="font-bold text-slate-850 dark:text-slate-200">{art.title}</p>
                      <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono">
                        <span>Categoria: <strong>{art.category}</strong></span>
                        <span>•</span>
                        <span>{art.date}</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => onShowToast("Recurso de edição suspenso nesta emulação.")}
                        className="rounded-lg p-2 bg-slate-100 hover:bg-slate-200 text-slate-650 dark:bg-slate-800 dark:hover:bg-slate-705 dark:text-slate-300"
                      >
                        <Edit className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={(e) => handleDeleteArticle(art.id, e)}
                        className="rounded-lg p-2 bg-slate-100 hover:bg-red-50 text-slate-650 hover:text-red-650 dark:bg-slate-850 dark:hover:bg-red-950/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Form screen for Add Articles */}
          {activeTab === 'articles' && isAddingArticle && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex justify-between items-center pb-4 border-b border-slate-50 dark:border-slate-850">
                <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white">Criar Ensaio Espiritual do Blog</h2>
                <button onClick={() => setIsAddingArticle(false)} className="text-xs text-slate-400 hover:underline">Fechar Editor</button>
              </div>

              <form onSubmit={handleAddArticle} className="space-y-4 text-xs font-semibold">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400">Título do Post *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: A Doutrina Reformada da Eleição Divina"
                      value={newArticle.title}
                      onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-900"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400">Categoria Bíblica</label>
                    <select
                      value={newArticle.category}
                      onChange={(e) => setNewArticle({ ...newArticle, category: e.target.value as any })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs outline-none dark:border-slate-800 dark:bg-slate-900"
                    >
                      <option value="Devocional">Devocional Diária</option>
                      <option value="Estudo Bíblico">Estudo Bíblico Avançado</option>
                      <option value="Reflexão">Reflexão Prática</option>
                      <option value="Fé & Prática">Fé & Prática Ministerial</option>
                      <option value="Vida Cristã">Vida Cristã no Século XXI</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400">Resumo descritivo ou Slogan extra</label>
                  <input
                    type="text"
                    placeholder="Diga um resumo estimulante para os feeds e redes sociais..."
                    value={newArticle.excerpt}
                    onChange={(e) => setNewArticle({ ...newArticle, excerpt: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs outline-none focus:border-blue-500 dark:border-slate-800 dark:bg-slate-900"
                  />
                </div>

                {/* Simulated Editor toolbar */}
                <div className="space-y-1">
                  <label className="text-slate-400">Corpo do Artigo / Ensaio</label>
                  <div className="border border-slate-205 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-950">
                    <div className="bg-slate-100 p-2 border-b border-slate-205 dark:bg-slate-900 dark:border-slate-800 flex gap-2 text-[10px] font-bold text-slate-500">
                      <button type="button" className="px-2 py-1 rounded bg-white hover:bg-slate-50 shadow-sm border border-slate-200 dark:bg-slate-800 dark:border-none">B (Negrito)</button>
                      <button type="button" className="px-2 py-1 rounded bg-white hover:bg-slate-50 shadow-sm border border-slate-200 dark:bg-slate-800 dark:border-none">I (Itálico)</button>
                      <button type="button" className="px-2 py-1 rounded bg-white hover:bg-slate-50 shadow-sm border border-slate-200 dark:bg-slate-800 dark:border-none">Quote (Citação)</button>
                    </div>
                    <textarea
                      rows={8}
                      required
                      placeholder="Comece a registrar as suas revelações e ensinamentos inspiradoras do Espírito Santo..."
                      value={newArticle.content}
                      onChange={(e) => setNewArticle({ ...newArticle, content: e.target.value })}
                      className="w-full bg-transparent p-4 outline-none text-xs dark:text-slate-105 resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 py-3 text-xs font-bold tracking-widest text-white transition-colors cursor-pointer flex items-center justify-center gap-2"
                  id="admin-article-save-btn"
                >
                  <Save className="h-4 w-4" />
                  EMITIR E PUBLICAR ARTIGO (SIMULADO)
                </button>
              </form>
            </div>
          )}

          {/* ==================== 4. UPLOADS (Gerenciador de Mídia) ==================== */}
          {activeTab === 'uploads' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white border-b pb-4">Gerenciador de Uploads (Mídia)</h2>
              <div className="border-2 border-dashed border-slate-250 dark:border-slate-800 rounded-2xl p-10 flex flex-col items-center justify-center text-center space-y-3 cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-900/10">
                <UploadCloud className="h-10 w-10 text-blue-500" />
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Arraste capas de livros ou PDFs aqui</p>
                <p className="text-xs text-slate-400">Formatos aceites: PDF, EPUB, PNG, JPG (Máx. 50MB)</p>
                <span className="text-[10px] bg-blue-100 text-blue-705 font-bold px-3 py-1 rounded-lg">PROCURAR ARQUIVO NO PC</span>
              </div>
            </div>
          )}

          {/* ==================== 5. ANALYTICS (Estatísticas Avançadas) ==================== */}
          {activeTab === 'stats' && (
            <div className="space-y-6">
              <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white border-b pb-4">Estatísticas de Acesso Globais</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-medium">
                <div className="bg-slate-50 dark:bg-slate-900/40 p-5 rounded-xl border border-slate-100 dark:border-slate-850 space-y-3">
                  <h4 className="font-serif font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">Origem dos Visitantes por País</h4>
                  
                  {[
                    { country: 'Angola 🇦🇳', pct: '64%', bar: 'w-[64%]' },
                    { country: 'Portugal 🇵🇹', pct: '18%', bar: 'w-[18%]' },
                    { country: 'Brasil 🇧🇷', pct: '12%', bar: 'w-[12%]' },
                    { country: 'Moçambique 🇲🇿', pct: '6%', bar: 'w-[6%]' }
                  ].map((row, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between font-mono text-[10px]">
                        <span>{row.country}</span>
                        <span>{row.pct}</span>
                      </div>
                      <div className="h-2 w-full rounded bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div className={`h-full bg-blue-600 rounded ${row.bar}`} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/40 p-5 rounded-xl border border-slate-100 dark:border-slate-850 space-y-4">
                  <h4 className="font-serif font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">Downloads por Ebook</h4>
                  
                  <div className="space-y-3 text-[11px]">
                    <div className="flex justify-between">
                      <span className="font-bold">Sussurros do Getsêmani</span>
                      <span className="font-mono text-slate-500">4.321 downloads</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold">Altar de Letras</span>
                      <span className="font-mono text-slate-500">1.245 downloads</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold">O Evangelho Sóbrio</span>
                      <span className="font-mono text-slate-500">0 (Em breve)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 6. COMMENTS (Moderação de Testemunhos) ==================== */}
          {activeTab === 'comments' && (
            <div className="space-y-6">
              <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white border-b pb-4">Gerenciar Testemunhos e Comentários</h2>
              
              <div className="space-y-4">
                {[
                  { comment: "Excelente escrita! Me fez repensar minhas prioridades no centro das decisões diárias.", book: "Altar de Letras", date: "Ontem", author: "Mateus Ribeiro" },
                  { comment: "Este livro mudou radicalmente a forma como faço as minhas orações matinais.", book: "Altar de Letras", date: "Há 2 dias", author: "Cláudia Mendonça" },
                  { comment: "Uma teologia que equilibra coração e mente com exímia precisão.", book: "Sussurros do Getsêmani", date: "Há uma semana", author: "Pr. António Lucas" }
                ].map((row, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-100 dark:border-slate-850 text-xs text-left space-y-2">
                    <div className="flex justify-between text-slate-400">
                      <span>Autor: <strong className="text-slate-700 dark:text-slate-300">{row.author}</strong> no livro <em className="text-blue-600">{row.book}</em></span>
                      <span className="font-mono text-[10px]">{row.date}</span>
                    </div>
                    <p className="text-slate-650 dark:text-slate-300 leading-relaxed italic">“{row.comment}”</p>
                    
                    <div className="flex gap-2 pt-2 justify-end">
                      <button onClick={() => onShowToast("Testemunho chancelado como lido.")} className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-[10px] rounded font-bold">REPROVAR</button>
                      <button onClick={() => onShowToast("Testemunho aprovado com distinção.")} className="px-2.5 py-1 bg-blue-600 text-white hover:bg-blue-700 text-[10px] rounded font-bold">APROVAR</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== 7. NEWSLETTER LISTS ==================== */}
          {activeTab === 'newsletter' && (
            <div className="space-y-6">
              <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white border-b pb-4">Assinantes da Newsletter</h2>
              
              <div className="bg-slate-50 dark:bg-slate-900/20 p-4 rounded-xl text-center space-y-1">
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total de emails registados</p>
                <p className="font-serif text-3xl font-extrabold text-blue-600 dark:text-sky-400">1.289</p>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-100 dark:border-slate-850">
                <div className="p-4 bg-slate-50 dark:bg-slate-900/60 font-bold text-xs text-slate-400">Endereço de Correio Ativo</div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs text-left">
                  {['antonio.pastor@hotmail.com', 'claudiam_mendonca@gmail.com', 'mribeiro_teol@outlook.pt', 'juliana_silva99@yahoo.com'].map((em, i) => (
                    <div key={i} className="p-3.5 hover:bg-slate-50 dark:hover:bg-slate-900 font-medium text-slate-800 dark:text-slate-205 flex justify-between">
                      <span>{em}</span>
                      <span className="text-[10px] text-slate-400 font-mono">Maio, 2026</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================== 8. PRIVATE CONFIGS (Configurações) ==================== */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white border-b pb-4">Configurações Gerais do Website</h2>
              
              <div className="space-y-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-slate-400">Nome Oficial da Plataforma</label>
                  <input
                    type="text"
                    defaultValue="ALTAR DE LETRAS"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400">Slogan Cristão</label>
                  <input
                    type="text"
                    defaultValue="Palavras que aproximam almas de Deus."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400">E-mail Administrativo Oficial</label>
                    <input
                      type="email"
                      defaultValue="contacto@altardeletras.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400">Contacto WhastApp Link</label>
                    <input
                      type="text"
                      defaultValue="+244923000000"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none dark:border-slate-800 dark:bg-slate-900"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onShowToast("Configurações atualizadas com sucesso (simulado).")}
                  className="rounded-xl inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-705 px-6 py-3 text-xs font-bold text-white tracking-widest cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  GRAVAR CONFIGURAÇÕES DO PORTAL
                </button>
              </div>
            </div>
          )}

        </main>

      </div>

    </div>
  );
}
