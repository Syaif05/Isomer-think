// src/pages/career/CareerPage.tsx
import { useEffect, useState } from 'react';
import { Plus, Github, Layers, Trash2 } from 'lucide-react';
import { useUIStore } from '../../store/useUIStore'; // 1. Import Store Dialog

interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string;
  status: 'PLANNING' | 'IN_PROGRESS' | 'COMPLETED';
}

export default function CareerPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { showDialog } = useUIStore(); // 2. Gunakan Hook Dialog
  
  // Form State
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [tech, setTech] = useState('');
  const [status, setStatus] = useState('PLANNING');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    if (window.api) {
      setProjects(await window.api.getProjects());
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (window.api && title) {
      await window.api.createProject(title, desc, tech, status);
      setIsDialogOpen(false);
      resetForm();
      loadProjects();
      
      // Tampilkan Sukses dengan Dialog Keren
      showDialog({
        title: 'Proyek Dibuat!',
        message: 'Proyek baru berhasil ditambahkan ke portofolio.',
        type: 'success'
      });
    }
  };

  const handleDelete = (id: string) => {
    // Ganti confirm() bawaan dengan showDialog()
    showDialog({
      title: 'Hapus Proyek?',
      message: 'Tindakan ini tidak bisa dibatalkan. Proyek akan hilang permanen.',
      type: 'danger',
      onConfirm: async () => {
        if (window.api) {
          await window.api.deleteProject(id);
          loadProjects();
        }
      }
    });
  };

  const resetForm = () => {
    setTitle(''); setDesc(''); setTech(''); setStatus('PLANNING');
  };

  const getStatusColor = (s: string) => {
    if (s === 'COMPLETED') return 'bg-green-100 text-green-700 border-green-200';
    if (s === 'IN_PROGRESS') return 'bg-blue-100 text-blue-700 border-blue-200';
    return 'bg-slate-100 text-slate-600 border-slate-200';
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Portofolio & Karir</h1>
          <p className="text-slate-500 mt-1">Lacak proyek koding dan bangun portofolio kerjamu.</p>
        </div>
        <button onClick={() => setIsDialogOpen(true)} className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 active:scale-95">
          <Plus size={18} /> Proyek Baru
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div key={p.id} className="bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-xl hover:shadow-blue-900/5 transition-all group relative">
            <div className="flex justify-between items-start mb-4">
              <div className={`px-3 py-1 rounded-full text-[10px] font-bold border tracking-wide ${getStatusColor(p.status)}`}>
                {p.status.replace('_', ' ')}
              </div>
              <button onClick={() => handleDelete(p.id)} className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-50 rounded">
                <Trash2 size={16} />
              </button>
            </div>
            
            <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight">{p.title}</h3>
            <p className="text-sm text-slate-500 line-clamp-2 mb-5 h-10 leading-relaxed">{p.description || "Tidak ada deskripsi."}</p>
            
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-5 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
              <Layers size={14} className="text-blue-500" />
              <span className="truncate font-mono font-medium">{p.techStack || "No Tech Stack"}</span>
            </div>
            
            <div className="flex items-center gap-2 text-xs font-bold text-blue-600 cursor-pointer hover:underline">
              <Github size={14} /> Link Repository
            </div>
          </div>
        ))}
      </div>

      {isDialogOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 animate-in zoom-in-95">
            <h2 className="text-xl font-bold mb-6 text-slate-900">Mulai Proyek Baru</h2>
            <form onSubmit={handleCreate} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Nama Proyek</label>
                <input required type="text" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Misal: E-Commerce App" value={title} onChange={e => setTitle(e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Status</label>
                <div className="relative">
                  <select className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none appearance-none bg-white" value={status} onChange={e => setStatus(e.target.value)}>
                    <option value="PLANNING">Planning (Ide)</option>
                    <option value="IN_PROGRESS">Sedang Dikerjakan</option>
                    <option value="COMPLETED">Selesai</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Tech Stack</label>
                <input type="text" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="React, Tailwind, Node.js" value={tech} onChange={e => setTech(e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Deskripsi Singkat</label>
                <textarea className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none h-24 resize-none transition-all" placeholder="Proyek ini tentang..." value={desc} onChange={e => setDesc(e.target.value)} />
              </div>
              <div className="flex justify-end gap-3 mt-8">
                <button type="button" onClick={() => setIsDialogOpen(false)} className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">Batal</button>
                <button type="submit" className="px-5 py-2.5 text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-xl shadow-lg shadow-blue-600/20 transition-all">Simpan Proyek</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}