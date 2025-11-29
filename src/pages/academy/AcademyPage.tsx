// src/pages/academy/AcademyPage.tsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Folder } from 'lucide-react';
import { useAcademyStore } from '../../store/useAcademyStore';
import SemesterCard from './SemesterCard';

export default function AcademyPage() {
  const navigate = useNavigate();
  const { containers, fetchContainers, addContainer } = useAcademyStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    fetchContainers();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    await addContainer(newTitle);
    setNewTitle('');
    setIsDialogOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Akademik</h1>
          <p className="text-zinc-500 mt-1">Kelola semester dan mata kuliahmu di sini.</p>
        </div>
        <button
          onClick={() => setIsDialogOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm"
        >
          <Plus size={18} />
          Semester Baru
        </button>
      </div>

      {containers.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-zinc-200 rounded-2xl bg-zinc-50/50">
          <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-4 text-zinc-400">
            <Folder size={24} />
          </div>
          <h3 className="text-zinc-900 font-medium mb-1">Belum ada data</h3>
          <p className="text-zinc-500 text-sm max-w-xs mx-auto">Mulai dengan menambahkan semester atau bootcamp baru.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {containers.map((item) => (
            <SemesterCard
              key={item.id}
              title={item.title}
              type={item.type}
              subjectCount={item.subjects?.length || 0}
              onClick={() => navigate(`/academy/${item.id}`)}
            />
          ))}
        </div>
      )}

      {isDialogOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 animate-in fade-in zoom-in-95 duration-200">
            <h2 className="text-lg font-semibold text-zinc-900 mb-4">Buat Semester Baru</h2>
            <form onSubmit={handleCreate}>
              <input
                autoFocus
                type="text"
                placeholder="Contoh: Semester 3"
                className="w-full px-4 py-2.5 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6 text-sm"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsDialogOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 rounded-lg transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}