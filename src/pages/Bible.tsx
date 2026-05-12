import React from 'react';
import { motion } from 'motion/react';
import { Book, Search, Bookmark, ScrollText, Heart, Compass, ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Bible() {
  const [activeTab, setActiveTab] = React.useState<'read' | 'search'>('read');
  const [version, setVersion] = React.useState<'en' | 'sw' | 'kk'>('en');
  const [searchQuery, setSearchQuery] = React.useState('');
  
  const featuredVerses = {
    en: [
      { text: "For I know the plans I have for you,\" declares the LORD, \"plans to prosper you and not to harm you, plans to give you hope and a future.", ref: "Jeremiah 29:11" },
      { text: "The LORD is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul.", ref: "Psalm 23:1-3" },
      { text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.", ref: "John 3:16" },
      { text: "I can do all this through him who gives me strength.", ref: "Philippians 4:13" },
      { text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.", ref: "Romans 8:28" },
      { text: "But those who hope in the LORD will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.", ref: "Isaiah 40:31" },
      { text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the LORD your God will be with you wherever you go.", ref: "Joshua 1:9" },
    ],
    sw: [
      { text: "Maana nayajua mawazo ninayowawazia ninyi, asema Bwana, ni mawazo ya amani wala si ya mabaya, kuwapa ninyi tumaini siku zenu za mwisho.", ref: "Yeremia 29:11" },
      { text: "Bwana ndiye mchungaji wangu, Sitapungukiwa na kitu. Katika malisho ya majani mabichi hunilaza, Kando ya maji ya utulivu huniongoza.", ref: "Zaburi 23:1-2" },
      { text: "Kwa maana jinsi hii Mungu aliupenda ulimwengu, hata akamtoa Mwanawe pekee, ili kila mtu amwaminiye asipotee, bali awe na uzima wa milele.", ref: "Yohana 3:16" },
      { text: "Nayaweza mambo yote katika yeye anitiaye nguvu.", ref: "Wafilipi 4:13" },
      { text: "Nasi twajua ya kuwa katika mambo yote Mungu hufanya kazi pamoja na wale wampendao katika kuwapatia mema.", ref: "Warumi 8:28" },
      { text: "Bali wao wamngojeao Bwana watapata nguvu mpya; watapanda juu kwa mbawa kama tai; watapiga mbio, wala hawatachoka; watakwenda kwa miguu, wala hawatazimia.", ref: "Isaya 40:31" },
      { text: "Je! Si mimi niliyekuamuru? Uwe hodari na moyo wa ushujaa; usiogope wala usifadhaike; kwa kuwa Bwana, Mungu wako, yu pamoja nawe kila uendako.", ref: "Yoshua 1:9" },
    ],
    kk: [
      { text: "Nũndũ nĩnĩsĩ mĩvango ĩla nĩmũvabangĩĩte, nĩasya Yeova, mĩvango ya mũuo na ti ya thĩna, nĩ kana nĩmũnenge wĩkwatyo na ĩvinda ya mbee yĩseo.", ref: "Yelemia 29:11" },
      { text: "Yeova nĩwe mũĩthi wakwa; Ndikũvungya kĩndũ. Nĩandethasya nĩmome mbũanĩ ila mbĩu, na kũndethya nĩmbelete kĩndũnĩ kĩu kĩu kĩla kĩũu.", ref: "Savuli 23:1-2" },
      { text: "Nũndũ Ngai nĩwendie nthĩ kũvĩka ĩla wanenenganisye na Mwana wake e ũmwe wa kũmũsyawa, nĩ kana kĩla mũndũ ũmwĩtĩkĩlaa ndakae kwosa, ĩndĩ ethĩwe na thayũ ũtathela.", ref: "Yoana 3:16" },
      { text: "Nĩtonya maũndũ onthe kwĩsĩla kwake ũla ũnengeawʼa vinya.", ref: "Avilivi 4:13" },
      { text: "Na nĩtwĩsĩ kana Ngai nĩatethasya maũndũ onthe vamwe kwonanyʼa ũseo kwa ala mwendete.", ref: "Alumi 8:28" },
      { text: "Ĩndĩ ala mamwetetee Yeova makakwatya vinya mweũ; makambata na mbawa o ta ndi; makaasya mbalalũ na matikolwa; makatambũka na matikathĩa.", ref: "Isaia 40:31" },
      { text: "Wĩthĩwe na vinya na ũkamba mwingĩ. Ndũkakĩe kana ũkaũmĩwʼa nũndũ Yeova Ngai waku e naku kĩla vandũ ũendaa.", ref: "Yosua 1:9" },
    ]
  };

  const searchResults = React.useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const results: Array<{ text: string, ref: string, lang: string }> = [];
    
    (['en', 'sw', 'kk'] as const).forEach(lang => {
      featuredVerses[lang].forEach(verse => {
        if (
          verse.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
          verse.ref.toLowerCase().includes(searchQuery.toLowerCase())
        ) {
          results.push({ ...verse, lang });
        }
      });
    });
    
    return results;
  }, [searchQuery, version]);

  const OLD_TESTAMENT = [
    { name: 'Genesis', chapters: 50 }, { name: 'Exodus', chapters: 40 }, { name: 'Leviticus', chapters: 27 },
    { name: 'Numbers', chapters: 36 }, { name: 'Deuteronomy', chapters: 34 }, { name: 'Joshua', chapters: 24 },
    { name: 'Judges', chapters: 21 }, { name: 'Ruth', chapters: 4 }, { name: '1 Samuel', chapters: 31 },
    { name: '2 Samuel', chapters: 24 }, { name: '1 Kings', chapters: 22 }, { name: '2 Kings', chapters: 25 },
    { name: '1 Chronicles', chapters: 29 }, { name: '2 Chronicles', chapters: 36 }, { name: 'Ezra', chapters: 10 },
    { name: 'Nehemiah', chapters: 13 }, { name: 'Esther', chapters: 10 }, { name: 'Job', chapters: 42 },
    { name: 'Psalms', chapters: 150 }, { name: 'Proverbs', chapters: 31 }, { name: 'Ecclesiastes', chapters: 12 },
    { name: 'Song of Solomon', chapters: 8 }, { name: 'Isaiah', chapters: 66 }, { name: 'Jeremiah', chapters: 52 },
    { name: 'Lamentations', chapters: 5 }, { name: 'Ezekiel', chapters: 48 }, { name: 'Daniel', chapters: 12 },
    { name: 'Hosea', chapters: 14 }, { name: 'Joel', chapters: 3 }, { name: 'Amos', chapters: 9 },
    { name: 'Obadiah', chapters: 1 }, { name: 'Jonah', chapters: 4 }, { name: 'Micah', chapters: 7 },
    { name: 'Nahum', chapters: 3 }, { name: 'Habakkuk', chapters: 3 }, { name: 'Zephaniah', chapters: 3 },
    { name: 'Haggai', chapters: 2 }, { name: 'Zechariah', chapters: 14 }, { name: 'Malachi', chapters: 4 }
  ];

  const NEW_TESTAMENT = [
    { name: 'Matthew', chapters: 28 }, { name: 'Mark', chapters: 16 }, { name: 'Luke', chapters: 24 },
    { name: 'John', chapters: 21 }, { name: 'Acts', chapters: 28 }, { name: 'Romans', chapters: 16 },
    { name: '1 Corinthians', chapters: 16 }, { name: '2 Corinthians', chapters: 13 }, { name: 'Galatians', chapters: 6 },
    { name: 'Ephesians', chapters: 6 }, { name: 'Philippians', chapters: 4 }, { name: 'Colossians', chapters: 4 },
    { name: '1 Thessalonians', chapters: 5 }, { name: '2 Thessalonians', chapters: 3 }, { name: '1 Timothy', chapters: 6 },
    { name: '2 Timothy', chapters: 4 }, { name: 'Titus', chapters: 3 }, { name: 'Philemon', chapters: 1 },
    { name: 'Hebrews', chapters: 13 }, { name: 'James', chapters: 5 }, { name: '1 Peter', chapters: 5 },
    { name: '2 Peter', chapters: 3 }, { name: '1 John', chapters: 5 }, { name: '2 John', chapters: 1 },
    { name: '3 John', chapters: 1 }, { name: 'Jude', chapters: 1 }, { name: 'Revelation', chapters: 22 }
  ];

  const [selectedBook, setSelectedBook] = React.useState<string | null>(null);
  const [selectedChapter, setSelectedChapter] = React.useState<number | null>(null);
  const [selectedVerse, setSelectedVerse] = React.useState<number | null>(null);

  const currentBookChapters = selectedBook 
    ? [...OLD_TESTAMENT, ...NEW_TESTAMENT].find(b => b.name === selectedBook)?.chapters ?? 0 
    : 0;

  // Mocking verse counts per chapter (random for now to simulate)
  const getVerseCount = (book: string, chapter: number) => {
    // Standardizing some well-known ones or using a formula
    if (book === 'Psalms' && chapter === 119) return 176;
    if (book === 'Genesis' && chapter === 1) return 31;
    return 20 + (chapter % 10); // Dummy count
  };

  const [readingText, setReadingText] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (selectedBook && selectedChapter && selectedVerse) {
      setReadingText(`Loading scripture content for ${selectedBook} ${selectedChapter}:${selectedVerse}... (API integration would fetch actual text here)`);
      // Simulating a small wait
      setTimeout(() => {
        const langLabel = version === 'en' ? 'English' : version === 'sw' ? 'Kiswahili' : 'Kikamba';
        setReadingText(`"This is the scripture text for ${selectedBook} ${selectedChapter}:${selectedVerse}. In the actual application, this would fetch from a Bible API or a database containing the full text in ${langLabel}."`);
      }, 500);
    }
  }, [selectedBook, selectedChapter, selectedVerse, version]);

  const resetSelection = () => {
    setSelectedBook(null);
    setSelectedChapter(null);
    setSelectedVerse(null);
    setReadingText(null);
  };

  return (
    <div className="p-4 md:p-8 space-y-10 relative overflow-hidden min-h-screen bg-[#511f1f]">
      {/* Cinematic Background */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.15] pointer-events-none"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1544427928-142830f8821a?auto=format&fit=crop&q=80&w=1920")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      {/* Decorative Icon Background */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-[0.08] pointer-events-none z-0">
        <Book size={600} className="text-white" strokeWidth={0.5} />
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight leading-none mb-2">
            Holy Bible
          </h2>
          <p className="text-red-100/60 text-sm font-medium">"Thy word is a lamp unto my feet, and a light unto my path."</p>
        </div>
        
        <div className="flex bg-white/10 backdrop-blur-md p-1 rounded-xl shadow-sm border border-white/10">
          <button 
            onClick={() => setActiveTab('read')}
            className={cn(
              "px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2",
              activeTab === 'read' ? "bg-white text-[#511f1f] shadow-md" : "text-white/70 hover:bg-white/5"
            )}
          >
            <ScrollText size={16} /> Read
          </button>
          <button 
             onClick={() => setActiveTab('search')}
             className={cn(
              "px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2",
              activeTab === 'search' ? "bg-white text-[#511f1f] shadow-md" : "text-white/70 hover:bg-white/5"
            )}
          >
            <Search size={16} /> Search
          </button>
        </div>

                <div className="flex bg-white/10 backdrop-blur-md p-1 rounded-xl shadow-sm border border-white/10">
                  {(['en', 'sw', 'kk'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setVersion(lang)}
                      className={cn(
                        "px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                        version === lang ? "bg-white text-[#511f1f]" : "text-white/70 hover:bg-white/5"
                      )}
                    >
                      {lang === 'en' ? 'English' : lang === 'sw' ? 'Kiswahili' : 'Kikamba'}
                    </button>
                  ))}
                </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 relative z-10">
        {/* Left Column: Navigation/Tools */}
        <div className="lg:col-span-4 space-y-6">
           <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl space-y-8">
              <div className="space-y-4">
                <h3 className="font-bold text-white uppercase tracking-widest text-[10px] flex items-center gap-2 px-2">
                  <Compass size={14} className="text-red-400" /> Old Testament
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-1.5">
                  {OLD_TESTAMENT.map((book) => (
                    <button 
                      key={book.name} 
                      onClick={() => {
                        setSelectedBook(book.name);
                        setSelectedChapter(null);
                        setSelectedVerse(null);
                        setReadingText(null);
                      }}
                      className={cn(
                        "text-left py-2 px-3 rounded-lg border transition-all uppercase tracking-tight text-[10px] font-bold",
                        selectedBook === book.name 
                          ? "bg-white text-[#511f1f] border-white shadow-xl" 
                          : "bg-white/5 border-transparent hover:border-white/20 hover:bg-white/10 text-white/70"
                      )}
                    >
                      {book.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-white uppercase tracking-widest text-[10px] flex items-center gap-2 px-2">
                  <Compass size={14} className="text-red-400" /> New Testament
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-1.5">
                  {NEW_TESTAMENT.map((book) => (
                    <button 
                      key={book.name} 
                      onClick={() => {
                        setSelectedBook(book.name);
                        setSelectedChapter(null);
                        setSelectedVerse(null);
                        setReadingText(null);
                      }}
                      className={cn(
                        "text-left py-2 px-3 rounded-lg border transition-all uppercase tracking-tight text-[10px] font-bold",
                        selectedBook === book.name 
                          ? "bg-white text-[#511f1f] border-white shadow-xl" 
                          : "bg-white/5 border-transparent hover:border-white/20 hover:bg-white/10 text-white/70"
                      )}
                    >
                      {book.name}
                    </button>
                  ))}
                </div>
              </div>
           </div>

           <div className="bg-red-800/40 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-white space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="font-bold uppercase tracking-tight text-white text-sm">Saved Verses</h3>
                <Bookmark size={18} className="text-red-300" />
              </div>
              <div className="space-y-4">
                <p className="text-[10px] text-red-100/70 italic leading-relaxed font-medium">You haven't saved any verses yet. Double click a verse to save it to your bookmarks.</p>
              </div>
           </div>
        </div>

        {/* Right Column: Display */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
               <h3 className="font-bold text-white uppercase tracking-tight text-xl">
                 {activeTab === 'read' ? 'Word of the Day' : 'Search Scripture'}
               </h3>
            </div>
            
            {activeTab === 'search' && (
              <div className="relative group w-full max-w-xs">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-white transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Search keywords or verses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-hidden focus:ring-2 focus:ring-white/20 focus:border-white transition-all font-medium text-white placeholder:text-white/20"
                />
              </div>
            )}
          </div>

          <div className="space-y-6">
            {activeTab === 'read' ? (
              !selectedBook ? (
                // Initial State: Word of the Day
                featuredVerses[version].map((verse, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white/5 p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl group relative overflow-hidden backdrop-blur-sm"
                  >
                    <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.1] transition-opacity pointer-events-none">
                      <Book size={120} strokeWidth={1} className="text-white" />
                    </div>
                    <Heart size={20} className="absolute top-8 right-8 text-white/10 hover:text-red-400 transition-colors cursor-pointer" />
                    <blockquote className="space-y-6 relative z-10">
                      <p className="font-serif text-xl md:text-2xl text-white leading-relaxed italic">
                        "{verse.text}"
                      </p>
                      <footer className="flex items-center gap-4">
                        <div className="w-8 h-[2px] bg-white rounded-full" />
                        <cite className="font-bold text-white uppercase tracking-widest not-italic text-sm">
                          {verse.ref}
                        </cite>
                      </footer>
                    </blockquote>
                  </motion.div>
                ))
              ) : (
                // Book Selected: Show Chapters, Verses, or Text
                <div className="space-y-8">
                  {/* Breadcrumbs / Navigation */}
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 mb-6">
                    <button onClick={resetSelection} className="hover:text-white transition-colors">All Books</button>
                    <ChevronRight size={14} />
                    <button 
                      onClick={() => { setSelectedChapter(null); setSelectedVerse(null); setReadingText(null); }}
                      className={cn(selectedChapter ? "hover:text-white transition-colors" : "text-white")}
                    >
                      {selectedBook}
                    </button>
                    {selectedChapter && (
                      <>
                        <ChevronRight size={14} />
                        <button 
                          onClick={() => { setSelectedVerse(null); setReadingText(null); }}
                          className={cn(selectedVerse ? "hover:text-white transition-colors" : "text-white")}
                        >
                          Chapter {selectedChapter}
                        </button>
                      </>
                    )}
                    {selectedVerse && (
                      <>
                        <ChevronRight size={14} />
                        <span className="text-white">Verse {selectedVerse}</span>
                      </>
                    )}
                  </div>

                  {/* Chapter Selection */}
                  {!selectedChapter && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white/5 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/10 shadow-2xl"
                    >
                      <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-6 px-2 flex items-center gap-2">
                        <ScrollText size={14} className="text-red-400" /> Select Chapter
                      </h4>
                      <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-3">
                        {Array.from({ length: currentBookChapters }).map((_, i) => (
                          <button
                            key={i + 1}
                            onClick={() => setSelectedChapter(i + 1)}
                            className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-transparent hover:border-white/20 hover:bg-white text-white hover:text-[#511f1f] font-bold transition-all"
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Verse Selection */}
                  {selectedChapter && !selectedVerse && (
                    <motion.div 
                      key={`verses-${selectedChapter}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white/5 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/10 shadow-2xl"
                    >
                      <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-6 px-2 flex items-center gap-2">
                        <ScrollText size={14} className="text-red-400" /> Select Verse
                      </h4>
                      <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-3">
                        {Array.from({ length: getVerseCount(selectedBook, selectedChapter) }).map((_, i) => (
                          <button
                            key={i + 1}
                            onClick={() => setSelectedVerse(i + 1)}
                            className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-transparent hover:border-white/20 hover:bg-white text-white hover:text-[#511f1f] font-bold transition-all"
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Scripture Reading */}
                  {readingText && (
                    <motion.div 
                      key={`read-${selectedVerse}`}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white/5 backdrop-blur-xl p-12 md:p-16 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-1 h-full bg-white/30" />
                      <div className="space-y-8 relative z-10">
                        <div className="flex items-center justify-between border-b border-white/10 pb-6">
                           <h3 className="font-serif text-2xl md:text-3xl text-white italic font-bold">
                             {selectedBook} {selectedChapter}:{selectedVerse}
                           </h3>
                           <div className="flex gap-4">
                             <Bookmark size={24} className="text-white/20 hover:text-white cursor-pointer transition-colors" />
                             <Heart size={24} className="text-white/20 hover:text-white cursor-pointer transition-colors" />
                           </div>
                        </div>
                        <p className="font-serif text-xl md:text-2xl text-red-50 leading-relaxed italic">
                          {readingText}
                        </p>
                        <div className="pt-8 flex gap-4">
                           <button 
                             onClick={() => {
                               if (selectedVerse > 1) {
                                 setSelectedVerse(selectedVerse - 1);
                               } else if (selectedChapter > 1) {
                                 const prevChapter = selectedChapter - 1;
                                 setSelectedChapter(prevChapter);
                                 setSelectedVerse(getVerseCount(selectedBook, prevChapter));
                               }
                             }}
                             disabled={selectedChapter === 1 && selectedVerse === 1}
                             className="px-6 py-3 rounded-xl border border-white/10 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                           >
                             <ArrowLeft size={16} /> Previous Verse
                           </button>
                           <button 
                             onClick={() => {
                               const maxVerses = getVerseCount(selectedBook, selectedChapter);
                               if (selectedVerse < maxVerses) {
                                 setSelectedVerse(selectedVerse + 1);
                               } else if (selectedChapter < currentBookChapters) {
                                 setSelectedChapter(selectedChapter + 1);
                                 setSelectedVerse(1);
                               }
                             }}
                             disabled={selectedChapter === currentBookChapters && selectedVerse === getVerseCount(selectedBook, selectedChapter)}
                             className="px-6 py-3 rounded-xl bg-white text-[#511f1f] font-bold uppercase tracking-widest text-xs hover:bg-red-50 disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-xl flex items-center gap-2"
                           >
                             Next Verse <ArrowRight size={16} />
                           </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )
            ) : (
              <div className="space-y-4">
                {searchResults.length > 0 ? (
                  searchResults.map((result, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all shadow-xl group"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="px-2 py-0.5 rounded bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest">
                          {result.lang === 'en' ? 'English' : result.lang === 'sw' ? 'Kiswahili' : 'Kikamba'}
                        </span>
                        <cite className="font-bold text-white uppercase tracking-widest not-italic text-xs">
                          {result.ref}
                        </cite>
                      </div>
                      <p className="text-red-50 italic">"{result.text}"</p>
                    </motion.div>
                  ))
                ) : (
                  <div className="p-12 border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center text-center space-y-4 bg-white/5 text-white/30">
                    <Search size={48} strokeWidth={1} />
                    <p className="font-medium text-sm">
                      {searchQuery ? "No matching verses found." : "Enter keywords to search across all translations."}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="p-8 border-2 border-dashed border-white/10 rounded-[2.5rem] flex flex-col items-center justify-center text-center space-y-4 bg-white/5">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-white/20">
               <Book size={32} strokeWidth={1} />
            </div>
            <div>
              <h4 className="font-bold text-white uppercase tracking-widest text-xs">Digital Bible Reader</h4>
              <p className="text-xs text-white/40 max-w-sm mt-2">
                We're currently indexing more translations. Standard KJV and NIV versions will be available for full reading soon.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
