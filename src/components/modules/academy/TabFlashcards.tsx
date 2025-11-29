// src/components/modules/academy/TabFlashcards.tsx
import { useEffect, useState } from 'react';
import { Plus, Trash2, Play, RotateCw, X, ChevronRight, ChevronLeft, Edit2, Save, Shuffle } from 'lucide-react';
import { useGameStore } from '../../../store/useGameStore';
import { useUIStore } from '../../../store/useUIStore';
import { motion, AnimatePresence } from 'framer-motion';

interface Flashcard { id: string; question: string; answer: string; syllabusItem?: { week: number }; }
interface Props { subjectId: string; }

export default function TabFlashcards({ subjectId }: Props) {
  const { addXP } = useGameStore();
  const { showDialog } = useUIStore();
  
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [studyDeck, setStudyDeck] = useState<Flashcard[]>([]); // Deck untuk belajar (bisa diacak)
  const [isAdding, setIsAdding] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  // Edit State
  const [editingCard, setEditingCard] = useState<Flashcard | null>(null);

  // Study Mode State
  const [isStudying, setIsStudying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => { load(); }, [subjectId]);

  const load = async () => window.api && setCards(await window.api.getFlashcards(subjectId));

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!window.api || !question || !answer) return;
    await window.api.createFlashcard(subjectId, question, answer);
    setQuestion(''); setAnswer(''); setIsAdding(false);
    load();
    addXP(5);
  };

  const handleUpdate = async () => {
    if (!editingCard || !window.api) return;
    await window.api.updateFlashcard(editingCard.id, editingCard.question, editingCard.answer);
    setEditingCard(null);
    load();
    showDialog({ title: 'Tersimpan', message: 'Perubahan kartu berhasil disimpan.', type: 'success' });
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    showDialog({
      title: 'Hapus Kartu?', message: 'Kartu akan dihapus.', type: 'danger',
      onConfirm: async () => { await window.api.deleteFlashcard(id); load(); setEditingCard(null); }
    });
  };

  const checkDailyXP = () => {
    const today = new Date().toDateString();
    const lastStudyKey = `last_study_${subjectId}`;
    const lastStudy = localStorage.getItem(lastStudyKey);

    if (lastStudy !== today) {
      addXP(50);
      localStorage.setItem(lastStudyKey, today);
      showDialog({ title: 'Bonus Harian!', message: 'Selamat! +50 XP untuk sesi belajar hari ini.', type: 'success' });
    } else {
      showDialog({ title: 'Sesi Selesai', message: 'Anda sudah mengambil bonus harian. Kembali lagi besok untuk XP tambahan!', type: 'info' });
    }
  };

  // --- LOGIC: SHUFFLE & START ---
  const startStudy = () => {
    if (cards.length === 0) return;
    
    // Acak urutan kartu (Fisher-Yates Shuffle)
    const shuffled = [...cards];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    setStudyDeck(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
    setIsStudying(true);
  };

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      if (currentIndex < studyDeck.length - 1) setCurrentIndex(c => c + 1);
      else {
        setIsStudying(false);
        checkDailyXP();
      }
    }, 200);
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(c => c - 1), 200);
    }
  };

  // --- VIEW: STUDY MODE ---
  if (isStudying && studyDeck.length > 0) {
    const currentCard = studyDeck[currentIndex];
    
    // Safety Check: Cegah crash jika data entah kenapa undefined
    if (!currentCard) return null;

    return (
      <div className="absolute inset-0 bg-slate-50 z-[200] flex flex-col items-center justify-center p-8 animate-in fade-in">
        <button onClick={() => setIsStudying(false)} className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-sm hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors">
          <X size={24} />
        </button>

        <div className="w-full max-w-lg mb-6 text-center">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center justify-center gap-2">
            <Shuffle size={14} /> Mode Acak
          </h3>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${((currentIndex + 1) / studyDeck.length) * 100}%` }} />
          </div>
          <p className="text-xs text-slate-500 mt-2">{currentIndex + 1} / {studyDeck.length}</p>
        </div>

        {/* CONTAINER KARTU UTAMA */}
        <div className="perspective-1000 w-full max-w-2xl h-[400px] cursor-pointer group" onClick={() => setIsFlipped(!isFlipped)}>
          <motion.div
            className="w-full h-full relative preserve-3d transition-transform duration-500"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* FRONT (PERTANYAAN) */}
            <div 
              className="absolute inset-0 backface-hidden bg-white border-2 border-slate-100 rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-center overflow-y-auto custom-scrollbar" 
              style={{ backfaceVisibility: 'hidden' }}
            >
              <div className="flex-1 flex flex-col items-center justify-center w-full">
                <span className="text-xs font-bold text-blue-500 bg-blue-50 px-3 py-1 rounded-full mb-6 sticky top-0">PERTANYAAN</span>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-snug break-words w-full">
                  {currentCard.question}
                </h2>
              </div>
              <p className="text-xs text-slate-400 mt-4 group-hover:text-blue-500 transition-colors sticky bottom-0">(Klik untuk balik)</p>
            </div>

            {/* BACK (JAWABAN) */}
            <div 
              className="absolute inset-0 backface-hidden bg-slate-900 text-white rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-center overflow-y-auto custom-scrollbar"
              style={{ backfaceVisibility: 'hidden', transform: "rotateY(180deg)" }}
            >
              <div className="w-full h-full flex flex-col items-center">
                <span className="text-xs font-bold text-yellow-400 bg-white/10 px-3 py-1 rounded-full mb-6 flex-shrink-0">JAWABAN</span>
                <div className="flex-1 w-full flex items-center justify-center">
                  <p className="text-lg md:text-xl font-medium leading-relaxed whitespace-pre-wrap text-slate-200">
                    {currentCard.answer}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CONTROLS */}
        <div className="flex items-center gap-6 mt-8">
          <button onClick={prevCard} disabled={currentIndex === 0} className="p-4 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-50 transition-all shadow-sm">
            <ChevronLeft size={24} />
          </button>
          
          <button onClick={() => setIsFlipped(!isFlipped)} className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-full font-bold shadow-lg shadow-blue-600/30 hover:bg-blue-700 transition-all transform active:scale-95">
            <RotateCw size={20} /> Balik Kartu
          </button>

          <button onClick={nextCard} className="p-4 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 transition-all shadow-sm">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    );
  }

  // --- VIEW: LIST MODE ---
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 pb-10">
      
      <div className="flex gap-3">
        <button 
          onClick={startStudy} 
          disabled={cards.length === 0}
          className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Play size={20} fill="currentColor" /> Mulai Belajar (Acak)
        </button>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className={`px-4 py-3 rounded-xl font-bold border-2 transition-all flex items-center gap-2 ${isAdding ? 'bg-slate-100 border-slate-200 text-slate-600' : 'bg-white border-dashed border-slate-300 text-slate-500 hover:border-blue-400 hover:text-blue-600'}`}
        >
          {isAdding ? <X size={20} /> : <Plus size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.form 
            initial={{ height: 0, opacity: 0 }} 
            animate={{ height: 'auto', opacity: 1 }} 
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleAdd} 
            className="bg-slate-50 p-4 rounded-xl border border-slate-200 overflow-hidden"
          >
            <div className="space-y-3">
              <input autoFocus required placeholder="Tulis Pertanyaan..." className="w-full px-4 py-3 border rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none" value={question} onChange={e => setQuestion(e.target.value)} />
              <textarea required placeholder="Tulis Jawaban..." className="w-full px-4 py-3 border rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none h-24 resize-none" value={answer} onChange={e => setAnswer(e.target.value)} />
              <div className="flex justify-end">
                <button type="submit" className="bg-slate-900 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-slate-800">Simpan Kartu</button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-4">
        {cards.map((card) => (
          <div 
            key={card.id} 
            onClick={() => setEditingCard(card)} 
            className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all group relative h-40 flex flex-col cursor-pointer"
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-slate-800 line-clamp-2 pr-6">{card.question}</h4>
              {card.syllabusItem && <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded font-bold text-slate-500">P{card.syllabusItem.week}</span>}
            </div>
            <div className="flex-1 bg-slate-50 rounded-lg p-2 mt-1 overflow-hidden">
              <p className="text-xs text-slate-500 line-clamp-3 italic">{card.answer}</p>
            </div>
            <button onClick={(e) => handleDelete(card.id, e)} className="absolute top-3 right-3 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-50 rounded">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {editingCard && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setEditingCard(null)} />
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative z-[160] animate-in zoom-in-95 p-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Edit2 size={18} /> Edit Kartu</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Pertanyaan</label>
                <input className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={editingCard.question} onChange={e => setEditingCard({...editingCard, question: e.target.value})} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Jawaban</label>
                <textarea className="w-full mt-1 px-3 py-2 border rounded-lg h-32 resize-none focus:ring-2 focus:ring-blue-500 outline-none" value={editingCard.answer} onChange={e => setEditingCard({...editingCard, answer: e.target.value})} />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button onClick={() => setEditingCard(null)} className="px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100 rounded-lg">Batal</button>
              <button onClick={handleUpdate} className="px-4 py-2 text-sm font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                <Save size={14} /> Simpan Perubahan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}