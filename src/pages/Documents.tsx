import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Download, Search, Shield, Clock, 
  FileCheck, Trash2, Plus, Eye, X, Save, Edit3, 
  Loader2, Filter, ChevronLeft
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocation } from 'react-router-dom';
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
import { db } from '../lib/firebase';

interface Document {
  id: string;
  title: string;
  category: string;
  description: string;
  content?: string;
  fileType: string;
  uploadedAt: string;
  isEssential?: boolean;
  url?: string;
}

export default function Documents() {
  const [category, setCategory] = React.useState('All');
  const [search, setSearch] = React.useState('');
  const [selectedFile, setSelectedFile] = React.useState<Document | null>(null);
  const [isWriting, setIsWriting] = React.useState(false);
  const [isEditing, setIsEditing] = React.useState(false);
  
  const [documents, setDocuments] = React.useState<Document[]>([]);
  const [loading, setLoading] = React.useState(true);
  
  const [noteForm, setNoteForm] = React.useState({
    title: '',
    category: 'Note',
    description: '',
    content: '',
    isEssential: false
  });

  const [isDragging, setIsDragging] = React.useState(false);
  const [uploadProgress, setUploadProgress] = React.useState<number | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const location = useLocation();

  React.useEffect(() => {
    const q = query(collection(db, 'documents'), orderBy('uploadedAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list: Document[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        list.push({
          id: doc.id,
          ...data,
          uploadedAt: data.uploadedAt instanceof Timestamp ? data.uploadedAt.toDate().toLocaleDateString() : data.uploadedAt
        } as Document);
      });
      setDocuments(list);
      setLoading(false);

      // Check for deep link from Home
      if (location.state?.openId) {
        const target = list.find(d => d.id === location.state.openId);
        if (target) setSelectedFile(target);
      }
    }, (error) => {
      console.error("Document fetch error:", error);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [location.state?.openId]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFiles(files);
    }
  };

  const handleFiles = async (files: FileList) => {
    const file = files[0];
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
    
    if (!validTypes.includes(file.type)) {
      alert('Only PDF, DOCX, and XLSX files are supported.');
      return;
    }

    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev === null) return 0;
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setUploadProgress(null), 1000);
          return 100;
        }
        return prev + 10;
      });
    }, 100);

    // In a real app, you'd upload to Firebase Storage here.
    // For now we'll just add it to Firestore with a dummy URL.
    setTimeout(async () => {
        try {
            await addDoc(collection(db, 'documents'), {
                title: file.name,
                category: 'Upload',
                description: `Uploaded file: ${file.name}`,
                fileType: file.name.split('.').pop() || 'file',
                uploadedAt: serverTimestamp(),
                isEssential: false,
                url: '#' // Dummy URL
            });
        } catch (err) {
            console.error(err);
        }
    }, 1200);
  };

  const handleDownload = () => {
    if (!selectedFile) return;
    
    if (selectedFile.content) {
      const blob = new Blob([selectedFile.content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${selectedFile.title.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else if (selectedFile.url && selectedFile.url !== '#') {
      window.open(selectedFile.url, '_blank');
    } else {
      alert('This is a demo file. Actual file downloads require connection to a storage service.');
    }
  };

  const handleSaveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing && selectedFile) {
        await updateDoc(doc(db, 'documents', selectedFile.id), {
          ...noteForm,
          updatedAt: serverTimestamp()
        });
        setIsEditing(false);
        setIsWriting(false);
        setSelectedFile(null);
      } else {
        await addDoc(collection(db, 'documents'), {
          ...noteForm,
          fileType: noteForm.category === 'Note' ? 'note' : 'file',
          uploadedAt: serverTimestamp()
        });
        setIsWriting(false);
      }
      setNoteForm({ title: '', category: 'Note', description: '', content: '', isEssential: false });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Delete this document permanently?')) {
      await deleteDoc(doc(db, 'documents', id));
      if (selectedFile?.id === id) setSelectedFile(null);
    }
  };

  const filteredDocs = documents.filter(d => {
    const matchesCat = category === 'All' || d.category === category;
    const matchesSearch = d.title.toLowerCase().includes(search.toLowerCase()) || 
                          d.description.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="p-4 md:p-8 space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-4xl font-black text-slate-900 uppercase tracking-tighter italic leading-none mb-2">
            Resource Library
          </h2>
          <p className="text-slate-500 text-sm font-medium italic">Store and access important church documents securely.</p>
        </div>
        
          <div className="flex items-center gap-3">
            <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full flex items-center gap-2 text-xs font-bold uppercase tracking-widest border border-emerald-100 shadow-xs">
              <Shield size={14} /> Secure Storage Active
            </div>
            <button 
              onClick={() => {
                  setIsWriting(true);
                  setIsEditing(false);
                  setNoteForm({ title: '', category: 'Note', description: '', content: '', isEssential: false });
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
            >
              <Edit3 size={16} /> Write Something
            </button>
          </div>
      </div>

      {/* Top Controls */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents by title or keywords..."
            className="w-full bg-white border border-slate-100 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium border-slate-200 shadow-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 custom-scrollbar">
          {['All', 'Policy', 'Finance', 'Reports', 'Curriculum', 'Note', 'Upload'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap",
                category === cat 
                  ? "bg-blue-900 text-white shadow-lg" 
                  : "bg-white text-slate-500 border border-slate-200 hover:border-slate-300 shadow-xs"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Document Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
           [1, 2, 3].map(n => (
              <div key={n} className="w-full h-64 bg-white animate-pulse rounded-3xl border border-slate-100" />
           ))
        ) : filteredDocs.length > 0 ? (
          filteredDocs.map((doc, idx) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl hover:border-blue-200 transition-all duration-300 flex flex-col"
            >
              <div className="p-6 flex-1 space-y-6">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 bg-slate-50 group-hover:bg-blue-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors">
                    {doc.fileType === 'note' ? <Edit3 size={24} /> : <FileText size={24} />}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {doc.isEssential && (
                      <span className="bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-widest leading-none">Essential</span>
                    )}
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">{doc.fileType}</span>
                    <span className={cn(
                      "px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-widest",
                      doc.category === 'Policy' ? "bg-red-50 text-red-700" :
                      doc.category === 'Finance' ? "bg-emerald-50 text-emerald-700" :
                      doc.category === 'Note' ? "bg-purple-50 text-purple-700" :
                      "bg-blue-50 text-blue-700"
                    )}>
                      {doc.category}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-900 line-clamp-2 leading-tight tracking-tight">
                    {doc.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2">{doc.description}</p>
                  <div className="flex items-center gap-4 mt-4 text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Clock size={12} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">{doc.uploadedAt}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 group-hover:bg-blue-900 transition-colors flex gap-2">
                <button 
                  onClick={() => setSelectedFile(doc)}
                  className="flex-1 bg-white p-2.5 rounded-xl flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-900 hover:bg-slate-900 hover:text-white transition-all shadow-sm"
                >
                  <Eye size={14} /> Open
                </button>
                <button 
                  onClick={(e) => handleDelete(doc.id, e)}
                  className="w-12 bg-white p-2.5 rounded-xl flex items-center justify-center text-slate-400 hover:text-red-600 transition-all shadow-sm"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
             <FileText className="mx-auto text-slate-200 mb-4" size={48} strokeWidth={1} />
             <p className="text-slate-400 font-medium italic">No documents found matching your search.</p>
          </div>
        )}
      </div>

      {!isWriting && (
        <div className="bg-blue-50 rounded-[3rem] p-8 md:p-12 text-center space-y-6">
            <div className="max-w-xl mx-auto space-y-4">
            <h3 className="text-2xl font-bold text-blue-900 tracking-tight">Digital Archive Upload</h3>
            <p className="text-blue-700/70 text-sm font-medium">Add important church files to the digital archive. Supports PDF, DOCX, and XLSX formats.</p>
            </div>
            
            <input 
            type="file" 
            ref={fileInputRef}
            className="hidden" 
            accept=".pdf,.docx,.xlsx"
            onChange={(e) => e.target.files && handleFiles(e.target.files)}
            />
            
            <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={cn(
                "border-2 border-dashed rounded-3xl p-10 flex flex-col items-center gap-4 cursor-pointer transition-all group relative overflow-hidden max-w-2xl mx-auto",
                isDragging ? "border-blue-500 bg-blue-100/50" : "border-blue-200 bg-white hover:bg-white/50"
            )}
            >
            {uploadProgress !== null ? (
                <div className="w-full max-w-xs space-y-4">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-blue-900">
                    <span>Uploading...</span>
                    <span>{uploadProgress}%</span>
                </div>
                <div className="h-2 w-full bg-blue-100 rounded-full overflow-hidden">
                    <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${uploadProgress}%` }}
                    className="h-full bg-blue-600"
                    />
                </div>
                </div>
            ) : (
                <>
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                    <Plus size={32} />
                </div>
                <p className="font-bold uppercase tracking-widest text-xs text-blue-900">Drag files here or click to browse</p>
                <p className="text-[10px] text-blue-400 uppercase font-bold tracking-wider">Max file size: 20MB</p>
                </>
            )}
            </div>
        </div>
      )}

      {/* Editor Modal */}
      <AnimatePresence>
        {isWriting && (
           <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                className="bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] shadow-2xl flex flex-col overflow-hidden"
              >
                  <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <div className="flex items-center gap-4">
                       <div className="p-3 bg-blue-600 text-white rounded-2xl">
                          <Edit3 size={20} />
                       </div>
                       <div>
                          <h3 className="text-xl font-bold text-slate-900">{isEditing ? "Edit Document" : "Write New Document"}</h3>
                          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Create church reports, notes or agendas</p>
                       </div>
                    </div>
                    <button 
                      onClick={() => setIsWriting(false)} 
                      className="p-3 hover:bg-slate-200 rounded-2xl transition-all text-slate-400"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  <form onSubmit={handleSaveNote} className="flex-1 flex flex-col overflow-hidden">
                     <div className="p-8 flex-1 overflow-y-auto space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                           <div className="space-y-2">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Document Title</label>
                              <input 
                                required
                                type="text"
                                value={noteForm.title}
                                onChange={e => setNoteForm({...noteForm, title: e.target.value})}
                                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 outline-none"
                                placeholder="e.g., Board Meeting Minutes - June 2024"
                              />
                           </div>
                           <div className="space-y-2">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Category</label>
                              <select 
                                value={noteForm.category}
                                onChange={e => setNoteForm({...noteForm, category: e.target.value})}
                                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 outline-none"
                              >
                                {['Note', 'Policy', 'Finance', 'Reports', 'Curriculum', 'Agenda'].map(c => (
                                  <option key={c} value={c}>{c}</option>
                                ))}
                              </select>
                           </div>
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Brief Description</label>
                           <input 
                             type="text"
                             value={noteForm.description}
                             onChange={e => setNoteForm({...noteForm, description: e.target.value})}
                             className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 outline-none"
                             placeholder="Short summary of what this document is about..."
                           />
                        </div>
                        <div className="space-y-2 flex-1 flex flex-col">
                           <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Content</label>
                           <textarea 
                             required
                             value={noteForm.content}
                             onChange={e => setNoteForm({...noteForm, content: e.target.value})}
                             className="w-full flex-1 p-8 bg-slate-50 border border-slate-100 rounded-3xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 outline-none min-h-[300px] resize-none leading-relaxed font-serif"
                             placeholder="Start writing your document content here..."
                           />
                        </div>
                        <label className="flex items-center gap-3 cursor-pointer p-4 bg-amber-50/50 border border-amber-100 rounded-2xl group transition-all hover:bg-amber-50">
                           <div className={cn(
                             "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                             noteForm.isEssential ? "bg-amber-500 border-amber-500 text-white" : "border-amber-200 bg-white"
                           )}>
                             {noteForm.isEssential && <FileCheck size={12} />}
                           </div>
                           <input 
                             type="checkbox"
                             className="hidden"
                             checked={noteForm.isEssential}
                             onChange={e => setNoteForm({...noteForm, isEssential: e.target.checked})}
                           />
                           <div>
                             <p className="text-[10px] font-black text-amber-900 uppercase tracking-widest">Mark as Essential</p>
                             <p className="text-[9px] text-amber-700/60 font-medium">Essential documents show up on the Home page quick access.</p>
                           </div>
                        </label>
                     </div>
                     <div className="p-8 border-t border-slate-100 flex gap-4 bg-slate-50/50">
                        <button 
                          type="button"
                          onClick={() => setIsWriting(false)}
                          className="flex-1 py-4 text-slate-600 font-bold uppercase tracking-widest text-[10px] hover:bg-slate-200 rounded-2xl transition-all"
                        >
                          Discard
                        </button>
                        <button 
                          type="submit"
                          className="flex-2 py-4 bg-blue-600 text-white font-bold uppercase tracking-widest text-[10px] rounded-2xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-200"
                        >
                          <Save size={16} /> {isEditing ? "Update Document" : "Save Document"}
                        </button>
                     </div>
                  </form>
              </motion.div>
           </div>
        )}
      </AnimatePresence>

      {/* File Preview Modal */}
      <AnimatePresence>
        {selectedFile && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setSelectedFile(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[85vh]"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-600 text-white rounded-xl">
                    {selectedFile.fileType === 'note' ? <Edit3 size={20} /> : <FileText size={20} />}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{selectedFile.title}</h3>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{selectedFile.category} • {selectedFile.fileType}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => {
                        setNoteForm({
                            title: selectedFile.title,
                            category: selectedFile.category,
                            description: selectedFile.description,
                            content: selectedFile.content || '',
                            isEssential: selectedFile.isEssential || false
                        });
                        setIsEditing(true);
                        setIsWriting(true);
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors"
                  >
                    <Edit3 size={14} /> Edit Details
                  </button>
                  {selectedFile.fileType !== 'note' && (
                    <button 
                      onClick={handleDownload}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-blue-700 transition-colors"
                    >
                        <Download size={14} /> Download
                    </button>
                  )}
                  {selectedFile.fileType === 'note' && (
                     <button 
                        onClick={handleDownload}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-blue-700 transition-colors"
                     >
                         <Download size={14} /> Download as TXT
                     </button>
                  )}
                  <button 
                    onClick={() => setSelectedFile(null)}
                    className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 bg-slate-100 p-4 md:p-8 overflow-y-auto">
                 <div className="max-w-3xl mx-auto bg-white shadow-xl p-8 md:p-16 min-h-full rounded-sm border border-slate-200">
                    <h1 className="text-3xl font-serif font-bold text-center mb-10 border-b pb-6 border-slate-100 italic">{selectedFile.title}</h1>
                    <div className="space-y-8 text-slate-700 text-base leading-relaxed">
                      {selectedFile.content ? (
                         <div className="whitespace-pre-wrap font-serif">
                            {selectedFile.content}
                         </div>
                      ) : (
                        <div className="space-y-6">
                            <p className="font-bold uppercase tracking-widest text-xs text-blue-600">Document Summary:</p>
                            <p className="italic text-slate-500">{selectedFile.description}</p>
                            <div className="h-px w-full bg-slate-100" />
                            <p>This is a preview of the uploaded file. In a production environment, this would render a PDF viewer or the actual document content.</p>
                            <div className="h-4 w-full bg-slate-100 rounded-full" />
                            <div className="h-4 w-3/4 bg-slate-100 rounded-full" />
                            <div className="h-4 w-5/6 bg-slate-100 rounded-full" />
                            <div className="h-4 w-1/2 bg-slate-100 rounded-full" />
                        </div>
                      )}
                      <div className="pt-20 text-center text-slate-300 italic text-[10px] font-bold uppercase tracking-widest">
                        [ Official Record • {selectedFile.uploadedAt} ]
                      </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
