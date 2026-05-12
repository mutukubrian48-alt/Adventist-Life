import React from 'react';
import { motion } from 'motion/react';
import { Bell, ArrowRight, BookOpen, Music, Calendar, FileText, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { collection, query, where, onSnapshot, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface EssentialDoc {
  id: string;
  title: string;
  fileType: string;
}

export default function Home() {
  const [essentialDocs, setEssentialDocs] = React.useState<EssentialDoc[]>([]);
  const [loadingDocs, setLoadingDocs] = React.useState(true);

  React.useEffect(() => {
    const q = query(
      collection(db, 'documents'), 
      where('isEssential', '==', true),
      limit(6)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs: EssentialDoc[] = [];
      snapshot.forEach((doc) => {
        docs.push({ id: doc.id, ...doc.data() } as EssentialDoc);
      });
      setEssentialDocs(docs);
      setLoadingDocs(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="p-6 md:p-10 flex flex-col h-full space-y-8">
      {/* Hero Section */}
      <section className="relative h-64 md:h-72 rounded-3xl overflow-hidden bg-slate-800 shadow-xl group">
        <img 
          src="https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&q=80&w=2000" 
          alt="SDA Church" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/40 to-transparent z-10" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-blue-200 text-xs font-bold uppercase tracking-widest mb-3 block">
              Welcome back to your spiritual home
            </span>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight leading-tight uppercase">
                  Great Hope-Kilungu <br/> <span className="font-bold tracking-tighter">Digital Portal</span>
                </h2>
                <p className="text-blue-100/70 max-w-md mt-4 text-sm md:text-base leading-relaxed hidden md:block">
                  "Proclaiming the everlasting gospel of Jesus Christ to our community and the world."
                </p>
              </div>
              <Link 
                to="/dashboard" 
                className="bg-white text-blue-900 px-6 py-4 rounded-2xl text-xs font-bold uppercase tracking-[0.2em] shadow-2xl hover:bg-blue-50 transition-all flex items-center gap-3 self-start md:self-auto group"
              >
                Go to Dashboard <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8 items-start">
        {/* Announcements Sidebar-style */}
        <section className="col-span-12 lg:col-span-4 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full min-h-[400px]">
          <div className="p-5 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-slate-800">Recent Announcements</h3>
            <span className="text-[10px] bg-blue-100 text-blue-600 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
              New Updates
            </span>
          </div>
          
          <div className="p-5 space-y-6 overflow-y-auto">
            <motion.div whileHover={{ x: 3 }} className="flex space-x-4 group cursor-pointer">
              <div className="w-1 bg-blue-600 rounded-full h-10 mt-1" />
              <div>
                <p className="text-sm font-semibold group-hover:text-blue-700 transition-colors">Sabbath Morning Service</p>
                <p className="text-xs text-slate-400 mt-0.5 font-mono uppercase tracking-tighter">May 15 • 9:00 AM</p>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">Join us for a special message on "The Breath of Life" with Pastor Sarah.</p>
              </div>
            </motion.div>

            <motion.div whileHover={{ x: 3 }} className="flex space-x-4 group cursor-pointer">
              <div className="w-1 bg-amber-500 rounded-full h-10 mt-1" />
              <div>
                <p className="text-sm font-semibold group-hover:text-amber-600 transition-colors">Weekly Prayer Meeting</p>
                <p className="text-xs text-slate-400 mt-0.5 font-mono uppercase tracking-tighter">Every Wed • 5:30 PM</p>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">Mid-week revival and intercession. Everyone is welcome.</p>
              </div>
            </motion.div>

            <motion.div whileHover={{ x: 3 }} className="flex space-x-4 group cursor-pointer opacity-80">
              <div className="w-1 bg-slate-300 rounded-full h-10 mt-1" />
              <div>
                <p className="text-sm font-semibold">Community Food Drive</p>
                <p className="text-xs text-slate-400 mt-0.5 font-mono uppercase tracking-tighter">Past Event</p>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">Thank you to everyone who participated in our youth food drive.</p>
              </div>
            </motion.div>
          </div>
          
          <Link to="/dashboard" className="p-4 mt-auto border-t border-slate-50 text-center text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors">
            View All Announcements
          </Link>
        </section>

        {/* Main Content Area */}
        <section className="col-span-12 lg:col-span-8 flex flex-col space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link to="/hymnals">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col justify-between h-48 hover:border-blue-200 transition-all group"
              >
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-blue-50 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Music size={24} />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Hymn Library</span>
                </div>
                <div>
                  <h4 className="font-bold text-xl text-slate-900">SDA Hymnal</h4>
                  <p className="text-sm text-slate-500 mt-1 italic">695 Standard English Hymns</p>
                </div>
              </motion.div>
            </Link>

            <Link to="/hymnals">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col justify-between h-48 hover:border-blue-200 transition-all group"
              >
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <Music size={24} />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Hymn Library</span>
                </div>
                <div>
                  <h4 className="font-bold text-xl text-slate-900">Nyimbo za Kristo</h4>
                  <p className="text-sm text-slate-500 mt-1 italic">The Swahili Hymn Collection</p>
                </div>
              </motion.div>
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 underline decoration-blue-200 decoration-4 underline-offset-4">
                <FileText size={18} className="text-blue-600" /> Essential Documents
              </h3>
              <Link to="/documents" className="text-xs font-bold text-blue-600 hover:underline">
                Explore All Files
              </Link>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {loadingDocs ? (
                <div className="col-span-full py-10 flex items-center justify-center">
                  <Loader2 className="animate-spin text-blue-600" size={24} />
                </div>
              ) : essentialDocs.length > 0 ? (
                essentialDocs.map((doc, idx) => (
                  <Link 
                    key={doc.id} 
                    to="/documents"
                    state={{ openId: doc.id }}
                    className="p-4 border border-slate-100 rounded-xl flex flex-col items-center text-center space-y-3 hover:bg-slate-50 hover:border-slate-200 transition-all cursor-pointer group"
                  >
                    <span className="text-3xl group-hover:scale-110 transition-transform">
                      {doc.fileType === 'note' ? '📝' : '📄'}
                    </span>
                    <p className="text-xs font-bold text-slate-700 truncate w-full uppercase tracking-tighter">{doc.title}</p>
                    <p className="text-[8px] font-black text-blue-400 uppercase tracking-widest">{doc.fileType}</p>
                  </Link>
                ))
              ) : (
                <div className="col-span-full py-10 text-center border-2 border-dashed border-slate-50 rounded-2xl">
                  <p className="text-slate-400 text-xs font-medium italic">No essential documents marked yet.</p>
                  <Link to="/documents" className="text-[10px] text-blue-600 font-bold uppercase mt-2 inline-block hover:underline">
                    Manage Documents
                  </Link>
                </div>
              )}
            </div>
          </div>
          
          {/* Quick Access Bible Link */}
          <Link to="/bible">
            <motion.div 
              whileHover={{ scale: 0.99 }}
              className="bg-blue-900 text-white rounded-2xl p-6 flex items-center justify-between shadow-lg shadow-blue-900/20"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/10 rounded-xl">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Daily Bible Reading</h4>
                  <p className="text-blue-200 text-xs">Explore the Word and Sabbath School lessons</p>
                </div>
              </div>
              <ArrowRight size={20} />
            </motion.div>
          </Link>
        </section>
      </div>
    </div>
  );
}
