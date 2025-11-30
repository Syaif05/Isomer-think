// src/pages/academy/ContainerDetail.tsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAcademyStore } from '../../store/useAcademyStore';
import { useUIStore } from '../../store/useUIStore';
import SubjectDetailModal from './SubjectDetailModal';
import ContainerHeader from '../../components/modules/academy/container/ContainerHeader';
import SubjectGrid from '../../components/modules/academy/container/SubjectGrid';
import CreateSubjectModal from '../../components/modules/academy/container/CreateSubjectModal';
import EditSubjectModal from '../../components/modules/academy/container/EditSubjectModal';
import ShareSubjectModal from '../../components/modules/academy/container/ShareSubjectModal';
import { differenceInDays, addWeeks } from 'date-fns';
import { AlertTriangle, CalendarClock, TrendingUp } from 'lucide-react';

export default function ContainerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { containers, fetchContainers } = useAcademyStore(); // addSubject dihapus krn pakai direct api
  const { showDialog } = useUIStore();
  
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<any>(null);
  const [shareSubject, setShareSubject] = useState<any>(null);
  const [editSubjectData, setEditSubjectData] = useState<any>(null);
  
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState('');
  const [securityCode, setSecurityCode] = useState('');
  const [inputCode, setInputCode] = useState('');

  // Refresh Key untuk memaksa re-render
  const [refreshKey, setRefreshKey] = useState(0); 

  // Ambil container aktif dari store
  const activeContainer = containers.find((c) => c.id === id);

  // PENTING: Fetch data setiap kali halaman dibuka atau ada perubahan
  useEffect(() => { 
    console.log("Fetching containers...");
    fetchContainers(); 
  }, [fetchContainers, refreshKey]);

  const handleSaveSubject = async (data: any) => {
    if (!id || !window.api) return;
    await window.api.createSubject(id, data);
    setIsCreateOpen(false);
    setRefreshKey(p => p + 1);
    showDialog({ title: 'Berhasil', message: 'Mata kuliah berhasil ditambahkan.', type: 'success' });
  };

  const handleUpdateSubject = async (subjId: string, data: any) => {
    if (!window.api) return;
    await window.api.updateSubjectFull(subjId, data);
    setEditSubjectData(null);
    setRefreshKey(p => p + 1);
    showDialog({ title: 'Tersimpan', message: 'Informasi mata kuliah diperbarui.', type: 'success' });
  };

  const openDelete = (subjId: string) => {
    setDeleteTargetId(subjId);
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setSecurityCode(code);
    setInputCode('');
    setIsDeleteOpen(true);
  };

  const executeDelete = async () => {
    if (inputCode !== securityCode || !window.api) {
      alert("Kode keamanan salah!");
      return;
    }
    await window.api.deleteSubject(deleteTargetId);
    setRefreshKey(p => p + 1);
    setIsDeleteOpen(false);
    showDialog({ title: 'Terhapus', message: 'Mata kuliah berhasil dihapus.', type: 'success' });
  };

  const handleCloseModal = () => {
    setSelectedSubject(null);
    setRefreshKey(prev => prev + 1); // Refresh agar progress bar update
  };

  // --- LOGIKA PROGRESS DIPERBAIKI ---
  const calculateTotalProgress = () => {
    if (!activeContainer || !activeContainer.subjects || activeContainer.subjects.length === 0) return 0;
    
    let totalItems = 0;
    let totalCompleted = 0;

    activeContainer.subjects.forEach((subj: any) => {
      // Cek apakah syllabus ada dan berupa array
      if (Array.isArray(subj.syllabus) && subj.syllabus.length > 0) {
        totalItems += subj.syllabus.length;
        const completedCount = subj.syllabus.filter((s: any) => s.isCompleted).length;
        totalCompleted += completedCount;
        
        // Debugging per subject (Bisa dihapus nanti)
        // console.log(`Subject: ${subj.title}, Total: ${subj.syllabus.length}, Done: ${completedCount}`);
      }
    });

    if (totalItems === 0) return 0;
    return Math.round((totalCompleted / totalItems) * 100);
  };
  // ----------------------------------

  const calculateScheduleInfo = () => {
    if (!activeContainer || !activeContainer.subjects) return null;
    const subjectsWithDate = activeContainer.subjects.filter((s: any) => s.startDate);
    
    let warning = null;
    let baseDate: Date | null = null;

    if (subjectsWithDate.length > 0) {
      const dates = subjectsWithDate.map((s: any) => new Date(s.startDate).getTime());
      const minDate = new Date(Math.min(...dates));
      const maxDate = new Date(Math.max(...dates));
      const diffDays = differenceInDays(maxDate, minDate);
      if (diffDays > 7) warning = "Jadwal kuliah tidak sinkron (>1 minggu). Cek tanggal mulai.";
      baseDate = minDate;
    }

    let examInfo = { label: 'Jadwal Belum Diatur', days: 0, color: 'text-slate-400' };
    
    if (baseDate) {
      const today = new Date();
      const utsDate = addWeeks(baseDate, 7);
      const uasDate = addWeeks(baseDate, 13);
      const daysToUTS = differenceInDays(utsDate, today);
      const daysToUAS = differenceInDays(uasDate, today);

      if (daysToUTS > 0) examInfo = { label: 'Menuju UTS', days: daysToUTS, color: 'text-orange-600' };
      else if (daysToUAS > 0) examInfo = { label: 'Menuju UAS', days: daysToUAS, color: 'text-red-600' };
      else examInfo = { label: 'Semester Selesai', days: 0, color: 'text-green-600' };
    }
    return { warning, examInfo, subjectsWithDateCount: subjectsWithDate.length };
  };

  const scheduleInfo = calculateScheduleInfo();
  const totalProgress = calculateTotalProgress();

  if (!activeContainer) return <div className="p-10 text-slate-500">Memuat data...</div>;

  return (
    <div className="w-full max-w-[1920px] mx-auto px-4 md:px-8 pb-10">
      
      <ContainerHeader 
        title={activeContainer.title}
        count={activeContainer.subjects.length}
        totalProgress={totalProgress}
        onBack={() => navigate('/academy')}
        onAdd={() => setIsCreateOpen(true)}
      />

      <div className="flex gap-4 mb-8 flex-wrap">
         <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm flex items-center gap-4 min-w-[200px]">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
               <CalendarClock size={20} />
            </div>
            <div>
               <p className="text-xs font-bold text-slate-400 uppercase">Agenda</p>
               <p className={`text-lg font-bold ${scheduleInfo?.examInfo.color}`}>
                 {scheduleInfo?.examInfo.label} 
                 {scheduleInfo?.examInfo.days > 0 && <span className="text-sm ml-1">({scheduleInfo?.examInfo.days} hari)</span>}
               </p>
            </div>
         </div>
         {scheduleInfo?.warning && (
           <div className="flex items-center gap-3 bg-red-50 text-red-700 px-5 py-3 rounded-2xl border border-red-100">
             <AlertTriangle size={20} /> 
             <span className="text-sm font-medium">{scheduleInfo.warning}</span>
           </div>
         )}
      </div>

      {activeContainer.subjects.length === 0 ? (
        <div className="text-center py-32 border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/30">
           <p className="text-slate-400 font-medium">Belum ada mata kuliah.</p>
        </div>
      ) : (
        <SubjectGrid 
          subjects={activeContainer.subjects}
          onSelect={setSelectedSubject}
          onShare={setShareSubject}
          onEdit={setEditSubjectData}
          onDelete={(s) => openDelete(s.id)}
        />
      )}

      {isCreateOpen && <CreateSubjectModal onClose={() => setIsCreateOpen(false)} onSave={handleSaveSubject} />}
      
      {editSubjectData && <EditSubjectModal subject={editSubjectData} onClose={() => setEditSubjectData(null)} onSave={handleUpdateSubject} />}
      
      {shareSubject && <ShareSubjectModal subjectId={shareSubject.id} subjectName={shareSubject.title} onClose={() => setShareSubject(null)} />}

      {isDeleteOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-in zoom-in-95 text-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle size={24} className="text-red-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Hapus Mata Kuliah?</h2>
            <p className="text-sm text-slate-500 mb-6">Data akan hilang permanen.</p>
            <div className="bg-slate-100 p-3 rounded-xl mb-4">
              <p className="text-xs text-slate-500 mb-1">Kode Konfirmasi:</p>
              <p className="text-2xl font-mono font-bold text-slate-800 tracking-widest select-all">{securityCode}</p>
            </div>
            <input type="text" placeholder="Masukkan kode" className="w-full px-4 py-3 border border-slate-300 rounded-xl text-center font-mono font-bold text-lg focus:ring-2 focus:ring-red-500 outline-none mb-6" value={inputCode} onChange={e => setInputCode(e.target.value)} maxLength={6} />
            <div className="flex gap-3">
              <button onClick={() => setIsDeleteOpen(false)} className="flex-1 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-xl">Batal</button>
              <button onClick={executeDelete} disabled={inputCode !== securityCode} className={`flex-1 py-3 text-sm font-bold text-white rounded-xl transition-all ${inputCode === securityCode ? 'bg-red-600 hover:bg-red-700' : 'bg-slate-300 cursor-not-allowed'}`}>Hapus</button>
            </div>
          </div>
        </div>
      )}

      {selectedSubject && <SubjectDetailModal subject={selectedSubject} onClose={handleCloseModal} />}
    </div>
  );
}