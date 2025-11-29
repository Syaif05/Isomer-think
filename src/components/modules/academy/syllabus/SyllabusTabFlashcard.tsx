// src/components/modules/academy/syllabus/SyllabusTabFlashcard.tsx
import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useUIStore } from '../../../../store/useUIStore';

interface Props {
  subjectId: string;
  syllabusId: string;
  week: number;
}

export default function SyllabusTabFlashcard({ subjectId, syllabusId, week }: Props) {
  const { showDialog } = useUIStore();
  const [fcQ, setFcQ] = useState('');
  const [fcA, setFcA] = useState('');

  const handleAddFlashcard = async () => {
    if (!window.api || !fcQ.trim() || !fcA.trim()) return;
    await window.api.createFlashcard(subjectId, fcQ, fcA, syllabusId);
    setFcQ(''); 
    setFcA('');
    showDialog({ 
      title: 'Kartu Dibuat', 
      message: `Flashcard berhasil ditambahkan ke Pertemuan ${week}.`, 
      type: 'success' 
    });
  };

  return (
    <div className="space-y-4">
      <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 mb-4">
        <p className="text-xs text-yellow-800">Buat kartu hafalan untuk materi pertemuan ini.</p>
      </div>
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Pertanyaan</label>
        <input 
          type="text" 
          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" 
          placeholder="Apa itu..." 
          value={fcQ} 
          onChange={e => setFcQ(e.target.value)} 
        />
      </div>
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Jawaban</label>
        <textarea 
          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm h-20 resize-none" 
          placeholder="Adalah..." 
          value={fcA} 
          onChange={e => setFcA(e.target.value)} 
        />
      </div>
      <button 
        onClick={handleAddFlashcard} 
        className="w-full bg-slate-900 text-white py-2.5 rounded-lg text-sm font-bold hover:bg-slate-800 transition-all shadow-md mt-2 flex items-center justify-center gap-2"
      >
        <Plus size={16} /> Simpan Kartu
      </button>
    </div>
  );
}