// src/pages/academy/SubjectDetailModal.tsx
import { useState, useEffect } from 'react';
import { X, FileText, CheckSquare, StickyNote, ListChecks } from 'lucide-react';
import TabMaterials from '../../components/modules/academy/TabMaterials';
import TabTasks from '../../components/modules/academy/TabTasks';
import TabNotes from '../../components/modules/academy/TabNotes';
import TabSyllabus from '../../components/modules/academy/TabSyllabus';
import SubjectHeader from '../../components/modules/academy/SubjectHeader';
import { Zap } from 'lucide-react'; // Gunakan icon Zap/Petir untuk Flashcards
import TabFlashcards from '../../components/modules/academy/TabFlashcards';

interface Props {
  subject: { id: string; title: string; color: string; };
  onClose: () => void;
}

export default function SubjectDetailModal({ subject: initialSubject, onClose }: Props) {
  const [activeTab, setActiveTab] = useState('syllabus'); // Default ke Silabus karena lebih penting sekarang
  const [fullSubject, setFullSubject] = useState<any>(null);

  useEffect(() => {
    const loadDetails = async () => {
      if (window.api) {
        const data = await window.api.getSubjectDetails(initialSubject.id);
        setFullSubject(data);
      }
    };
    loadDetails();
  }, [initialSubject.id]);

  const handleRefresh = async () => {
    if (window.api) {
      setFullSubject(await window.api.getSubjectDetails(initialSubject.id));
    }
  };

const tabs = [
    { id: 'files', label: 'Materi', icon: FileText, component: <TabMaterials subjectId={initialSubject.id} /> },
    { id: 'syllabus', label: 'Silabus', icon: ListChecks, component: <TabSyllabus subjectId={initialSubject.id} /> },
    { id: 'tasks', label: 'Tugas', icon: CheckSquare, component: <TabTasks subjectId={initialSubject.id} /> },
    // TAMBAHKAN INI:
    { id: 'flashcards', label: 'Hafalan', icon: Zap, component: <TabFlashcards subjectId={initialSubject.id} /> },
    
    { id: 'notes', label: 'Catatan', icon: StickyNote, component: <TabNotes subjectId={initialSubject.id} subjectTitle={initialSubject.title} /> },
];
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden relative border border-white/20">
        
        <div className="p-6 border-b border-slate-100 bg-white z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{initialSubject.title}</h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">Detail Mata Kuliah</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600">
              <X size={24} />
            </button>
          </div>

          {fullSubject && (
            <SubjectHeader subject={fullSubject} onUpdate={handleRefresh} />
          )}
        </div>

        <div className="flex flex-1 overflow-hidden">
          <div className="w-64 bg-slate-50 border-r border-slate-100 p-4 flex flex-col gap-2 overflow-y-auto flex-shrink-0">
            <p className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Menu</p>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all text-left ${
                  activeTab === tab.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
                    : 'text-slate-500 hover:bg-white hover:text-slate-800'
                }`}
              >
                <tab.icon size={18} className={activeTab === tab.id ? 'text-white' : 'text-slate-400'} />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 bg-white p-8 overflow-y-auto relative">
            <h3 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">
              {tabs.find(t => t.id === activeTab)?.label}
            </h3>
            <div className="min-h-[300px]">
              {tabs.find(t => t.id === activeTab)?.component}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}