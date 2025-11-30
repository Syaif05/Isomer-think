// src/pages/academy/AcademyPage.tsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Folder, Trash2, Edit2, AlertTriangle, X } from 'lucide-react';
import { useAcademyStore } from '../../store/useAcademyStore';
import SemesterCard from './SemesterCard';
import { useUIStore } from '../../store/useUIStore';

export default function AcademyPage() {
  const navigate = useNavigate();
  const { containers, fetchContainers, addContainer } = useAcademyStore();
  const { showDialog } = useUIStore();
  
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  
  const [titleInput, setTitleInput] = useState('');
  const [selectedId, setSelectedId] = useState('');
  
  const [securityCode, setSecurityCode] = useState('');
  const [inputCode, setInputCode] = useState('');

  useEffect(() => { fetchContainers(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim()) return;
    await addContainer(titleInput);
    setTitleInput('');
    setIsCreateOpen(false);
  };

  
  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId || !titleInput.trim() || !window.api) return;
    
    // PERBAIKAN: Gunakan fungsi langsung, BUKAN .invoke
    await window.api.updateContainer(selectedId, titleInput);
    
    fetchContainers();
    setIsEditOpen(false);
  };

  const openDelete = (id: string) => {
    setSelectedId(id);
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
    // PERBAIKAN: Gunakan fungsi langsung, BUKAN .invoke
    await window.api.deleteContainer(selectedId);
    
    fetchContainers();
    setIsDeleteOpen(false);
    showDialog({ title: 'Terhapus', message: 'Semester berhasil dihapus.', type: 'success' });
  };

  return (
    <div className="max-w-[1920px] mx-auto px-4 md:px-8 pb-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Akademik</h1>
          <p className="text-slate-500 mt-1">Kelola semester dan mata kuliahmu di sini.</p>
        </div>
        <button onClick={() => { setTitleInput(''); setIsCreateOpen(true); }} className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-colors shadow-lg shadow-slate-900/10 active:scale-95">
          <Plus size={18} /> Semester Baru
        </button>
      </div>

      {containers.length === 0 ? (
        <div className="text-center py-32 border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm"><Folder size={32} className="text-slate-300" /></div>
          <h3 className="text-xl font-bold text-slate-700 mb-2">Belum ada data</h3>
          <p className="text-slate-400 text-sm max-w-xs mx-auto">Mulai dengan menambahkan semester baru.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {containers.map((item) => (
            <SemesterCard
              key={item.id}
              id={item.id}
              title={item.title}
              type={item.type}
              subjectCount={item.subjects?.length || 0}
              onClick={() => navigate(`/academy/${item.id}`)}
              onEdit={() => { setSelectedId(item.id); setTitleInput(item.title); setIsEditOpen(true); }}
              onDelete={() => openDelete(item.id)}
            />
          ))}
        </div>
      )}

      {(isCreateOpen || isEditOpen) && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 animate-in zoom-in-95">
            <h2 className="text-xl font-bold text-slate-900 mb-6">{isCreateOpen ? 'Buat Semester Baru' : 'Edit Semester'}</h2>
            <form onSubmit={isCreateOpen ? handleCreate : handleEdit}>
              <div className="mb-6">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Nama Semester</label>
                <input autoFocus type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium" value={titleInput} onChange={(e) => setTitleInput(e.target.value)} />
              </div>
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => { setIsCreateOpen(false); setIsEditOpen(false); }} className="px-5 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">Batal</button>
                <button type="submit" className="px-5 py-2.5 text-sm font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isDeleteOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-in zoom-in-95 text-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle size={24} className="text-red-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Hapus Semester?</h2>
            <p className="text-sm text-slate-500 mb-6">Tindakan ini akan menghapus seluruh mata kuliah, tugas, dan file di dalamnya. Tidak bisa dibatalkan.</p>
            
            <div className="bg-slate-100 p-3 rounded-xl mb-4">
              <p className="text-xs text-slate-500 mb-1">Ketik kode ini untuk konfirmasi:</p>
              <p className="text-2xl font-mono font-bold text-slate-800 tracking-widest select-all">{securityCode}</p>
            </div>

            <input 
              type="text" 
              placeholder="Masukkan 6 angka di atas"
              className="w-full px-4 py-3 border border-slate-300 rounded-xl text-center font-mono font-bold text-lg focus:ring-2 focus:ring-red-500 outline-none mb-6"
              value={inputCode}
              onChange={e => setInputCode(e.target.value)}
              maxLength={6}
            />

            <div className="flex gap-3">
              <button onClick={() => setIsDeleteOpen(false)} className="flex-1 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-xl">Batal</button>
              <button 
                onClick={executeDelete} 
                disabled={inputCode !== securityCode}
                className={`flex-1 py-3 text-sm font-bold text-white rounded-xl transition-all ${inputCode === securityCode ? 'bg-red-600 hover:bg-red-700 shadow-lg shadow-red-600/20' : 'bg-slate-300 cursor-not-allowed'}`}
              >
                Hapus Permanen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}