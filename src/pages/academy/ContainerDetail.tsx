// src/pages/academy/ContainerDetail.tsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Book, MoreVertical, User, Clock, MapPin, TrendingUp, AlertTriangle, CalendarClock } from 'lucide-react';
import { useAcademyStore } from '../../store/useAcademyStore';
import SubjectDetailModal from './SubjectDetailModal';
import { differenceInDays, addWeeks } from 'date-fns';

interface Subject {
  id: string; title: string; lecturer?: string; room?: string; schedule?: string;
  startDate?: string;
  syllabus?: { isCompleted: boolean }[];
}

export default function ContainerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { containers, addSubject, fetchContainers } = useAcademyStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [subjectTitle, setSubjectTitle] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<any>(null);
  const [refreshKey, setRefreshKey] = useState(0); 

  const activeContainer = containers.find((c) => c.id === id);

  useEffect(() => { fetchContainers(); }, [fetchContainers, refreshKey]);

  const handleCreateSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjectTitle.trim() || !id) return;
    await addSubject(id, subjectTitle);
    setSubjectTitle('');
    setIsDialogOpen(false);
  };

  const handleCloseModal = () => {
    setSelectedSubject(null);
    setRefreshKey(prev => prev + 1);
    fetchContainers();
  };

  const calculateScheduleInfo = () => {
    if (!activeContainer || activeContainer.subjects.length === 0) return null;

    const subjectsWithDate = activeContainer.subjects.filter((s: any) => s.startDate);
    
    let warning = null;
    let baseDate: Date | null = null;

    if (subjectsWithDate.length > 0) {
      const dates = subjectsWithDate.map((s: any) => new Date(s.startDate).getTime());
      const minDate = new Date(Math.min(...dates));
      const maxDate = new Date(Math.max(...dates));
      const diffDays = differenceInDays(maxDate, minDate);

      if (diffDays > 7) {
        warning = "Jadwal kuliah tidak sinkron (>1 minggu). Cek tanggal mulai tiap matkul.";
      }
      baseDate = minDate;
    }

    let examInfo = { label: 'Jadwal Belum Diatur', days: 0, color: 'text-slate-400' };
    
    if (baseDate) {
      const today = new Date();
      const utsDate = addWeeks(baseDate, 7);
      const uasDate = addWeeks(baseDate, 13);

      const daysToUTS = differenceInDays(utsDate, today);
      const daysToUAS = differenceInDays(uasDate, today);

      if (daysToUTS > 0) {
        examInfo = { label: 'Menuju UTS', days: daysToUTS, color: 'text-orange-600' };
      } else if (daysToUAS > 0) {
        examInfo = { label: 'Menuju UAS', days: daysToUAS, color: 'text-red-600' };
      } else {
        examInfo = { label: 'Semester Selesai', days: 0, color: 'text-green-600' };
      }
    }

    return { warning, examInfo, subjectsWithDateCount: subjectsWithDate.length };
  };

  const scheduleInfo = calculateScheduleInfo();

  const calculateTotalProgress = () => {
    if (!activeContainer || activeContainer.subjects.length === 0) return 0;
    let totalItems = 0;
    let totalCompleted = 0;
    activeContainer.subjects.forEach((subj: any) => {
      if (subj.syllabus) {
        totalItems += subj.syllabus.length;
        totalCompleted += subj.syllabus.filter((s: any) => s.isCompleted).length;
      }
    });
    return totalItems === 0 ? 0 : Math.round((totalCompleted / totalItems) * 100);
  };

  if (!activeContainer) return <div className="p-10 text-slate-500">Memuat data...</div>;
  const totalProgress = calculateTotalProgress();

  return (
    <div className="w-full max-w-[1920px] mx-auto px-4 md:px-8 pb-10">
      
      <div className="mb-8">
        <button onClick={() => navigate('/academy')} className="flex items-center gap-2 text-slate-400 hover:text-slate-800 transition-colors mb-4 text-sm font-bold">
          <ArrowLeft size={16} /> Kembali
        </button>

        <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <h1 className="text-4xl font-bold text-slate-900 tracking-tight">{activeContainer.title}</h1>
              <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full uppercase tracking-wider border border-slate-200">
                {activeContainer.subjects.length} Mata Kuliah
              </span>
            </div>
            <p className="text-slate-500 max-w-xl text-sm leading-relaxed mb-4">
              Dashboard semester ini. Atur tanggal mulai kuliah di mata kuliah masing-masing agar jadwal ujian muncul.
            </p>
            
            {scheduleInfo?.warning && (
              <div className="flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm border border-red-100 max-w-md">
                <AlertTriangle size={16} /> {scheduleInfo.warning}
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm min-w-[220px] flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">
                  <CalendarClock size={14} /> Agenda Terdekat
                </div>
                {scheduleInfo?.subjectsWithDateCount === 0 ? (
                  <div className="text-sm text-slate-400 italic">Set tanggal mulai di matkul</div>
                ) : (
                  <>
                    <div className={`text-4xl font-bold tracking-tight ${scheduleInfo?.examInfo.color}`}>
                      {scheduleInfo?.examInfo.days} <span className="text-sm text-slate-400 font-medium">Hari</span>
                    </div>
                    <div className={`text-sm font-bold mt-1 ${scheduleInfo?.examInfo.color}`}>{scheduleInfo?.examInfo.label}</div>
                  </>
                )}
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm min-w-[220px] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">
                  <TrendingUp size={14} /> Total Progress
                </div>
                <div className="text-4xl font-bold text-slate-800 tracking-tight">{totalProgress}%</div>
                <div className="text-[10px] text-slate-400 mt-1">Silabus Selesai</div>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-blue-600 transition-all duration-1000 ease-out" style={{ width: `${totalProgress}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end mb-6">
        <button onClick={() => setIsDialogOpen(true)} className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 active:scale-95">
          <Plus size={18} /> Tambah Matkul
        </button>
      </div>

      {activeContainer.subjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/30">
          <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
            <Book size={24} className="text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-700">Belum ada mata kuliah</h3>
          <p className="text-slate-400 text-sm mt-1">Tambahkan mata kuliah untuk mulai mengatur jadwalmu.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {activeContainer.subjects.map((subject: any) => {
            const subjProgress = (subject.syllabus && subject.syllabus.length > 0) 
                ? Math.round((subject.syllabus.filter((s: any) => s.isCompleted).length / subject.syllabus.length) * 100) 
                : 0;
            
            return (
              <div 
                key={subject.id} 
                onClick={() => setSelectedSubject(subject)}
                className="group bg-white border border-slate-200 rounded-2xl p-6 cursor-pointer hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1 transition-all relative overflow-hidden flex flex-col h-full"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex justify-between items-start mb-5">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm"><Book size={20} /></div>
                  <button className="text-slate-300 hover:text-slate-600 transition-colors p-1 rounded-md hover:bg-slate-100"><MoreVertical size={18} /></button>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-4 line-clamp-2 min-h-[3.5rem] leading-tight group-hover:text-blue-600 transition-colors">{subject.title}</h3>
                <div className="space-y-2.5 pt-4 border-t border-slate-50 flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500"><User size={14} className="text-slate-400" /><span className="truncate">{subject.lecturer || "Dosen belum diatur"}</span></div>
                  <div className="flex items-center gap-2 text-xs text-slate-500"><Clock size={14} className="text-slate-400" /><span className="truncate">{subject.schedule || "Jadwal belum diatur"}</span></div>
                  <div className="flex items-center gap-2 text-xs text-slate-500"><MapPin size={14} className="text-slate-400" /><span className="truncate">{subject.room || "Ruangan (-)"}</span></div>
                </div>
                <div className="mt-5">
                  <div className="flex justify-between text-[10px] text-slate-400 mb-1 font-medium">
                    <span>Silabus</span>
                    <span className={subjProgress === 100 ? 'text-green-600 font-bold' : ''}>{subjProgress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full transition-all duration-1000 ${subjProgress === 100 ? 'bg-green-500' : 'bg-blue-600'}`} style={{ width: `${subjProgress}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {isDialogOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 animate-in zoom-in-95 relative">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Mata Kuliah Baru</h3>
            <p className="text-sm text-slate-500 mb-6">Masukkan nama mata kuliah yang ingin diambil.</p>
            <form onSubmit={handleCreateSubject}>
              <div className="mb-6">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Nama Mata Kuliah</label>
                <input autoFocus type="text" className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Contoh: Algoritma" value={subjectTitle} onChange={(e) => setSubjectTitle(e.target.value)} />
              </div>
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setIsDialogOpen(false)} className="px-5 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">Batal</button>
                <button type="submit" className="px-5 py-2.5 text-sm font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedSubject && <SubjectDetailModal subject={selectedSubject} onClose={handleCloseModal} />}
    </div>
  );
}