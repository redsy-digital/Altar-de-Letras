import { Calendar, Compass, Star, Trophy, Users, Award, BookOpen, Quote } from 'lucide-react';
import { authorInfo, timelineEvents } from '../mockData';

export default function About() {
  return (
    <div className="space-y-20 pb-20 dark:bg-slate-950 transition-colors duration-300">
      
      {/* Editorial Header Banner */}
      <section className="relative overflow-hidden bg-slate-50 py-16 text-center dark:bg-slate-900/10">
        <div className="mx-auto max-w-3xl px-6 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
            A MINHA HISTÓRIA
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Servo, Escritor e Mensageiro da Graça
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Edificando canais literários de esperança para a glória eterna de Deus.
          </p>
        </div>
      </section>

      {/* Main Biography Section */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Photos Sidebar / Focus */}
          <div className="lg:col-span-5 space-y-6 flex flex-col items-center">
            <div className="relative">
              {/* Decorative border Frame */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 opacity-20 blur-md" />
              <img
                src={authorInfo.portraitUrl}
                alt={authorInfo.name}
                referrerPolicy="no-referrer"
                className="relative rounded-2xl shadow-xl max-w-[320px] aspect-[4/5] object-cover"
              />
            </div>

            {/* Quote frame */}
            <div className="rounded-2xl border border-blue-100 bg-blue-50/20 p-6 dark:border-blue-950/40 dark:bg-blue-950/10 text-center max-w-[320px]">
              <p className="font-serif italic text-xs leading-relaxed text-blue-900 dark:text-sky-300">
                “Disponibilizar livros espiritualmente profundos e gratuitos é a forma mais crua de manifestar a Graça que recebi de forma totalmente imerecida.”
              </p>
              <p className="text-[10px] font-bold text-slate-400 mt-2">— Fernando Cussetukula</p>
            </div>
          </div>

          {/* Text content details */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="space-y-4">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                Quem é Fernando Cussetukula?
              </h2>
              <div className="h-1 w-20 bg-blue-600 rounded-full" />
            </div>

            <div className="space-y-6 text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
              <p>
                Nasci com uma atração indescritível pelas palavras escritas. Para mim, cada letra sempre representou um tijolo com potencial para edificar um pensador ou consolar um coração ferido. Contudo, foi somente quando fui subjugado pelo amor avassalador de Cristo Jesus que a minha escrita encontrou o seu derradeiro propósito eterno.
              </p>
              <p>
                Minha formação na área de <strong>Teologia e Hermenêutica Bíblica</strong> me muniu com ferramentas saudáveis ​​para proteger o evangelho de extremismos e heresias sentimentais. Creio piamente que a verdadeira maturidade cristã passa pela união entre a paixão devocional ardente (o coração) e a solidez doutrinária sóbria (a mente).
              </p>
              <p>
                Através do blog <strong>Altar de Letras</strong>, assumo o compromisso solene de criar um refúgio literário diário. A minha missão é simples: ver pessoas regressando às suas bíblias, construindo hábitos saudáveis ​​de leitura meditativa e experimentando a presença transformadora do Espírito Santo através de cada página digital lançada neste portal.
              </p>
            </div>

            {/* Strategic Pillars (Core Values) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-100 dark:border-slate-900">
              <div className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100/60 dark:bg-blue-950/60 text-blue-600 dark:text-sky-400">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white">
                  Doutrina Sóbria
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Compromisso inabalável com a verdade revelada nas Escrituras Sagradas, despida de exageros.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100/60 dark:bg-blue-950/60 text-blue-600 dark:text-sky-400">
                  <Star className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white">
                  Espírito Devocional
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Estimular um estilo de vida de busca sincera, oração perseverante e entrega pessoal na luz divina.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Trajectory Timeline Component */}
      <section className="mx-auto max-w-5xl px-6 relative space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
            A JORNADA DA FÉ EXEMPLIFICADA
          </span>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
            Nossa Linha do Tempo Literária
          </h2>
          <p className="text-xs md:text-sm text-slate-500 max-w-md mx-auto">
            Os marcos mais significativos do chamado ministerial e escrita de Fernando.
          </p>
        </div>

        {/* Vertical timeline items */}
        <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 sm:ml-6 md:mx-auto max-w-4xl space-y-10 py-4 text-left">
          
          {timelineEvents.map((evt, idx) => (
            <div key={idx} className="relative pl-8 sm:pl-12 md:pl-16">
              
              {/* Year indicator circle */}
              <div className="absolute -left-3 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 border-4 border-white dark:border-slate-950 text-[9px] font-bold text-white shadow-md shadow-blue-500/10">
                {/* Visual marker only */}
              </div>

              {/* Box of Content */}
              <div className="rounded-2xl border border-slate-100/80 bg-white p-6 shadow-sm dark:border-slate-900 dark:bg-slate-900/10 hover:shadow-md transition-all">
                <span className="font-mono text-xs font-bold text-blue-600 dark:text-sky-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
                  {evt.year}
                </span>
                <h3 className="font-serif text-base md:text-lg font-bold text-slate-800 dark:text-slate-100 mt-2.5">
                  {evt.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1 pb-1 leading-relaxed">
                  {evt.description}
                </p>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* Footer Quote or calling card */}
      <section className="mx-auto max-w-3xl px-6 text-center">
        <div className="rounded-3xl bg-slate-50 border border-slate-100 dark:bg-slate-900/30 dark:border-slate-900 p-8 space-y-4">
          <Quote className="h-8 w-8 mx-auto text-blue-500" />
          <h3 className="font-serif text-lg md:text-xl font-bold text-slate-900 dark:text-white">
            Adorar a Deus através de Letras Sinceras: eis a nossa oblação semanal.
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
            Se deseja contactar Fernando para convites de pregação, círculos de leitura ou palestras, aceda à nossa secção de contactos.
          </p>
        </div>
      </section>

    </div>
  );
}
