import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, Info, MapPin, Phone, Mail, Clock, 
  ShieldCheck, ArrowRight, UserCircle, Edit2, 
  Plus, X, Save, Trash2, CheckCircle2, Megaphone,
  Calendar, AlertCircle, Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy,
  serverTimestamp,
  Timestamp 
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';

interface Leader {
  role: string;
  name: string;
}

interface ScheduleItem {
  day: string;
  time: string;
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  important: boolean;
  author?: string;
}

export default function Dashboard() {
  // State for Church Details
  const [details, setDetails] = React.useState({
    name: "Great Hope-Kilungu SDA Church",
    motto: "Sharing Hope, Changing Lives",
    mission: "To proclaim the everlasting gospel of Jesus Christ to our community through word and deed.",
    vision: "A vibrant spiritual family growing in grace and reflecting Christ's love to all.",
    location: "Kilungu, Makueni County, Kenya",
    contact: {
      phone: "+254 700 000 000",
      email: "info@greathopekilungu.org"
    }
  });

  const [schedule, setSchedule] = React.useState<ScheduleItem[]>([
    { day: 'Sabbath School', time: '9:00 AM' },
    { day: 'Divine Service', time: '11:00 AM' },
    { day: 'Bible Study', time: '2:30 PM' },
    { day: 'Youth Program', time: '4:00 PM' }
  ]);

  const [leadership, setLeadership] = React.useState<Leader[]>([
    { role: "Head Elder", name: "Elder John Mutua" },
    { role: "Secretary", name: "Sis. Mary Kioko" },
    { role: "Treasurer", name: "Bro. Peter Nzioka" },
    { role: "Youth Leader", name: "Bro. Collins Kyalo" },
    { role: "Children's Ministries", name: "Sis. Jane Musembi" },
    { role: "Music Director", name: "Bro. David Malombe" }
  ]);

  // Announcements State
  const [announcements, setAnnouncements] = React.useState<Announcement[]>([]);
  const [loadingAnnouncements, setLoadingAnnouncements] = React.useState(true);
  const [showAnnouncementModal, setShowAnnouncementModal] = React.useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = React.useState<Announcement | null>(null);
  const [announcementForm, setAnnouncementForm] = React.useState({
    title: '',
    content: '',
    important: false
  });

  // UI State
  const [editMode, setEditMode] = React.useState<'none' | 'identity' | 'schedule' | 'contacts' | 'leadership'>('none');
  const [tempDetails, setTempDetails] = React.useState(details);
  const [tempSchedule, setTempSchedule] = React.useState(schedule);
  const [tempLeadership, setTempLeadership] = React.useState(leadership);
  const [showSuccess, setShowSuccess] = React.useState(false);

  React.useEffect(() => {
    const q = query(collection(db, 'announcements'), orderBy('date', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list: Announcement[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        list.push({
          id: doc.id,
          ...data,
          date: data.date instanceof Timestamp ? data.date.toDate().toLocaleDateString() : data.date
        } as Announcement);
      });
      setAnnouncements(list);
      setLoadingAnnouncements(false);
    }, (error) => {
        console.error("Announcement fetch error:", error);
        setLoadingAnnouncements(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSave = () => {
    if (editMode === 'identity' || editMode === 'contacts') setDetails(tempDetails);
    if (editMode === 'schedule') setSchedule(tempSchedule);
    if (editMode === 'leadership') setLeadership(tempLeadership);
    
    setEditMode('none');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleSaveAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingAnnouncement) {
        await updateDoc(doc(db, 'announcements', editingAnnouncement.id), {
          ...announcementForm,
          updatedAt: serverTimestamp()
        });
      } else {
        await addDoc(collection(db, 'announcements'), {
          ...announcementForm,
          date: serverTimestamp(),
          author: auth.currentUser?.email || 'Admin'
        });
      }
      setShowAnnouncementModal(false);
      setEditingAnnouncement(null);
      setAnnouncementForm({ title: '', content: '', important: false });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteAnnouncement = async (id: string) => {
    if (confirm('Delete this announcement permanently?')) {
      await deleteDoc(doc(db, 'announcements', id));
    }
  };

  const Modal = ({ title, children, isOpen, onClose }: { title: string, children: React.ReactNode, isOpen: boolean, onClose: () => void }) => (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="bg-white rounded-[2rem] w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
          >
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">{title}</h3>
              <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-8 overflow-y-auto space-y-6">
              {children}
            </div>
            {title !== "Add Announcement" && title !== "Edit Announcement" && (
              <div className="p-6 border-t border-slate-100 flex gap-4 bg-slate-50/50">
                <button 
                  onClick={onClose}
                  className="flex-1 py-3 text-slate-600 font-bold uppercase tracking-widest text-xs hover:bg-slate-100 rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSave}
                  className="flex-1 py-3 bg-blue-600 text-white font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
                >
                  <Save size={16} /> Save Changes
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="p-6 md:p-10 space-y-10 bg-slate-50/50 min-h-screen relative">
      {/* Toast Notification */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-[200] bg-emerald-600 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 font-bold text-sm"
          >
            <CheckCircle2 size={18} /> Changes saved successfully!
          </motion.div>
        )}
      </AnimatePresence>

      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            Church Dashboard
          </h2>
          <p className="text-slate-500 text-sm font-medium">Profile and essential details of {details.name}</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => {
              setEditingAnnouncement(null);
              setAnnouncementForm({ title: '', content: '', important: false });
              setShowAnnouncementModal(true);
            }}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95 group"
          >
            <Plus size={16} /> 
            Post Announcement
          </button>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all shadow-sm active:scale-95 group"
          >
            <Home size={16} className="group-hover:scale-110 transition-transform" /> 
            Go to Home Page
          </Link>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* About Section */}
        <section className="lg:col-span-8 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-blue-100 shadow-xl shadow-blue-900/5 relative group overflow-hidden"
          >
            <button 
              onClick={() => {
                setTempDetails(details);
                setEditMode('identity');
              }}
              className="absolute top-8 right-8 z-20 p-3 bg-white/80 backdrop-blur-sm border border-slate-100 rounded-xl text-blue-600 opacity-0 group-hover:opacity-100 transition-all hover:bg-blue-600 hover:text-white shadow-xl"
            >
              <Edit2 size={18} />
            </button>

            <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
              <Info size={160} strokeWidth={1} className="text-blue-900" />
            </div>
            
            <div className="relative z-10 space-y-8">
              <div className="space-y-4">
                <span className="text-blue-600 text-[10px] font-bold uppercase tracking-[0.2em] bg-blue-50 px-3 py-1 rounded-full">Our Identity</span>
                <h3 className="text-3xl font-bold text-slate-900">{details.name}</h3>
                <p className="text-lg font-serif italic text-slate-600 leading-relaxed max-w-2xl">
                  "{details.mission}"
                </p>
                <p className="text-sm font-bold text-blue-900/40 uppercase tracking-widest italic flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-blue-100" /> {details.motto}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 pt-8 border-t border-slate-50">
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <ShieldCheck size={14} className="text-blue-500" /> Our Vision
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {details.vision}
                  </p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <MapPin size={14} className="text-blue-500" /> Location
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">
                    {details.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Announcements Feed */}
          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h3 className="font-bold text-slate-900 uppercase tracking-widest text-xs flex items-center gap-2">
                <Megaphone size={16} className="text-blue-600" /> Recent Announcements
              </h3>
            </div>
            
            <div className="grid gap-4">
              {loadingAnnouncements ? (
                <div className="flex items-center justify-center p-12 bg-white rounded-3xl border border-slate-100">
                  <Loader2 className="animate-spin text-blue-600" size={24} />
                </div>
              ) : announcements.length > 0 ? (
                announcements.map((ann, idx) => (
                  <motion.div 
                    key={ann.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={cn(
                      "p-6 rounded-[2rem] border transition-all group flex flex-col md:flex-row gap-6",
                      ann.important 
                        ? "bg-amber-50 border-amber-200 shadow-lg shadow-amber-900/5" 
                        : "bg-white border-slate-100 hover:shadow-xl hover:border-blue-100"
                    )}
                  >
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-2">
                        {ann.important && (
                          <div className="bg-amber-500 text-white p-1 rounded-md">
                            <AlertCircle size={12} />
                          </div>
                        )}
                        <h4 className="font-bold text-slate-900">{ann.title}</h4>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{ann.content}</p>
                      <div className="flex items-center gap-4 pt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <span className="flex items-center gap-1.5"><Calendar size={12} /> {ann.date}</span>
                        <span className="flex items-center gap-1.5"><UserCircle size={12} /> {ann.author}</span>
                      </div>
                    </div>
                    <div className="flex md:flex-col gap-2 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => {
                          setEditingAnnouncement(ann);
                          setAnnouncementForm({
                            title: ann.title,
                            content: ann.content,
                            important: ann.important
                          });
                          setShowAnnouncementModal(true);
                        }}
                        className="p-2.5 bg-slate-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDeleteAnnouncement(ann.id)}
                        className="p-2.5 bg-slate-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="p-12 text-center bg-white rounded-3xl border-2 border-dashed border-slate-100 text-slate-400 flex flex-col items-center gap-4">
                  <Megaphone size={40} strokeWidth={1} />
                  <p className="font-medium text-sm italic">No announcements yet. Be the first to share something!</p>
                </div>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
             <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6 relative group">
                <button 
                  onClick={() => {
                    setTempSchedule(schedule);
                    setEditMode('schedule');
                  }}
                  className="absolute top-6 right-6 p-2.5 text-blue-600 bg-blue-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-blue-600 hover:text-white"
                >
                  <Edit2 size={14} />
                </button>
                <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wider">
                  <Clock size={18} className="text-blue-600" /> Service Schedule
                </h3>
                <div className="space-y-4">
                  {schedule.map((s, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                      <span className="text-sm font-medium text-slate-600">{s.day}</span>
                      <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">{s.time}</span>
                    </div>
                  ))}
                </div>
             </div>

             <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6 relative group">
                <button 
                  onClick={() => {
                    setTempDetails(details);
                    setEditMode('contacts');
                  }}
                  className="absolute top-6 right-6 p-2.5 text-blue-600 bg-blue-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-blue-600 hover:text-white"
                >
                  <Edit2 size={14} />
                </button>
                <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wider">
                  <Phone size={18} className="text-blue-600" /> Connect With Us
                </h3>
                <div className="space-y-4">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                        <Phone size={16} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Phone Number</p>
                        <p className="text-sm font-semibold text-slate-700">{details.contact.phone}</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                        <Mail size={16} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Email Address</p>
                        <p className="text-sm font-semibold text-slate-700">{details.contact.email}</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </section>

        {/* Sidebar */}
        <section className="lg:col-span-4 space-y-8">
           <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden group">
              <button 
                onClick={() => {
                  setTempLeadership(leadership);
                  setEditMode('leadership');
                }}
                className="absolute top-6 right-6 z-20 p-2.5 bg-white/10 text-blue-400 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-white hover:text-blue-600"
              >
                <Edit2 size={14} />
              </button>
              
              <div className="relative z-10 space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-lg">Leadership</h3>
                  <UserCircle size={24} className="text-blue-400" />
                </div>
                <div className="space-y-5">
                  {leadership.slice(0, 3).map((leader, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-blue-400 font-bold">
                        {leader.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-blue-400 uppercase tracking-widest">{leader.role}</p>
                        <p className="text-sm font-medium text-white/90">{leader.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => {
                    setTempLeadership(leadership);
                    setEditMode('leadership');
                  }}
                  className="w-full py-4 bg-white/10 border border-white/10 text-white rounded-2xl text-[10px] uppercase font-bold tracking-[0.25em] hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                >
                  View Full Board <ArrowRight size={14} />
                </button>
              </div>
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
           </div>

           <div className="bg-blue-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-blue-600/20">
              <h3 className="font-bold text-lg mb-4">Quick Navigation</h3>
              <div className="grid grid-cols-2 gap-3">
                 {[
                   { name: 'Bible', path: '/bible' },
                   { name: 'Hymnals', path: '/hymnals' },
                   { name: 'Members', path: '/members' },
                   { name: 'Files', path: '/documents' }
                 ].map((link, i) => (
                   <Link 
                    key={i} 
                    to={link.path}
                    className="p-4 bg-white/10 rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-white text-white hover:text-blue-600 transition-all text-center"
                   >
                    {link.name}
                   </Link>
                 ))}
              </div>
           </div>
        </section>
      </div>

      {/* Modals */}
      <Modal 
        title="Edit Church Identity" 
        isOpen={editMode === 'identity'}
        onClose={() => setEditMode('none')}
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Church Name</label>
            <input 
              type="text" 
              value={tempDetails.name} 
              onChange={e => setTempDetails({...tempDetails, name: e.target.value})}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Mission Statement</label>
            <textarea 
              value={tempDetails.mission} 
              onChange={e => setTempDetails({...tempDetails, mission: e.target.value})}
              rows={3}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Church Motto</label>
              <input 
                type="text" 
                value={tempDetails.motto} 
                onChange={e => setTempDetails({...tempDetails, motto: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Location</label>
              <input 
                type="text" 
                value={tempDetails.location} 
                onChange={e => setTempDetails({...tempDetails, location: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Vision</label>
            <textarea 
              value={tempDetails.vision} 
              onChange={e => setTempDetails({...tempDetails, vision: e.target.value})}
              rows={2}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
            />
          </div>
        </div>
      </Modal>

      <Modal 
        title="Edit Service Schedule" 
        isOpen={editMode === 'schedule'}
        onClose={() => setEditMode('none')}
      >
        <div className="space-y-4">
          {tempSchedule.map((s, i) => (
            <div key={i} className="flex gap-4 items-center group">
              <input 
                type="text" 
                value={s.day} 
                onChange={e => {
                  const newSched = [...tempSchedule];
                  newSched[i].day = e.target.value;
                  setTempSchedule(newSched);
                }}
                className="flex-1 p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium"
                placeholder="Service Name"
              />
              <input 
                type="text" 
                value={s.time} 
                onChange={e => {
                  const newSched = [...tempSchedule];
                  newSched[i].time = e.target.value;
                  setTempSchedule(newSched);
                }}
                className="w-32 p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium"
                placeholder="Time"
              />
              <button 
                onClick={() => setTempSchedule(tempSchedule.filter((_, idx) => idx !== i))}
                className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          <button 
            onClick={() => setTempSchedule([...tempSchedule, { day: '', time: '' }])}
            className="w-full py-4 border-2 border-dashed border-slate-100 rounded-2xl text-slate-400 text-xs font-bold uppercase tracking-widest hover:border-blue-200 hover:text-blue-500 hover:bg-blue-50/30 transition-all flex items-center justify-center gap-2"
          >
            <Plus size={16} /> Add Service
          </button>
        </div>
      </Modal>

      <Modal 
        title="Edit Contact Information" 
        isOpen={editMode === 'contacts'}
        onClose={() => setEditMode('none')}
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Phone Number</label>
            <div className="relative">
              <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                value={tempDetails.contact.phone} 
                onChange={e => setTempDetails({
                  ...tempDetails, 
                  contact: { ...tempDetails.contact, phone: e.target.value }
                })}
                className="w-full p-4 pl-12 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="email" 
                value={tempDetails.contact.email} 
                onChange={e => setTempDetails({
                  ...tempDetails, 
                  contact: { ...tempDetails.contact, email: e.target.value }
                })}
                className="w-full p-4 pl-12 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium"
              />
            </div>
          </div>
        </div>
      </Modal>

      <Modal 
        title="Full Board & Leadership Editor" 
        isOpen={editMode === 'leadership'}
        onClose={() => setEditMode('none')}
      >
        <div className="space-y-4">
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 mb-6 flex items-start gap-4">
             <div className="p-2 bg-blue-600 text-white rounded-lg">
                <ShieldCheck size={18} />
             </div>
             <div>
                <p className="text-sm font-bold text-blue-900">Official Board Management</p>
                <p className="text-xs text-blue-700/70 font-medium">Add, remove or update the current church board members.</p>
             </div>
          </div>

          <div className="space-y-3">
            {tempLeadership.map((leader, i) => (
              <motion.div 
                layout
                key={i} 
                className="flex gap-3 items-center group bg-white border border-slate-100 p-2 rounded-[1.5rem] shadow-sm"
              >
                <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center font-bold text-slate-400 text-xs shrink-0">
                  {i + 1}
                </div>
                <input 
                  type="text" 
                  value={leader.role} 
                  onChange={e => {
                    const newLead = [...tempLeadership];
                    newLead[i].role = e.target.value;
                    setTempLeadership(newLead);
                  }}
                  className="w-1/3 p-3 bg-slate-50 border border-transparent focus:border-blue-100 rounded-xl text-xs font-bold text-blue-600 uppercase tracking-tight"
                  placeholder="Role"
                />
                <input 
                  type="text" 
                  value={leader.name} 
                  onChange={e => {
                    const newLead = [...tempLeadership];
                    newLead[i].name = e.target.value;
                    setTempLeadership(newLead);
                  }}
                  className="flex-1 p-3 bg-slate-50 border border-transparent focus:border-blue-100 rounded-xl text-sm font-medium"
                  placeholder="Full Name"
                />
                <button 
                  onClick={() => setTempLeadership(tempLeadership.filter((_, idx) => idx !== i))}
                  className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </motion.div>
            ))}
          </div>

          <button 
            onClick={() => setTempLeadership([...tempLeadership, { role: '', name: '' }])}
            className="w-full py-4 bg-slate-50 text-slate-500 rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-slate-100 transition-all border border-slate-100 border-dashed flex items-center justify-center gap-2"
          >
            <Plus size={16} /> Add Board Member
          </button>
        </div>
      </Modal>

      {/* Announcement Modal */}
      <Modal 
        title={editingAnnouncement ? "Edit Announcement" : "Add Announcement"}
        isOpen={showAnnouncementModal}
        onClose={() => setShowAnnouncementModal(false)}
      >
        <form onSubmit={handleSaveAnnouncement} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Title</label>
            <input 
              required
              type="text" 
              value={announcementForm.title} 
              onChange={e => setAnnouncementForm({...announcementForm, title: e.target.value})}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium"
              placeholder="e.g., Youth Camp 2024"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Message</label>
            <textarea 
              required
              value={announcementForm.content} 
              onChange={e => setAnnouncementForm({...announcementForm, content: e.target.value})}
              rows={5}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium resize-none"
              placeholder="Write anything here..."
            />
          </div>
          <label className="flex items-center gap-3 cursor-pointer group bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className={cn(
              "w-5 h-5 rounded border transition-all flex items-center justify-center",
              announcementForm.important ? "bg-amber-500 border-amber-500 text-white" : "border-slate-300 bg-white"
            )}>
              {announcementForm.important && <CheckCircle2 size={12} />}
            </div>
            <input 
              type="checkbox" 
              className="hidden"
              checked={announcementForm.important}
              onChange={e => setAnnouncementForm({...announcementForm, important: e.target.checked})}
            />
            <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Mark as Important</span>
          </label>
          <button 
            type="submit"
            className="w-full py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
          >
            {editingAnnouncement ? "Update Announcement" : "Post Announcement"}
          </button>
        </form>
      </Modal>
    </div>
  );
}
